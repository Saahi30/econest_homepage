// Amazon Multi-Channel Fulfillment (MCF) through the Selling Partner API.
//
// Flow: a paid order is queued (mcf_status='pending'), the 5-minute cron submits it to Amazon
// (createFulfillmentOrder), then polls Amazon until it ships and copies the tracking number back.
// The storefront reference is the sellerFulfillmentOrderId, so a retry can never create a second order.
import { reject } from "./http.mjs";
import { advances, orderMilestone } from "./orders.mjs";

const hosts = {
  na: "sellingpartnerapi-na.amazon.com",
  eu: "sellingpartnerapi-eu.amazon.com",
  fe: "sellingpartnerapi-fe.amazon.com",
};
const usMarketplace = "ATVPDKIKX0DER";
const speeds = new Set(["Standard", "Expedited", "Priority"]);
const orders = "/fba/outbound/2020-07-01/fulfillmentOrders";
const minute = 60_000;
const maxAttempts = 6;
const pollEvery = 30 * minute;
const lease = 10 * minute;
const tokens = new Map();

class McfError extends Error {
  constructor(message, { transient = false, status = 0 } = {}) {
    super(message);
    this.transient = transient;
    this.status = status;
  }
}

export function spApiConfig(env) {
  const clientId = env?.SP_API_CLIENT_ID;
  const clientSecret = env?.SP_API_CLIENT_SECRET;
  const refreshToken = env?.SP_API_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) return null;
  return {
    clientId,
    clientSecret,
    refreshToken,
    host: hosts[env.SP_API_REGION] ?? hosts.na,
    marketplaceId: env.SP_API_MARKETPLACE_ID || usMarketplace,
  };
}

/** Keep fulfillment in sandbox unless it is explicitly switched to live. */
export function mcfConfig(env) {
  const config = spApiConfig(env);
  if (!config || env.MCF_ENABLED === "false") return null;
  const sandbox = env.SP_API_SANDBOX !== "false";
  return {
    ...config,
    sandbox,
    mode: sandbox ? "sandbox" : "live",
    host: sandbox ? `sandbox.${config.host}` : config.host,
    speed: speeds.has(env.MCF_SHIPPING_SPEED) ? env.MCF_SHIPPING_SPEED : "Standard",
  };
}

export function mcfInfo(env) {
  const cfg = mcfConfig(env);
  return { enabled: !!cfg, mode: cfg?.mode ?? null };
}

async function accessToken(cfg) {
  const cached = tokens.get(cfg.refreshToken);
  if (cached && cached.expires > Date.now() + minute) return cached.token;
  let response;
  try {
    response = await fetch("https://api.amazon.com/auth/o2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: cfg.refreshToken,
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
      }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw new McfError("Could not reach Amazon login.", { transient: true });
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) {
    throw new McfError(`Amazon login failed: ${data.error_description || data.error || response.status}`, {
      transient: response.status >= 500 || response.status === 429,
      status: response.status,
    });
  }
  tokens.set(cfg.refreshToken, { token: data.access_token, expires: Date.now() + (data.expires_in ?? 3600) * 1000 });
  return data.access_token;
}

export async function spApiCall(cfg, method, path, body) {
  const token = await accessToken(cfg);
  let response;
  try {
    response = await fetch(`https://${cfg.host}${path}`, {
      method,
      headers: {
        "x-amz-access-token": token,
        "Content-Type": "application/json",
        "User-Agent": "EconestLiving/1.0 (Language=JavaScript)",
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw new McfError("Could not reach Amazon.", { transient: true });
  }
  const data = await response.json().catch(() => ({}));
  if (response.ok) return data;
  if (response.status === 401) tokens.delete(cfg.refreshToken);
  const first = data.errors?.[0];
  const detail = first ? `${first.code}: ${first.message}` : "request failed";
  throw new McfError(`Amazon ${response.status} ${detail}`.slice(0, 300), {
    // 401 retries once with a fresh token; 429 and 5xx are Amazon-side and worth another try.
    transient: response.status === 401 || response.status === 429 || response.status >= 500,
    status: response.status,
  });
}

function fulfillmentBody(cfg, order, items) {
  let shipping = {};
  try {
    shipping = JSON.parse(order.shipping_address);
  } catch {}
  return {
    marketplaceId: cfg.marketplaceId,
    sellerFulfillmentOrderId: order.reference,
    displayableOrderId: order.reference,
    displayableOrderDate: new Date(order.paid_at ?? order.placed_at).toISOString(),
    displayableOrderComment: "Thank you for shopping with Econest Living.",
    shippingSpeedCategory: cfg.speed,
    fulfillmentAction: "Ship",
    fulfillmentPolicy: "FillOrKill",
    destinationAddress: {
      name: shipping.name,
      addressLine1: String(shipping.address ?? "").slice(0, 180),
      city: shipping.city,
      stateOrRegion: shipping.region,
      postalCode: shipping.postalCode,
      countryCode: shipping.country,
      phone: shipping.phone,
    },
    items: items.map(({ sku, line, quantity }) => ({
      sellerSku: sku, sellerFulfillmentOrderItemId: `${order.reference}-${line}`, quantity,
    })),
  };
}

const orderSql = `SELECT o.reference,o.paid_at,o.placed_at,o.shipping_address,o.mcf_attempts,o.mcf_status,o.mcf_mode,
  COALESCE(o.amazon_sku, NULLIF((SELECT v.amazon_sku FROM variants v WHERE v.sku=o.sku),''), o.sku,
           (SELECT COALESCE(NULLIF(v.amazon_sku,''), v.sku) FROM variants v
             WHERE v.product_id=o.product_id AND v.size=o.size AND v.color=o.color)) AS seller_sku
  FROM checkout_orders o WHERE o.reference=?`;

// Every line of the order, with the SKU Amazon knows it by. Orders placed before carts existed have no rows here.
const itemsSql = `SELECT i.line, i.quantity,
  COALESCE(i.amazon_sku, NULLIF((SELECT v.amazon_sku FROM variants v WHERE v.sku=i.sku),''), i.sku,
           (SELECT COALESCE(NULLIF(v.amazon_sku,''), v.sku) FROM variants v
             WHERE v.product_id=i.product_id AND v.size=i.size AND v.color=i.color)) AS sku
  FROM order_items i WHERE i.reference=? ORDER BY i.line`;

export async function fulfillmentItems(db, order) {
  const rows = await db.all(itemsSql, order.reference);
  if (rows.length) return rows;
  return order.seller_sku ? [{ line: 1, quantity: 1, sku: order.seller_sku }] : [];
}

async function markSubmitted(db, cfg, reference) {
  await db.run(
    `UPDATE checkout_orders SET mcf_status='submitted', mcf_mode=?, mcf_error='', mcf_submitted_at=?,
       mcf_attempts=mcf_attempts+1, mcf_next_at=? WHERE reference=?`,
    cfg.mode, Date.now(), Date.now() + 15 * minute, reference,
  );
}

async function markFailed(db, reference, message) {
  await db.run(
    "UPDATE checkout_orders SET mcf_status='failed', mcf_error=?, mcf_attempts=mcf_attempts+1 WHERE reference=?",
    message, reference,
  );
}

/** Sends one queued order to Amazon. Safe to call concurrently: only the call that wins the lease proceeds. */
async function submitOrder(db, cfg, reference) {
  const now = Date.now();
  const claim = await db.run(
    "UPDATE checkout_orders SET mcf_next_at=? WHERE reference=? AND mcf_status='pending' AND mcf_next_at<=?",
    now + lease, reference, now,
  );
  if (!claim.changes) return;
  const order = await db.get(orderSql, reference);
  if (!order) return;
  const items = await fulfillmentItems(db, order);
  if (!items.length || items.some((item) => !item.sku))
    return markFailed(db, reference, "This order has an item with no SKU to send to Amazon.");

  try {
    await spApiCall(cfg, "POST", orders, fulfillmentBody(cfg, order, items));
    await markSubmitted(db, cfg, reference);
  } catch (error) {
    if (!(error instanceof McfError)) throw error;
    if (!error.transient) {
      // A rejected duplicate means an earlier attempt got through before we recorded it.
      const existing = await spApiCall(cfg, "GET", `${orders}/${encodeURIComponent(reference)}`).catch(() => null);
      if (existing?.payload?.fulfillmentOrder) return markSubmitted(db, cfg, reference);
      return markFailed(db, reference, error.message);
    }
    const attempts = order.mcf_attempts + 1;
    if (attempts >= maxAttempts) return markFailed(db, reference, `${error.message} (gave up after ${attempts} tries)`);
    await db.run(
      "UPDATE checkout_orders SET mcf_attempts=?, mcf_error=?, mcf_next_at=? WHERE reference=?",
      attempts, error.message, now + Math.min(5 * minute * 2 ** attempts, 6 * 60 * minute), reference,
    );
  }
}

/** Reads Amazon's view of a submitted order and copies progress and tracking back to the storefront. */
async function syncOrder(db, env, cfg, reference) {
  const next = Date.now() + pollEvery;
  let payload;
  try {
    payload = (await spApiCall(cfg, "GET", `${orders}/${encodeURIComponent(reference)}`)).payload;
  } catch (error) {
    if (!(error instanceof McfError)) throw error;
    if (error.status === 404) return markFailed(db, reference, "Amazon has no record of this order. Send it again.");
    await db.run("UPDATE checkout_orders SET mcf_error=?, mcf_next_at=? WHERE reference=?", error.message, next, reference);
    return;
  }
  const status = payload?.fulfillmentOrder?.fulfillmentOrderStatus;
  const shipped = (payload?.fulfillmentShipments ?? []).filter((s) => s.fulfillmentShipmentStatus === "SHIPPED");
  const packages = shipped.flatMap((s) => s.fulfillmentShipmentPackage ?? []).filter((p) => p.trackingNumber);
  const tracking = [...new Set(packages.map((p) => p.trackingNumber))].join(", ");
  const carrier = packages[0]?.carrierCode ?? "";
  // Re-read the order so an admin's own status change is never overwritten.
  const current = await db.get("SELECT fulfillment FROM checkout_orders WHERE reference=?", reference);
  if (!current) return;

  if (shipped.length && tracking) {
    // Tracking is saved first, so the "shipped" email always carries it. An admin's own tracking number is kept.
    await db.run(
      "UPDATE checkout_orders SET mcf_status='shipped', mcf_error='', tracking=CASE WHEN tracking='' THEN ? ELSE tracking END, carrier=CASE WHEN carrier='' THEN ? ELSE carrier END WHERE reference=?",
      tracking, carrier, reference,
    );
    if (advances(current.fulfillment, "shipped")) {
      await db.run("UPDATE checkout_orders SET fulfillment='shipped' WHERE reference=?", reference);
      await orderMilestone(db, env, reference, "shipped");
    }
  } else if (status === "CANCELLED") {
    await db.run("UPDATE checkout_orders SET mcf_status='cancelled', mcf_error=? WHERE reference=?", "Amazon cancelled this fulfillment order.", reference);
  } else if (status === "UNFULFILLABLE" || status === "INVALID") {
    await markFailed(db, reference, `Amazon could not fulfil this order (${status}). Check FBA stock and the address in Seller Central.`);
  } else {
    await db.run("UPDATE checkout_orders SET mcf_error='', mcf_next_at=? WHERE reference=?", next, reference);
    if (["PLANNING", "PROCESSING", "COMPLETE", "COMPLETE_PARTIALLED"].includes(status) && advances(current.fulfillment, "processing")) {
      await db.run("UPDATE checkout_orders SET fulfillment='processing' WHERE reference=?", reference);
      await orderMilestone(db, env, reference, "processing");
    }
  }
}

/**
 * Called when a customer opens their order page: ask Amazon right now instead of waiting for the cron.
 * At most one Amazon call per order per minute, however many times the page is opened. Returns true if it checked.
 */
export async function refreshFromAmazon(db, env, reference, minAge = minute) {
  const cfg = mcfConfig(env);
  if (!cfg || cfg.sandbox) return false;
  const now = Date.now();
  const claim = await db.run(
    "UPDATE checkout_orders SET mcf_checked_at=? WHERE reference=? AND mcf_status='submitted' AND mcf_mode='live' AND mcf_checked_at<=?",
    now, reference, now - minAge,
  );
  if (!claim.changes) return false;
  await syncOrder(db, env, cfg, reference);
  return true;
}

/** Queues a freshly paid order. Called once, by the call that marked the order paid. */
export async function queueMcf(db, env, reference) {
  if (!mcfConfig(env)) return;
  await db.run(
    "UPDATE checkout_orders SET mcf_status='pending', mcf_next_at=0, mcf_attempts=0, mcf_error='' WHERE reference=? AND mcf_status=''",
    reference,
  );
}

/** Cron entry point: submit what is queued, then check on what Amazon is already handling. */
export async function processMcf(db, env) {
  const cfg = mcfConfig(env);
  if (!cfg) return;
  const now = Date.now();
  const queued = await db.all(
    `SELECT reference FROM checkout_orders WHERE mcf_status='pending' AND mcf_next_at<=? AND paid_at IS NOT NULL
       AND fulfillment NOT IN ('cancelled','refunded') ORDER BY mcf_next_at LIMIT 5`,
    now,
  );
  for (const { reference } of queued) {
    try {
      await submitOrder(db, cfg, reference);
    } catch (error) {
      console.error("MCF submit error", reference, error?.message);
    }
  }
  // Sandbox data is canned, so it must never move a real order's status or tracking.
  if (cfg.sandbox) return;
  const active = await db.all(
    "SELECT reference FROM checkout_orders WHERE mcf_status='submitted' AND mcf_mode='live' AND mcf_next_at<=? ORDER BY mcf_next_at LIMIT 10",
    now,
  );
  for (const { reference } of active) {
    try {
      await syncOrder(db, env, cfg, reference);
    } catch (error) {
      console.error("MCF sync error", reference, error?.message);
    }
  }
}

/**
 * Called when an admin cancels or refunds an order. Returns a warning to show the admin, or "".
 * A shipped order cannot be cancelled at Amazon, so that is left alone.
 */
export async function cancelMcf(db, env, reference) {
  const order = await db.get("SELECT mcf_status,mcf_mode FROM checkout_orders WHERE reference=?", reference);
  if (!order) return "";
  if (order.mcf_status === "pending" || (order.mcf_status === "submitted" && order.mcf_mode === "sandbox")) {
    await db.run("UPDATE checkout_orders SET mcf_status='cancelled', mcf_error='' WHERE reference=?", reference);
    return "";
  }
  if (order.mcf_status !== "submitted") return "";
  const cfg = mcfConfig(env);
  if (!cfg || cfg.sandbox) return "This order was already sent to Amazon. Cancel it in Seller Central.";
  try {
    await spApiCall(cfg, "PUT", `${orders}/${encodeURIComponent(reference)}/cancel`);
    await db.run("UPDATE checkout_orders SET mcf_status='cancelled', mcf_error='' WHERE reference=?", reference);
    return "";
  } catch (error) {
    if (!(error instanceof McfError)) throw error;
    const message = `Could not cancel at Amazon (${error.message}). Check Seller Central.`;
    await db.run("UPDATE checkout_orders SET mcf_error=? WHERE reference=?", message, reference);
    return message;
  }
}

/** Admin button: send, or resend, one paid order to Amazon right now. */
export async function sendToMcf(db, env, reference) {
  const cfg = mcfConfig(env);
  if (!cfg) reject(503, "Amazon MCF is not configured on this server.");
  const order = await db.get(
    "SELECT paid_at,fulfillment,mcf_status,mcf_mode FROM checkout_orders WHERE reference=?",
    reference,
  );
  if (!order) reject(404, "Order not found.");
  if (order.paid_at == null) reject(409, "Only paid orders can be sent to Amazon.");
  if (order.fulfillment === "cancelled" || order.fulfillment === "refunded")
    reject(409, "This order is cancelled or refunded.");
  if ((order.mcf_status === "submitted" || order.mcf_status === "shipped") && order.mcf_mode === cfg.mode)
    reject(409, "This order is already with Amazon.");
  await db.run(
    "UPDATE checkout_orders SET mcf_status='pending', mcf_next_at=0, mcf_attempts=0, mcf_error='' WHERE reference=?",
    reference,
  );
  await submitOrder(db, cfg, reference);
  return db.get("SELECT mcf_status,mcf_mode,mcf_error FROM checkout_orders WHERE reference=?", reference);
}
