// Helpers shared by the order emails, the tracking page and the admin: delivery dates, tracking links, loading an order.
import { createHmac, timingSafeEqual } from "node:crypto";

const businessDaysToDeliver = 7;

/** Adds business days (Mon–Fri) to a timestamp and returns a YYYY-MM-DD date. Public holidays are not counted. */
export function addBusinessDays(ms, days = businessDaysToDeliver) {
  const date = new Date(ms);
  for (let left = days; left > 0; ) {
    date.setUTCDate(date.getUTCDate() + 1);
    const weekday = date.getUTCDay();
    if (weekday !== 0 && weekday !== 6) left--;
  }
  return date.toISOString().slice(0, 10);
}

export const estimatedDelivery = (order) =>
  order.estimated_delivery || addBusinessDays(order.paid_at ?? order.placed_at);

/** "2026-12-24" → "Thursday, December 24, 2026". */
export const longDate = (day) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  });

// A signed link lets guests open their order without an account. Derived from the Razorpay secret, so nothing new to configure.
export function trackToken(env, reference) {
  const secret = env?.RAZORPAY_KEY_SECRET;
  return secret ? createHmac("sha256", secret).update(`track:${reference}`).digest("hex").slice(0, 32) : "";
}

export function validToken(env, reference, token) {
  const expected = trackToken(env, reference);
  return (
    !!expected && typeof token === "string" && token.length === expected.length &&
    timingSafeEqual(Buffer.from(expected), Buffer.from(token))
  );
}

export const siteUrl = (env) => (env?.SITE_URL || "https://econestliving.in").replace(/\/$/, "");
export const orderLink = (env, reference) => `${siteUrl(env)}/order/${reference}?t=${trackToken(env, reference)}`;
export const supportEmail = (env) => env?.SUPPORT_EMAIL || "Econestexport@gmail.com";

export function carrierName(code) {
  const c = String(code || "").toUpperCase();
  if (!c) return "";
  if (c.includes("UPS")) return "UPS";
  if (c.includes("USPS")) return "USPS";
  if (c.includes("FEDEX")) return "FedEx";
  if (c.includes("AMZL") || c.includes("AMAZON")) return "Amazon Logistics";
  return String(code);
}

export function trackingUrl(carrier, numbers) {
  const number = encodeURIComponent(String(numbers || "").split(",")[0].trim());
  if (!number) return "";
  switch (carrierName(carrier)) {
    case "UPS": return `https://www.ups.com/track?tracknum=${number}`;
    case "USPS": return `https://tools.usps.com/go/TrackConfirmAction?tLabels=${number}`;
    case "FedEx": return `https://www.fedex.com/fedextrack/?trknbr=${number}`;
    case "Amazon Logistics": return `https://track.amazon.com/tracking/${number}`;
    default: return "";
  }
}

/** The order plus what a customer-facing view needs: product name, a photo, the parsed address. */
export async function loadOrder(db, reference) {
  const order = await db.get(
    `SELECT o.*,
       COALESCE(o.listing_name,(SELECT name FROM products p WHERE p.id=o.product_id)) AS product_name,
       COALESCE(o.listing_image,
         (SELECT url FROM product_images i WHERE i.product_id=o.product_id AND i.color=o.color ORDER BY i.sort_order,i.id LIMIT 1),
         (SELECT url FROM product_images i WHERE i.product_id=o.product_id ORDER BY i.sort_order,i.id LIMIT 1)
       ) AS image
     FROM checkout_orders o WHERE o.reference=?`,
    reference,
  );
  if (!order) return null;
  const lines = await db.all(
    `SELECT i.line,i.product_id,i.size,i.color,i.quantity,i.unit_price_cents,
       COALESCE(i.listing_name,(SELECT name FROM products p WHERE p.id=i.product_id)) AS name,
       COALESCE(i.listing_image,
         (SELECT url FROM product_images m WHERE m.product_id=i.product_id AND m.color=i.color ORDER BY m.sort_order,m.id LIMIT 1),
         (SELECT url FROM product_images m WHERE m.product_id=i.product_id ORDER BY m.sort_order,m.id LIMIT 1)
       ) AS image
     FROM order_items i WHERE i.reference=? ORDER BY i.line`,
    reference,
  );
  // Orders from before carts existed have no rows: they were always one unit of the product on the order itself.
  order.items = lines.length ? lines : [{
    line: 1, product_id: order.product_id, size: order.size, color: order.color, quantity: 1,
    unit_price_cents: order.amount + (order.discount_cents ?? 0), name: order.product_name ?? order.product_id, image: order.image,
  }];
  try {
    order.shipping = JSON.parse(order.shipping_address);
  } catch {
    order.shipping = {};
  }
  return order;
}
