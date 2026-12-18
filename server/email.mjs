// Transactional order emails, sent through Resend.
//
// Each (order, kind) is queued once in `order_emails`, sent straight away, and retried by the cron if Resend
// is down. A row can only ever be sent once, so status changes made twice never email the customer twice.
import {
  carrierName, estimatedDelivery, loadOrder, longDate, orderLink, siteUrl, supportEmail, trackingUrl,
} from "./order-core.mjs";

const minute = 60_000;
const maxAttempts = 5;
const lease = 5 * minute;
const giveUpAfter = 3 * 24 * 60 * minute;

const ink = "#2F2A24";
const brown = "#654531";
const muted = "#675F56";
const paper = "#F7F1E8";
const card = "#FFFCF7";
const rule = "#E3D9C9";
const serif = "Cormorant Garamond, Georgia, 'Times New Roman', serif";
const sans = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const money = (cents, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format((cents ?? 0) / 100);

function content(kind, order, env) {
  const first = String(order.shipping.name || "there").trim().split(/\s+/)[0];
  const arrival = longDate(estimatedDelivery(order));
  const link = orderLink(env, order.reference);
  const carrier = carrierName(order.carrier);
  const trackLink = trackingUrl(order.carrier, order.tracking);
  const help = `Questions? Just reply to this email or write to ${supportEmail(env)}.`;
  switch (kind) {
    case "confirmation":
      return {
        subject: `Your Econest Living order is confirmed · ${order.reference}`,
        preheader: `Thank you, ${first}. Estimated delivery ${arrival}.`,
        title: `Thank you, ${first}.`,
        lead: "Your order is confirmed and your payment has been received. We’re getting it ready, and we’ll email you again the moment it ships.",
        estimate: arrival,
        button: ["View your order", link],
        help,
      };
    case "shipped":
      return {
        subject: `Your order is on its way · ${order.reference}`,
        preheader: order.tracking ? `Tracking ${order.tracking}` : "Your order has shipped.",
        title: "Your order is on its way.",
        lead: `Good news, ${first}. Your order has shipped${carrier ? ` with ${carrier}` : ""}.`,
        estimate: arrival,
        tracking: order.tracking ? { number: order.tracking, carrier } : null,
        button: trackLink ? ["Track your package", trackLink] : ["View your order", link],
        help,
      };
    case "delivered":
      return {
        subject: `Your order has been delivered · ${order.reference}`,
        preheader: "We hope you love it.",
        title: "Your order has arrived.",
        lead: `Your order is marked as delivered, ${first}. We hope you love it. If anything isn’t right, reply to this email and we’ll make it right.`,
        button: ["View your order", link],
        help,
      };
    case "cancelled":
      return {
        subject: `Your order has been cancelled · ${order.reference}`,
        preheader: "Your order was cancelled.",
        title: "Your order has been cancelled.",
        lead: `We’ve cancelled this order, ${first}. If you were charged, the full amount will be returned to your original payment method within 5–10 business days.`,
        button: ["View your order", link],
        help,
      };
    case "refunded":
      return {
        subject: `Your refund has been issued · ${order.reference}`,
        preheader: `Refund of ${money(order.amount, order.currency)}.`,
        title: "Your refund is on its way.",
        lead: `We’ve refunded ${money(order.amount, order.currency)} to your original payment method. Depending on your bank it can take 5–10 business days to appear.`,
        button: ["View your order", link],
        help,
      };
    default:
      return null;
  }
}


/** The shared email shell: brand header, card, footer. `inner` is the card's content. */
function frame(c, site, inner) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(c.subject)}</title></head>
<body style="margin:0;padding:0;background:${paper};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(c.preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${paper};"><tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
    <tr><td align="center" style="padding:0 0 22px;">
      <a href="${esc(site)}" style="text-decoration:none;font:600 13px ${sans};letter-spacing:.32em;color:${ink};">ECONEST <span style="font-weight:400;color:${muted};">LIVING</span></a>
    </td></tr>
    <tr><td style="background:${card};border:1px solid ${rule};padding:38px 36px 30px;">
${inner}
    </td></tr>
    <tr><td align="center" style="padding:22px 12px 0;font:400 12px/1.6 ${sans};color:${muted};">
      Econest Living · Luxury cotton bedding<br>
      <a href="${esc(site)}" style="color:${muted};">${esc(site.replace(/^https?:\/\//, ""))}</a>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;
}

function render(kind, order, env) {
  const c = content(kind, order, env);
  if (!c) return null;
  const site = siteUrl(env);
  const s = order.shipping;
  const subtotal = order.amount + (order.discount_cents ?? 0);
  const place = [s.city, s.region, s.postalCode].filter(Boolean).join(", ");

  const row = (label, value, strong) =>
    `<tr><td style="padding:5px 0;font:${strong ? "600" : "400"} 14px ${sans};color:${strong ? ink : muted};">${label}</td>` +
    `<td align="right" style="padding:5px 0;font:${strong ? "600" : "400"} 14px ${sans};color:${ink};">${value}</td></tr>`;

  const button = c.button
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 4px;"><tr><td style="background:${brown};">
        <a href="${esc(c.button[1])}" style="display:inline-block;padding:14px 28px;font:600 14px ${sans};color:#ffffff;text-decoration:none;letter-spacing:.02em;">${esc(c.button[0])}</a>
      </td></tr></table>`
    : "";
  const estimate = c.estimate
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0 0;background:${paper};border:1px solid ${rule};"><tr><td style="padding:18px 20px;">
        <div style="font:600 11px ${sans};letter-spacing:.16em;text-transform:uppercase;color:${muted};">Estimated delivery</div>
        <div style="font:400 26px/1.25 ${serif};color:${ink};margin-top:4px;">${esc(c.estimate)}</div>
        <div style="font:400 12px ${sans};color:${muted};margin-top:4px;">Free shipping · usually 7 business days from order</div>
      </td></tr></table>`
    : "";
  const tracking = c.tracking
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0 0;border:1px solid ${rule};"><tr><td style="padding:14px 20px;">
        <div style="font:600 11px ${sans};letter-spacing:.16em;text-transform:uppercase;color:${muted};">Tracking${c.tracking.carrier ? ` · ${esc(c.tracking.carrier)}` : ""}</div>
        <div style="font:500 16px ${sans};color:${ink};margin-top:4px;word-break:break-all;">${esc(c.tracking.number)}</div>
      </td></tr></table>`
    : "";
  const picture = (value) => (value ? (value.startsWith("/") ? site + value : value) : "");
  const item = order.items.map((line, index) => {
    const photo = picture(line.image);
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${index === 0 ? `margin-top:28px;` : ""}border-top:1px solid ${rule};"><tr>
      ${photo ? `<td width="88" style="padding:18px 16px 18px 0;vertical-align:top;"><img src="${esc(photo)}" width="72" height="72" alt="" style="display:block;width:72px;height:72px;object-fit:cover;border:0;background:${paper};"></td>` : ""}
      <td style="padding:18px 0;vertical-align:top;">
        <div style="font:600 15px ${sans};color:${ink};">${esc(line.name ?? line.product_id)}</div>
        <div style="font:400 13px ${sans};color:${muted};margin-top:3px;">${esc(line.size)} · ${esc(line.color)} · Qty ${line.quantity}</div>
      </td>
      <td align="right" style="padding:18px 0;vertical-align:top;font:500 15px ${sans};color:${ink};">${money(line.unit_price_cents * line.quantity, order.currency)}</td>
    </tr></table>`;
  }).join("");
  const totals = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${rule};padding-top:8px;">
      ${row("Subtotal", money(subtotal, order.currency))}
      ${order.discount_cents > 0 ? row(`Discount${order.coupon_code ? ` (${esc(order.coupon_code)})` : ""}`, `−${money(order.discount_cents, order.currency)}`) : ""}
      ${row("Shipping", "Free")}
      ${row("Total", money(order.amount, order.currency), true)}
    </table>`;
  const address = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:26px;"><tr>
      <td style="vertical-align:top;padding-right:12px;">
        <div style="font:600 11px ${sans};letter-spacing:.16em;text-transform:uppercase;color:${muted};">Shipping to</div>
        <div style="font:400 14px/1.6 ${sans};color:${ink};margin-top:6px;">${esc(s.name)}<br>${esc(s.address)}<br>${esc(place)}<br>${esc(s.country)}</div>
      </td>
      <td style="vertical-align:top;">
        <div style="font:600 11px ${sans};letter-spacing:.16em;text-transform:uppercase;color:${muted};">Order</div>
        <div style="font:400 14px/1.6 ${sans};color:${ink};margin-top:6px;">${esc(order.reference)}<br>${esc(new Date(order.placed_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }))}</div>
      </td>
    </tr></table>`;

  const html = frame(c, site, `
      <h1 style="margin:0;font:400 36px/1.15 ${serif};letter-spacing:-.01em;color:${ink};">${esc(c.title)}</h1>
      <p style="margin:14px 0 0;font:400 15px/1.65 ${sans};color:${muted};">${esc(c.lead)}</p>
      ${estimate}${tracking}${button}${item}${totals}${address}
      <p style="margin:30px 0 0;padding-top:20px;border-top:1px solid ${rule};font:400 13px/1.6 ${sans};color:${muted};">${esc(c.help)}</p>
`);

  const lines = [
    c.title, "", c.lead, "",
    ...(c.estimate ? [`Estimated delivery: ${c.estimate}`] : []),
    ...(c.tracking ? [`Tracking${c.tracking.carrier ? ` (${c.tracking.carrier})` : ""}: ${c.tracking.number}`] : []),
    ...(c.button ? [`${c.button[0]}: ${c.button[1]}`] : []),
    "", `Order ${order.reference}`,
    ...order.items.map((line) => `${line.name ?? line.product_id} · ${line.size} · ${line.color} · Qty ${line.quantity} · ${money(line.unit_price_cents * line.quantity, order.currency)}`),
    ...(order.discount_cents > 0 ? [`Discount: -${money(order.discount_cents, order.currency)}`] : []),
    "Shipping: Free", `Total: ${money(order.amount, order.currency)}`,
    "", "Shipping to:", s.name, s.address, place, s.country, "", c.help,
  ];
  return { subject: c.subject, html, text: lines.join("\n") };
}

async function resend(env, to, mail, key) {
  let response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: JSON.stringify({
        from: env.ORDER_EMAIL_FROM || "Econest Living <orders@ai.econestliving.in>",
        to: [to],
        reply_to: supportEmail(env),
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return "Could not reach Resend.";
  }
  if (response.ok) return "";
  const data = await response.json().catch(() => ({}));
  return `Resend ${response.status}: ${data.message || data.name || "request failed"}`.slice(0, 300);
}

/** Sends one queued email. Only the call that wins the lease sends, so concurrent triggers can't double-send. */
async function deliver(db, env, reference, kind) {
  const now = Date.now();
  const claim = await db.run(
    "UPDATE order_emails SET next_at=? WHERE reference=? AND kind=? AND sent_at IS NULL AND next_at<=?",
    now + lease, reference, kind, now,
  );
  if (!claim.changes) return;
  const order = await loadOrder(db, reference);
  const to = order?.shipping?.email;
  const mail = order && to ? render(kind, order, env) : null;
  if (!mail) {
    await db.run("UPDATE order_emails SET sent_at=?, error='skipped' WHERE reference=? AND kind=?", now, reference, kind);
    return;
  }
  const error = await resend(env, to, mail, `${reference}-${kind}`);
  if (!error) {
    await db.run("UPDATE order_emails SET sent_at=?, error='' WHERE reference=? AND kind=?", Date.now(), reference, kind);
    return;
  }
  console.error("Order email failed", kind, error);
  const row = await db.get("SELECT attempts FROM order_emails WHERE reference=? AND kind=?", reference, kind);
  const attempts = (row?.attempts ?? 0) + 1;
  await db.run(
    "UPDATE order_emails SET attempts=?, error=?, next_at=? WHERE reference=? AND kind=?",
    attempts, error, Date.now() + Math.min(5 * minute * 2 ** attempts, 6 * 60 * minute), reference, kind,
  );
}

export const emailEnabled = (env) => !!env?.RESEND_API_KEY;

/** Queues an email for a paid order and tries to send it immediately. Never throws. */
export async function queueEmail(db, env, reference, kind) {
  try {
    if (!emailEnabled(env)) return;
    const order = await db.get("SELECT paid_at FROM checkout_orders WHERE reference=?", reference);
    if (!order?.paid_at) return;
    const queued = await db.run(
      "INSERT OR IGNORE INTO order_emails(reference,kind,created_at,next_at) VALUES(?,?,?,0)",
      reference, kind, Date.now(),
    );
    if (queued.changes) await deliver(db, env, reference, kind);
  } catch (error) {
    console.error("Order email queue error", kind, error?.message);
  }
}

/** Cron: retry emails that Resend rejected or that never got sent. */
export async function processEmails(db, env) {
  if (!emailEnabled(env)) return;
  const now = Date.now();
  const due = await db.all(
    `SELECT reference,kind FROM order_emails WHERE sent_at IS NULL AND attempts<? AND created_at>? AND next_at<=?
     ORDER BY next_at LIMIT 10`,
    maxAttempts, now - giveUpAfter, now,
  );
  for (const { reference, kind } of due) {
    try {
      await deliver(db, env, reference, kind);
    } catch (error) {
      console.error("Order email error", reference, kind, error?.message);
    }
  }
  await processAccountEmails(db, env);
}

/** For previews and tests: the exact email a customer would get. */
export const renderOrderEmail = render;

// ---------- account emails (welcome offer) ----------

function renderWelcome(user, coupon, env) {
  const site = siteUrl(env);
  const first = String(user.name || "there").trim().split(/\s+/)[0];
  const percent = coupon.kind === "percent" ? `${coupon.value}%` : money(coupon.value);
  const c = {
    subject: `Welcome to Econest Living, ${first}: ${percent} off your first order`,
    preheader: `Your one-time ${percent} welcome code is inside.`,
    help: `Questions? Just reply to this email or write to ${supportEmail(env)}.`,
  };
  const shop = `${site}/collections`;
  const inner = `      <h1 style="margin:0;font:400 36px/1.15 ${serif};letter-spacing:-.01em;color:${ink};">Welcome, ${esc(first)}.</h1>
      <p style="margin:14px 0 0;font:400 15px/1.65 ${sans};color:${muted};">Thank you for creating an account. As a welcome gift, here is ${esc(percent)} off your order, on us.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:26px 0 0;background:${paper};border:1px dashed ${brown};"><tr><td align="center" style="padding:24px 20px;">
        <div style="font:600 11px ${sans};letter-spacing:.16em;text-transform:uppercase;color:${muted};">Your welcome code</div>
        <div style="font:600 26px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.08em;color:${ink};margin:8px 0 4px;">${esc(coupon.code)}</div>
        <div style="font:400 13px ${sans};color:${muted};">${esc(percent)} off · one-time use · no minimum</div>
      </td></tr></table>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 4px;"><tr><td style="background:${brown};">
        <a href="${esc(shop)}" style="display:inline-block;padding:14px 28px;font:600 14px ${sans};color:#ffffff;text-decoration:none;letter-spacing:.02em;">Shop the collection</a>
      </td></tr></table>
      <p style="margin:22px 0 0;font:400 13px/1.7 ${sans};color:${muted};">Sign in to your account, then enter the code at checkout. It’s personal to your account and works once. You can always find it under <strong>Coupons</strong> in your account.</p>
      <p style="margin:30px 0 0;padding-top:20px;border-top:1px solid ${rule};font:400 13px/1.6 ${sans};color:${muted};">${esc(c.help)}</p>`;
  const text = [
    `Welcome, ${first}.`, "", `Thank you for creating an account. Here is ${percent} off your order, on us.`, "",
    `Your welcome code: ${coupon.code}`, `${percent} off · one-time use · no minimum`, "",
    `Shop: ${shop}`, "", "Sign in to your account, then enter the code at checkout. It's personal to your account and works once.",
    "", c.help,
  ].join("\n");
  return { subject: c.subject, html: frame(c, site, inner), text };
}

async function deliverAccount(db, env, userId, kind) {
  const now = Date.now();
  const claim = await db.run(
    "UPDATE account_emails SET send_at=? WHERE user_id=? AND kind=? AND sent_at IS NULL AND send_at<=?",
    now + lease, userId, kind, now,
  );
  if (!claim.changes) return;
  const user = await db.get("SELECT name,email FROM users WHERE id=?", userId);
  const coupon = await db.get("SELECT code,kind,value FROM coupons WHERE user_id=? ORDER BY created_at LIMIT 1", userId);
  if (!user || !coupon || kind !== "welcome") {
    await db.run("UPDATE account_emails SET sent_at=?, error='skipped' WHERE user_id=? AND kind=?", now, userId, kind);
    return;
  }
  const error = await resend(env, user.email, renderWelcome(user, coupon, env), `user-${userId}-${kind}`);
  if (!error) {
    await db.run("UPDATE account_emails SET sent_at=?, error='' WHERE user_id=? AND kind=?", Date.now(), userId, kind);
    return;
  }
  console.error("Account email failed", kind, error);
  const row = await db.get("SELECT attempts FROM account_emails WHERE user_id=? AND kind=?", userId, kind);
  const attempts = (row?.attempts ?? 0) + 1;
  await db.run(
    "UPDATE account_emails SET attempts=?, error=?, send_at=? WHERE user_id=? AND kind=?",
    attempts, error, Date.now() + Math.min(5 * minute * 2 ** attempts, 6 * 60 * minute), userId, kind,
  );
}

/** Schedules the welcome email a couple of minutes after sign-up. The cron sends it once it is due. */
export async function queueWelcomeEmail(db, env, userId, delay = 2 * minute) {
  if (!emailEnabled(env)) return;
  const now = Date.now();
  await db.run(
    "INSERT OR IGNORE INTO account_emails(user_id,kind,created_at,send_at) VALUES(?,'welcome',?,?)",
    userId, now, now + delay,
  );
}

async function processAccountEmails(db, env) {
  const now = Date.now();
  const due = await db.all(
    `SELECT user_id,kind FROM account_emails WHERE sent_at IS NULL AND attempts<? AND created_at>? AND send_at<=?
     ORDER BY send_at LIMIT 10`,
    maxAttempts, now - giveUpAfter, now,
  );
  for (const { user_id: userId, kind } of due) {
    try {
      await deliverAccount(db, env, userId, kind);
    } catch (error) {
      console.error("Account email error", userId, kind, error?.message);
    }
  }
}

export const renderWelcomeEmail = renderWelcome;
