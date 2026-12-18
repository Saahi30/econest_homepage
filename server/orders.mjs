// Order milestones (timeline + customer emails) and the customer-facing order lookup.
import { reject } from "./http.mjs";
import { queueEmail } from "./email.mjs";
import {
  carrierName, estimatedDelivery, loadOrder, trackingUrl, validToken,
} from "./order-core.mjs";

// Which milestone sends which email. "processing" only updates the timeline.
const emailFor = { paid: "confirmation", shipped: "shipped", delivered: "delivered", cancelled: "cancelled", refunded: "refunded" };
const rank = { new: 0, processing: 1, shipped: 2, delivered: 3 };
const notFound = "We couldn’t find that order. Check the order number and the email address used at checkout.";

/** Records a milestone on the order timeline and emails the customer. A failure here never blocks the order itself. */
export async function orderMilestone(db, env, reference, kind) {
  try {
    await db.run("INSERT OR IGNORE INTO order_events(reference,kind,at) VALUES(?,?,?)", reference, kind, Date.now());
    if (emailFor[kind]) await queueEmail(db, env, reference, emailFor[kind]);
  } catch (error) {
    console.error("Order milestone error", kind, error?.message);
  }
}

/** True when moving to `next` is forward progress, so automatic updates never undo an admin's decision. */
export const advances = (current, next) => (rank[next] ?? -1) > (rank[current] ?? 99);

const stages = [
  ["paid", "Order confirmed", "Payment received. We’re getting your order ready."],
  ["processing", "Preparing your order", "Your order is being picked and packed."],
  ["shipped", "Shipped", "On its way to you."],
  ["delivered", "Delivered", "Delivered. Enjoy."],
];

function timeline(order, events) {
  const at = (kind) => events.get(kind) ?? null;
  if (order.paid_at == null) {
    return {
      status: "pending",
      headline: "Waiting for payment confirmation",
      steps: [{ key: "pending", label: "Awaiting payment confirmation", note: "We’ll update this page as soon as your bank confirms.", at: null, done: false, current: true }],
    };
  }
  if (order.fulfillment === "cancelled" || order.fulfillment === "refunded") {
    const refunded = order.fulfillment === "refunded";
    return {
      status: order.fulfillment,
      headline: refunded ? "Refunded" : "Cancelled",
      steps: [
        { key: "paid", label: "Order confirmed", note: "", at: at("paid") ?? order.paid_at, done: true, current: false },
        {
          key: order.fulfillment,
          label: refunded ? "Refund issued" : "Order cancelled",
          note: refunded ? "Refunds take 5–10 business days to reach your bank." : "Any payment is returned to your original payment method.",
          at: at(order.fulfillment), done: true, current: true,
        },
      ],
    };
  }
  const reached = rank[order.fulfillment] ?? 0;
  const status = ["confirmed", "processing", "shipped", "delivered"][reached];
  return {
    status,
    headline: ["Order confirmed", "Preparing your order", "On its way", "Delivered"][reached],
    steps: stages.map(([key, label, note], i) => ({
      key, label, note: i <= reached ? note : "",
      at: i === 0 ? at("paid") ?? order.paid_at : i <= reached ? at(key) : null,
      done: i <= reached, current: i === reached,
    })),
  };
}

/** The customer-safe view of an order. Nothing here exposes payment ids, internal notes or Amazon details. */
async function orderView(db, env, order) {
  const events = new Map(
    (await db.all("SELECT kind,at FROM order_events WHERE reference=?", order.reference)).map((e) => [e.kind, e.at]),
  );
  const { status, headline, steps } = timeline(order, events);
  const tracking = order.tracking
    ? { number: order.tracking, carrier: carrierName(order.carrier), url: trackingUrl(order.carrier, order.tracking) }
    : null;
  const s = order.shipping;
  return {
    reference: order.reference,
    status,
    headline,
    placedAt: order.placed_at,
    paid: order.paid_at != null,
    estimatedDelivery: order.paid_at != null && status !== "cancelled" && status !== "refunded" ? estimatedDelivery(order) : null,
    steps,
    tracking,
    item: { name: order.product_name ?? order.product_id, size: order.size, color: order.color, image: order.image },
    items: order.items.map((i) => ({
      name: i.name ?? i.product_id, size: i.size, color: i.color, quantity: i.quantity, unitPrice: i.unit_price_cents, image: i.image,
    })),
    totals: {
      currency: order.currency,
      subtotal: order.amount + (order.discount_cents ?? 0),
      discount: order.discount_cents ?? 0,
      coupon: order.coupon_code,
      shipping: 0,
      total: order.amount,
    },
    shipping: { name: s.name, address: s.address, city: s.city, region: s.region, postalCode: s.postalCode, country: s.country },
    email: s.email,
  };
}

/**
 * POST /api/order-status. Access is any one of: the signed link token, the signed-in owner, or the checkout email.
 * Every failure gives the same answer so order numbers can't be probed.
 */
export async function handleOrderStatus(data, { db, env, user, throttle, refresh }) {
  const reference = typeof data.reference === "string" ? data.reference.trim().toUpperCase() : "";
  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  if (!/^ECO-[A-F0-9]{20}$/.test(reference)) {
    if (email && !(await throttle("track"))) reject(429, "Too many attempts. Please try again shortly.");
    reject(404, notFound);
  }
  const order = await loadOrder(db, reference);
  let allowed = !!order && validToken(env, reference, data.token);
  if (order && !allowed && user && order.user_id === user.id) allowed = true;
  if (!allowed && email) {
    if (!(await throttle("track"))) reject(429, "Too many attempts. Please try again shortly.");
    allowed = !!order && String(order.shipping.email ?? "").trim().toLowerCase() === email;
  }
  if (!order || !allowed) reject(404, notFound);
  // Only now that the caller is authorised: ask Amazon for fresh news, so the page is current without waiting for the cron.
  if (refresh) {
    try {
      if (await refresh(order.reference)) return orderView(db, env, await loadOrder(db, reference));
    } catch (error) {
      console.error("Live Amazon check failed", error?.message);
    }
  }
  return orderView(db, env, order);
}
