import { createHmac, timingSafeEqual } from "node:crypto";
import Razorpay from "razorpay";

const createOrderRoute = "/api/create-order";
export const orderIdPattern = /^order_[a-zA-Z0-9]+$/;
export const tokenHeader = "X-Checkout-Order-Token";

export function isPaymentRoute(route) {
  return route === createOrderRoute || route === "/api/verify-payment";
}

export function digest(message, secret) {
  return createHmac("sha256", secret).update(message).digest();
}

export function matches(expected, signature) {
  return (
    typeof signature === "string" &&
    /^[a-f0-9]{64}$/i.test(signature) &&
    timingSafeEqual(expected, Buffer.from(signature, "hex"))
  );
}

export function createOrderToken(orderId, secret) {
  const proof = digest(`checkout-order:${orderId}`, secret).toString("hex");
  return `${orderId}.${proof}`;
}

export function verifyOrderToken(token, orderId, secret) {
  const [claimedId, proof, extra] = (token || "").split(".");
  return (
    extra === undefined &&
    claimedId === orderId &&
    matches(digest(`checkout-order:${orderId}`, secret), proof)
  );
}

export async function handlePayment(
  route,
  data,
  requestHeaders,
  headers,
  { env, throttle },
) {
  const json = (body, status = 200) => Response.json(body, { status, headers });
  const keyId = env?.RAZORPAY_KEY_ID;
  const secret = env?.RAZORPAY_KEY_SECRET;

  if (route === createOrderRoute) {
    const { amount, currency, receipt } = data;
    if (!Number.isSafeInteger(amount) || amount < 100) {
      return json({ error: "Amount must be at least 100 paise, as a whole number." }, 400);
    }
    if (
      typeof currency !== "string" ||
      !/^[A-Z]{3}$/.test(currency) ||
      typeof receipt !== "string" ||
      !receipt.trim() ||
      receipt.length > 40
    ) {
      return json({ error: "A three-letter currency and a receipt of up to 40 characters are required." }, 400);
    }
    if (!keyId?.startsWith("rzp_test_") || !secret)
      return json({ error: "Razorpay test checkout is unavailable." }, 500);
    if (!(await throttle("checkout")))
      return json({ error: "Too many checkout attempts. Please try again later." }, 429);

    try {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: secret });
      const order = await razorpay.orders.create({ amount, currency, receipt });
      if (
        !orderIdPattern.test(order.id) ||
        order.amount !== amount ||
        order.currency !== currency
      )
        return json({ error: "Razorpay returned an unexpected order." }, 500);

      // Authenticate the server-created order ID across requests without a database record.
      headers.set(tokenHeader, createOrderToken(order.id, secret));
      return json({ order_id: order.id, amount: order.amount, currency: order.currency });
    } catch (error) {
      if (error.statusCode === 401 || error.statusCode === 403)
        return json({ error: "Razorpay could not authenticate the checkout." }, 401);
      return json({ error: "Could not create a Razorpay order. Please try again." }, 500);
    }
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = data;
  if (
    typeof razorpay_order_id !== "string" ||
    !orderIdPattern.test(razorpay_order_id) ||
    typeof razorpay_payment_id !== "string" ||
    !/^pay_[a-zA-Z0-9]+$/.test(razorpay_payment_id) ||
    typeof razorpay_signature !== "string" ||
    !razorpay_signature
  )
    return json({ error: "Payment ID, order ID and signature are required." }, 400);
  if (!keyId?.startsWith("rzp_test_") || !secret)
    return json({ error: "Razorpay test checkout is unavailable." }, 500);

  if (!verifyOrderToken(requestHeaders.get(tokenHeader), razorpay_order_id, secret))
    return json({ error: "The payment does not match this checkout order." }, 400);
  if (!matches(digest(`${razorpay_order_id}|${razorpay_payment_id}`, secret), razorpay_signature))
    return json({ error: "The payment signature could not be verified." }, 400);

  return json({ success: true });
}
