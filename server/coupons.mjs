import { amazonStorefront } from "./amazon-catalog.mjs";
// Coupon rules and order pricing. Used by the checkout preview and by order creation,
// so the discount a shopper sees is always the one the server charges.
import { randomBytes } from "node:crypto";
import { reject } from "./http.mjs";

const hold = 30 * 60_000; // an unpaid order holds a coupon use for 30 minutes
export const codePattern = /^[A-Z0-9][A-Z0-9_-]{2,31}$/;
export const normalizeCode = (value) => (typeof value === "string" ? value.trim().toUpperCase() : "");

export function discountFor(coupon, subtotal) {
  const raw = coupon.kind === "percent" ? Math.floor((subtotal * coupon.value) / 100) : coupon.value;
  // Razorpay needs at least 1.00 left to charge.
  return Math.max(0, Math.min(raw, subtotal - 100));
}

export function describe(coupon) {
  const off = coupon.kind === "percent" ? `${coupon.value}% off` : `$${(coupon.value / 100).toFixed(2)} off`;
  return coupon.min_subtotal_cents
    ? `${off} orders over $${(coupon.min_subtotal_cents / 100).toFixed(2)}`
    : off;
}

async function usage(db, code, now, { email, userId }) {
  const live = "(paid_at IS NOT NULL OR placed_at > ?) AND fulfillment NOT IN ('cancelled','refunded')";
  const total = await db.get(
    `SELECT COUNT(*) AS n FROM checkout_orders WHERE coupon_code=? AND ${live}`,
    code, now - hold,
  );
  let mine = 0;
  if (email || userId) {
    mine = (
      await db.get(
        `SELECT COUNT(*) AS n FROM checkout_orders WHERE coupon_code=? AND ${live}
         AND (lower(json_extract(shipping_address,'$.email'))=? OR (user_id IS NOT NULL AND user_id=?))`,
        code, now - hold, (email || "").toLowerCase(), userId ?? -1,
      )
    ).n;
  }
  return { total: total.n, mine };
}

/** Validates a code for this subtotal and customer; returns the coupon and discount or rejects with a reason. */
export async function applyCoupon(db, { code, subtotal, email, userId, now = Date.now() }) {
  const wanted = normalizeCode(code);
  const coupon = codePattern.test(wanted) ? await db.get("SELECT * FROM coupons WHERE code=?", wanted) : null;
  if (
    !coupon || !coupon.active ||
    (coupon.starts_at && coupon.starts_at > now) ||
    (coupon.expires_at && coupon.expires_at <= now)
  ) reject(400, "That code isn’t valid or has expired.");
  if (subtotal < coupon.min_subtotal_cents)
    reject(400, `This code needs an order of at least $${(coupon.min_subtotal_cents / 100).toFixed(2)}.`);
  // A personal coupon (such as the welcome offer) belongs to one account and only works while signed in to it.
  if (coupon.user_id != null) {
    if (userId == null) reject(400, "Sign in to your account to use this code.");
    if (coupon.user_id !== userId) reject(400, "That code isn’t valid or has expired.");
  }
  const used = await usage(db, coupon.code, now, { email, userId });
  if (coupon.max_uses && used.total >= coupon.max_uses) reject(400, "That code has been fully redeemed.");
  if (coupon.one_per_customer && used.mine > 0) reject(400, "You’ve already used this code.");
  const discount = discountFor(coupon, subtotal);
  if (discount <= 0) reject(400, "That code doesn’t apply to this order.");
  return { coupon, discount };
}

export const maxCartLines = 10;
export const maxLineQuantity = 10;

/** Turns whatever the browser sent into clean, merged cart lines, or null if it is malformed. */
export function readCartItems(data) {
  const raw = Array.isArray(data.items) ? data.items : [data];
  if (raw.length < 1 || raw.length > maxCartLines) return null;
  const merged = new Map();
  for (const entry of raw) {
    const { productId, sku, size, color } = entry ?? {};
    const quantity = entry?.quantity === undefined ? 1 : entry.quantity;
    if (![productId, size, color].every((value) => typeof value === "string" && value && value.length <= 300)) return null;
    if (sku !== undefined && sku !== null && (typeof sku !== "string" || sku.length > 100)) return null;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > maxLineQuantity) return null;
    const key = JSON.stringify([productId, sku ?? null, size, color]);
    const line = merged.get(key);
    if (line) line.quantity += quantity;
    else merged.set(key, { productId, sku: sku ?? undefined, size, color, quantity });
  }
  const lines = [...merged.values()];
  if (lines.some((line) => line.quantity > maxLineQuantity)) return null;
  return lines;
}

/**
 * Prices a cart of one or more lines, with an optional coupon applied to the cart subtotal.
 * Returns null if any line can't be bought. Used by the checkout preview and by order creation,
 * so the total a shopper sees is the one the server charges.
 */
export async function quoteCart(db, { items, code, email, userId }) {
  if (!Array.isArray(items) || items.length === 0) return null;
  const amazon = await amazonStorefront(db);
  const lines = [];
  for (const { productId, sku, size, color, quantity } of items) {
    const product = amazon?.products.find((item) => item.id === productId);
    let variant;
    if (product) {
      const selected = product.variants.find((item) => item.sku === sku && item.size === size && item.color === color);
      if (!selected?.priceCents || !amazon.fresh) return null;
      variant = {
        sku: selected.sku, amazonSku: selected.sku, price_cents: selected.priceCents, stock: selected.inFba,
        listingName: product.name, listingImage: selected.images[0]?.url ?? null, pack: selected.pack,
      };
    } else {
      variant = await db.get(
        `SELECT v.sku, v.price_cents, v.stock FROM variants v JOIN products p ON p.id = v.product_id
         WHERE v.product_id=? AND v.size=? AND v.color=? AND v.active=1 AND p.active=1`,
        productId, size, color,
      );
    }
    if (!variant) return null;
    lines.push({ productId, size, color, quantity, variant });
  }
  const subtotal = lines.reduce((sum, line) => sum + line.variant.price_cents * line.quantity, 0);
  if (!normalizeCode(code)) return { lines, subtotal, discount: 0, total: subtotal, coupon: null };
  const { coupon, discount } = await applyCoupon(db, { code, subtotal, email, userId });
  return { lines, subtotal, discount, total: subtotal - discount, coupon };
}

/** Coupons marked public and currently usable, shown in a signed-in customer's account. */
export async function publicCoupons(db, now = Date.now()) {
  const rows = await db.all(
    `SELECT code,description,kind,value,min_subtotal_cents,expires_at FROM coupons
     WHERE active=1 AND public=1 AND (starts_at IS NULL OR starts_at<=?) AND (expires_at IS NULL OR expires_at>?)
     ORDER BY created_at DESC LIMIT 20`,
    now, now,
  );
  return rows.map((c) => ({ code: c.code, description: c.description, terms: describe(c), expires_at: c.expires_at }));
}

export const welcomePercent = 11;
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I, so a code read from an email can be typed back

/** Gives a new account its one-time welcome coupon and returns the code. Safe to call twice: the first one wins. */
export async function issueWelcomeCoupon(db, userId, now = Date.now()) {
  const existing = await db.get("SELECT code FROM coupons WHERE user_id=? ORDER BY created_at LIMIT 1", userId);
  if (existing) return existing.code;
  for (let attempt = 0; attempt < 5; attempt++) {
    const suffix = [...randomBytes(6)].map((b) => alphabet[b % alphabet.length]).join("");
    const code = `WELCOME${welcomePercent}-${suffix}`;
    const result = await db.run(
      `INSERT OR IGNORE INTO coupons(code,description,kind,value,min_subtotal_cents,max_uses,one_per_customer,active,public,created_at,user_id)
       VALUES(?,?,'percent',?,0,1,1,1,0,?,?)`,
      code, "Welcome offer: one-time discount on your order", welcomePercent, now, userId,
    );
    if (result.changes) return code;
  }
  throw new Error("Could not generate a welcome code.");
}

/** A signed-in customer's own coupons, with whether each has been redeemed on a live order. */
export async function personalCoupons(db, userId) {
  const rows = await db.all(
    `SELECT c.code,c.description,c.kind,c.value,c.min_subtotal_cents,c.expires_at,
       (SELECT COUNT(*) FROM checkout_orders o WHERE o.coupon_code=c.code AND o.paid_at IS NOT NULL
          AND o.fulfillment NOT IN ('cancelled','refunded')) AS used
     FROM coupons c WHERE c.user_id=? AND c.active=1 ORDER BY c.created_at DESC`,
    userId,
  );
  return rows.map((c) => ({
    code: c.code, description: c.description, terms: describe(c), expires_at: c.expires_at, personal: true, used: c.used > 0,
  }));
}
