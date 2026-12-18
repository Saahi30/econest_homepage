import { randomBytes } from "node:crypto";
import Razorpay from "razorpay";
import { shippingCountries } from "../src/data/checkout.mjs";
import { postcodes, validPhone } from "./shipping.mjs";
import { quoteCart, readCartItems } from "./coupons.mjs";
import { mcfConfig, queueMcf } from "./mcf.mjs";
import { orderMilestone } from "./orders.mjs";
import { addBusinessDays, trackToken } from "./order-core.mjs";
import {
  createOrderToken,
  digest,
  matches,
  orderIdPattern,
  tokenHeader,
  verifyOrderToken,
} from "./payment-api.mjs";

const currency = "USD";
const minute = 60_000;
const day = 1_440 * minute;
const columns = "reference, razorpay_order_id, amount, currency, paid_at, razorpay_payment_id, sku, amazon_sku";

function credentials(env) {
  if (env?.RAZORPAY_KEY_ID?.startsWith("rzp_live_") && env.RAZORPAY_KEY_SECRET) {
    return { key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET };
  }
}

export function liveOptions(env) {
  const account = credentials(env);
  return account && env.RAZORPAY_LIVE_CHECKOUT === "true"
    ? { enabled: true, keyId: account.key_id, amazon: mcfConfig(env)?.mode === "live" }
    : { enabled: false };
}

function readShipping(data) {
  const fields = {
    name: 100,
    email: 254,
    phone: 30,
    address: 200,
    city: 100,
    region: 100,
    postalCode: 16,
    country: 2,
  };
  const shipping = {};
  for (const [key, max] of Object.entries(fields)) {
    const value = typeof data?.[key] === "string" ? data[key].trim() : "";
    if (!value || value.length > max) return null;
    shipping[key] = value;
  }
  if (
    !shippingCountries.some(({ code }) => code === shipping.country) ||
    !postcodes[shipping.country].test(shipping.postalCode) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email) ||
    !validPhone(shipping.phone)
  ) return null;
  return shipping;
}

function matchesOrder(payment, order) {
  return (
    payment.order_id === order.razorpay_order_id &&
    payment.amount === order.amount &&
    payment.currency === order.currency
  );
}

function captured(payment, order) {
  return (
    matchesOrder(payment, order) &&
    payment.status === "captured" &&
    payment.captured === true &&
    payment.amount_refunded === 0
  );
}

async function recordPaid(db, env, order, payment) {
  const now = Date.now();
  const result = await db.run(
    "UPDATE checkout_orders SET razorpay_payment_id=?, paid_at=?, estimated_delivery=? WHERE razorpay_order_id=? AND paid_at IS NULL",
    payment.id, now, addBusinessDays(now), order.razorpay_order_id,
  );
  // Only the call that marks the order paid takes stock, so retries and the reconciler never double count.
  if (result.changes) {
    const lines = await db.all("SELECT sku,amazon_sku,quantity FROM order_items WHERE reference=?", order.reference);
    for (const line of lines) {
      if (line.sku && !line.amazon_sku)
        await db.run("UPDATE variants SET stock=MAX(stock-?,0) WHERE sku=? AND stock IS NOT NULL", line.quantity, line.sku);
    }
  }
  // Same once-only guard: queue the order for Amazon MCF. The cron submits it, so a slow Amazon never delays payment confirmation.
  if (result.changes) {
    try {
      await queueMcf(db, env, order.reference);
    } catch (error) {
      console.error("MCF queue error", error?.message);
    }
    // Timeline entry plus the order-confirmation email (never throws).
    await orderMilestone(db, env, order.reference, "paid");
  }
}

async function ensureCaptured(razorpay, payment, order) {
  if (payment.status !== "authorized" || !matchesOrder(payment, order)) return payment;
  try {
    return await razorpay.payments.capture(payment.id, order.amount, order.currency);
  } catch {
    // Automatic capture or another checkout request may have finished first.
    return razorpay.payments.fetch(payment.id);
  }
}

export async function handleLiveCheckout(route, data, requestHeaders, headers, { db, env, throttle, user }) {
  const json = (body, status = 200) => Response.json(body, { status, headers });
  const account = credentials(env);
  if (!account) return json({ error: "Live checkout is unavailable." }, 503);
  const razorpay = new Razorpay(account);

  if (route === "/api/create-order") {
    if (!liveOptions(env).enabled) return json({ error: "Live checkout is unavailable." }, 503);
    const items = readCartItems(data);
    if (!items) return json({ error: "This product option is unavailable for purchase." }, 400);
    const shipping = readShipping(data.shipping);
    if (!shipping) return json({ error: "Check your shipping address, postal code and contact details." }, 400);
    let priced;
    try {
      priced = await quoteCart(db, { items, code: data.coupon, email: shipping.email, userId: user?.id });
    } catch (error) {
      if (error.status) return json({ error: error.message }, error.status);
      throw error;
    }
    if (!priced) return json({ error: "An item in your order is unavailable for purchase." }, 400);
    const { lines, total: amount, discount, coupon } = priced;
    for (const { variant, quantity } of lines) {
      if (variant.amazonSku && (!liveOptions(env).amazon || shipping.country !== "US"))
        return json({ error: "Store checkout for this item is currently unavailable at this shipping address." }, 409);
      if (variant.stock !== null && variant.stock <= 0)
        return json({ error: `${variant.listingName ?? "An item"} is currently sold out.` }, 409);
      if (variant.stock !== null && variant.stock < quantity)
        return json({ error: `We don’t have that many of ${variant.listingName ?? "this item"} at the moment. Please choose a smaller quantity.` }, 409);
    }
    if (!(await throttle("checkout")))
      return json({ error: "Too many checkout attempts. Please try again later." }, 429);

    const reference = `ECO-${randomBytes(10).toString("hex").toUpperCase()}`;
    const first = lines[0];
    let order;
    try {
      order = await razorpay.orders.create({
        amount, currency, receipt: reference, partial_payment: false,
        notes: {
          product_id: first.productId, size: first.size, color: first.color,
          ...(lines.length > 1 ? { items: String(lines.length) } : {}),
          ...(coupon ? { coupon: coupon.code } : {}),
        },
      });
    } catch (error) {
      console.error("Live Razorpay order creation failed", error?.statusCode ?? "network");
      return json({ error: "Checkout could not start. Please try again." }, 502);
    }
    if (!order || !orderIdPattern.test(order.id) || order.amount !== amount || order.currency !== currency)
      return json({ error: "Checkout could not start. Please try again." }, 502);

    const now = Date.now();
    const label = ({ size, variant }) => (variant.pack ? `${size} · Pack of ${variant.pack}` : size);
    await db.run(
      `INSERT INTO checkout_orders
       (reference,user_id,razorpay_order_id,product_id,size,color,sku,amount,shipping_address,currency,placed_at,next_check_at,coupon_code,discount_cents,amazon_sku,listing_name,listing_image)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      reference, user?.id ?? null, order.id, first.productId, label(first), first.color, first.variant.sku, amount,
      JSON.stringify(shipping), currency, now, now + 10 * minute, coupon?.code ?? null, discount,
      first.variant.amazonSku ?? null, first.variant.listingName ?? null, first.variant.listingImage ?? null,
    );
    for (const [index, line] of lines.entries()) {
      await db.run(
        `INSERT INTO order_items
         (reference,line,product_id,sku,amazon_sku,size,color,quantity,unit_price_cents,listing_name,listing_image)
         VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
        reference, index + 1, line.productId, line.variant.sku, line.variant.amazonSku ?? null, label(line), line.color,
        line.quantity, line.variant.price_cents, line.variant.listingName ?? null, line.variant.listingImage ?? null,
      );
    }
    headers.set(tokenHeader, createOrderToken(order.id, account.key_secret));
    return json({ order_id: order.id, amount, currency, reference });
  }

  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = data;
  if (
    typeof orderId !== "string" || !orderIdPattern.test(orderId) ||
    typeof paymentId !== "string" || !/^pay_[a-zA-Z0-9]+$/.test(paymentId) ||
    !verifyOrderToken(requestHeaders.get(tokenHeader), orderId, account.key_secret)
  ) return json({ error: "The payment details do not match this checkout." }, 400);

  const order = await db.get(`SELECT ${columns} FROM checkout_orders WHERE razorpay_order_id=?`, orderId);
  if (!order || !matches(digest(`${order.razorpay_order_id}|${paymentId}`, account.key_secret), signature))
    return json({ error: "The payment signature could not be verified." }, 400);
  if (order.paid_at && order.razorpay_payment_id === paymentId)
    return json({ success: true, reference: order.reference, track: trackToken(env, order.reference) });

  let payment;
  try {
    payment = await razorpay.payments.fetch(paymentId);
    if (payment.id === paymentId) payment = await ensureCaptured(razorpay, payment, order);
  } catch (error) {
    console.error("Live Razorpay payment lookup failed", error?.statusCode ?? "network");
    return json({ success: false, pending: true, reference: order.reference }, 202);
  }
  if (payment.id !== paymentId || !matchesOrder(payment, order))
    return json({ error: "The payment amount or currency could not be verified." }, 400);
  if (!captured(payment, order))
    return json({ success: false, pending: true, reference: order.reference }, 202);
  await recordPaid(db, env, order, payment);
  return json({ success: true, reference: order.reference, track: trackToken(env, order.reference) });
}

export async function reconcileLiveCheckout(db, env) {
  const account = credentials(env);
  if (!account) return;
  const razorpay = new Razorpay(account);
  const now = Date.now();
  const pending = await db.all(
    `SELECT ${columns}, placed_at FROM checkout_orders
     WHERE paid_at IS NULL AND next_check_at<=? AND placed_at>? ORDER BY next_check_at LIMIT 20`,
    now, now - 7 * day,
  );
  const results = await Promise.allSettled(pending.map(async (order) => {
    const retryAfter = now - order.placed_at > day ? 6 * 60 * minute : 30 * minute;
    const payments = await razorpay.orders.fetchPayments(order.razorpay_order_id);
    const candidate = payments.items.find((payment) => captured(payment, order))
      || payments.items.find((payment) => payment.status === "authorized" && matchesOrder(payment, order));
    if (candidate) {
      const payment = await ensureCaptured(razorpay, candidate, order);
      if (captured(payment, order)) {
        await recordPaid(db, env, order, payment);
        return;
      }
    }
    await db.run("UPDATE checkout_orders SET next_check_at=? WHERE reference=?", now + retryAfter, order.reference);
  }));
  const failures = results.filter(({ status }) => status === "rejected").length;
  if (failures) console.error("Razorpay order reconciliation failures", failures);
}
