import { randomBytes, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { handleLiveCheckout, liveOptions } from "./live-checkout.mjs";
import { handlePayment, isPaymentRoute } from "./payment-api.mjs";
import { field, reject, readJson as read } from "./http.mjs";
import { handleAdmin, handleCatalog, serveMedia } from "./admin-api.mjs";
import { optionalPhone, postcodes } from "./shipping.mjs";
import { personalCoupons, publicCoupons, quoteCart, readCartItems } from "./coupons.mjs";
import { issueWelcomeOffer } from "./welcome.mjs";
import { postalLookup } from "./postal.mjs";
import { handleOrderStatus } from "./orders.mjs";
import { refreshFromAmazon } from "./mcf.mjs";
import { shippingCountries } from "../src/data/checkout.mjs";
const derive = promisify(scrypt);
const digest = (token) => createHash("sha256").update(token).digest("hex");
const week = 604800;
const sha = (value) => createHash("sha256").update(value).digest();

// The store owner's login comes from server config (ADMIN_EMAIL / ADMIN_PASSWORD), not from sign-up.
function adminLogin(env) {
  const email = typeof env?.ADMIN_EMAIL === "string" ? env.ADMIN_EMAIL.trim().toLowerCase() : "";
  const password = typeof env?.ADMIN_PASSWORD === "string" ? env.ADMIN_PASSWORD : "";
  return email && password.length >= 10 ? { email, password } : null;
}
export async function handleAccount(req, db, { secure, throttle, payment, media }) {
  const url = new URL(req.url);
  const route = url.pathname;
  const headers = new Headers({ "Cache-Control": "no-store" });
  const json = (data, status = 200) => Response.json(data, { status, headers });
  try {
    const write = req.method === "POST";
    const origin = req.headers.get("origin");
    const token = (req.headers.get("cookie") || "").match(
      /(?:^|;\s*)econest_session=([a-f0-9]{64})(?:;|$)/,
    )?.[1];
    const tokenHash = token ? digest(token) : "";
    const sessionUser = () => token
      ? db.get(
          "SELECT u.id,u.name,u.email,u.phone,u.is_admin FROM users u JOIN sessions s ON s.user_id=u.id WHERE s.token=? AND s.expires>?",
          tokenHash,
          Date.now(),
        )
      : null;
    if (route === "/api/checkout-options" && req.method === "GET")
      return json(liveOptions(payment));
    if (route === "/api/postal-lookup" && req.method === "GET") {
      if (!(await throttle("postal"))) reject(429, "Too many lookups. Please try again shortly.");
      headers.set("Cache-Control", "public, max-age=604800");
      return json(await postalLookup(url.searchParams.get("country"), url.searchParams.get("code")));
    }
    if (route === "/api/catalog" && req.method === "GET")
      return json(await handleCatalog(db));
    if (route.startsWith("/api/media/") && req.method === "GET")
      return serveMedia(route.slice("/api/media/".length), media);
    if (route.startsWith("/api/admin/")) {
      const admin = await sessionUser();
      if (!admin) reject(401, "Please sign in to continue.");
      if (!admin.is_admin) reject(403, "This account does not have admin access.");
      if (write) {
        const type = req.headers.get("content-type")?.split(";")[0];
        if (
          (route !== "/api/admin/upload" && type !== "application/json") ||
          (origin && new URL(origin).origin !== url.origin)
        )
          reject(403, "Request could not be accepted.");
      }
      return await handleAdmin(route, req, { db, media, json, env: payment });
    }
    if (route === "/api/order-status") {
      if (!write) {
        headers.set("Allow", "POST");
        return json({ error: "Use POST for this endpoint." }, 405);
      }
      if (
        req.headers.get("content-type")?.split(";")[0] !== "application/json" ||
        (origin && new URL(origin).origin !== url.origin)
      )
        reject(403, "Request could not be accepted.");
      return json(
        await handleOrderStatus(await read(req), {
          db, env: payment, user: await sessionUser(), throttle,
          refresh: (reference) => refreshFromAmazon(db, payment, reference),
        }),
      );
    }
    if (isPaymentRoute(route)) {
      if (!write) {
        headers.set("Allow", "POST");
        return json({ error: "Use POST for this endpoint." }, 405);
      }
      if (
        req.headers.get("content-type")?.split(";")[0] !== "application/json" ||
        (origin && new URL(origin).host !== url.host)
      )
        reject(403, "Request could not be accepted.");
      const data = await read(req);
      if (payment?.RAZORPAY_KEY_ID?.startsWith("rzp_live_")) {
        return await handleLiveCheckout(route, data, req.headers, headers, {
          db,
          env: payment,
          throttle,
          user: route === "/api/create-order" ? await sessionUser() : null,
        });
      }
      return await handlePayment(route, data, req.headers, headers, {
        env: payment,
        throttle,
      });
    }
    if (
      write &&
      (req.headers.get("content-type")?.split(";")[0] !== "application/json" ||
        (origin && new URL(origin).origin !== url.origin))
    )
      reject(403, "Request could not be accepted.");
    let user = await sessionUser();
    const cookie = (value, age) =>
      headers.set(
        "Set-Cookie",
        "econest_session=" +
          value +
          "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" +
          age +
          (secure ? "; Secure" : ""),
      );
    if (write) {
      const data = await read(req);
      if (route === "/api/register" || route === "/api/login") {
        if (!(await throttle()))
          reject(429, "Too many attempts. Please try again later.");
        const email = field(data, "email", 254).toLowerCase();
        if (!/^\S+@\S+\.\S+$/.test(email))
          reject(400, "Enter a valid email address.");
        const password = data.password;
        if (typeof password !== "string" || password.length > 256 || !password)
          reject(400, "Enter a valid password.");
        const admin = adminLogin(payment);
        if (route === "/api/register") {
          const name = field(data, "name", 100);
          const phone = optionalPhone(data.phone);
          if (admin && email === admin.email)
            reject(409, "An account already uses that email. Please sign in.");
          if (password.length < 10)
            reject(400, "Use at least 10 characters for your password.");
          const salt = randomBytes(16).toString("hex");
          const hash = (await derive(password, salt, 64)).toString("hex");
          const result = await db.run(
            "INSERT INTO users(name,email,salt,hash,phone) VALUES(?,?,?,?,?) ON CONFLICT(email) DO NOTHING",
            name,
            email,
            salt,
            hash,
            phone,
          );
          if (!result.changes)
            reject(409, "An account already uses that email. Please sign in.");
          await issueWelcomeOffer(db, payment, email);
        } else if (admin && email === admin.email) {
          if (!timingSafeEqual(sha(password), sha(admin.password)))
            reject(401, "Check your email and password.");
          const salt = randomBytes(16).toString("hex");
          const hash = (await derive(admin.password, salt, 64)).toString("hex");
          await db.run(
            `INSERT INTO users(name,email,salt,hash,is_admin) VALUES('Admin',?,?,?,1)
             ON CONFLICT(email) DO UPDATE SET salt=excluded.salt,hash=excluded.hash,is_admin=1`,
            email, salt, hash,
          );
        } else {
          const record = await db.get(
            "SELECT salt,hash FROM users WHERE email=?",
            email,
          );
          const hash = await derive(
            password,
            record?.salt || "econest-missing-account",
            64,
          );
          if (
            !record ||
            !timingSafeEqual(hash, Buffer.from(record.hash, "hex"))
          )
            reject(401, "Check your email and password.");
        }
        user = await db.get(
          "SELECT id,name,email,phone,is_admin FROM users WHERE email=?",
          email,
        );
        const fresh = randomBytes(32).toString("hex");
        await db.run(
          "DELETE FROM sessions WHERE expires<=? OR token=?",
          Date.now(),
          tokenHash,
        );
        await db.run(
          "INSERT INTO sessions VALUES(?,?,?)",
          digest(fresh),
          user.id,
          Date.now() + week * 1000,
        );
        cookie(fresh, week);
      } else if (route === "/api/logout") {
        await db.run("DELETE FROM sessions WHERE token=?", tokenHash);
        cookie("", 0);
        user = undefined;
      } else if (route === "/api/coupon-check") {
        if (!(await throttle("coupon"))) reject(429, "Too many attempts. Please try again shortly.");
        const items = readCartItems(data);
        if (!items) reject(400, "This product option is unavailable for purchase.");
        const priced = await quoteCart(db, {
          items, code: data.code,
          email: typeof data.email === "string" ? data.email.trim() : "", userId: user?.id,
        });
        if (!priced) reject(400, "This product option is unavailable for purchase.");
        return json({
          code: priced.coupon?.code ?? null,
          subtotal: priced.subtotal,
          discount: priced.discount,
          total: priced.total,
        });
      } else {
        if (!user) reject(401, "Please sign in to continue.");
        if (route === "/api/profile") {
          await db.run(
            "UPDATE users SET name=?,phone=? WHERE id=?",
            field(data, "name", 100), optionalPhone(data.phone), user.id,
          );
          user = await db.get("SELECT id,name,email,phone,is_admin FROM users WHERE id=?", user.id);
        } else if (route === "/api/address") {
          const label = field(data, "label", 80);
          const country = field(data, "country", 2).toUpperCase();
          const postal = field(data, "postal_code", 16).toUpperCase();
          if (!shippingCountries.some(({ code }) => code === country) || !postcodes[country].test(postal))
            reject(400, "Check the postal code for the selected country.");
          const parts = {
            recipient: field(data, "recipient", 100),
            phone: optionalPhone(data.phone),
            line1: field(data, "line1", 200),
            city: field(data, "city", 100),
            region: field(data, "region", 100),
          };
          const address = [
            parts.recipient, parts.line1, `${parts.city}, ${parts.region} ${postal}`,
            shippingCountries.find(({ code }) => code === country).name,
          ].join("\n");
          const makeDefault = data.is_default ? 1 : 0;
          const values = [
            label, address, parts.recipient, parts.phone, parts.line1, parts.city, parts.region, postal, country,
          ];
          let id = data.id;
          if (id != null) {
            if (
              !(
                await db.run(
                  `UPDATE addresses SET label=?,address=?,recipient=?,phone=?,line1=?,city=?,region=?,postal_code=?,country=?
                   WHERE id=? AND user_id=?`,
                  ...values, id, user.id,
                )
              ).changes
            )
              reject(404, "Address unavailable.");
          } else {
            const first = !(await db.get("SELECT 1 AS n FROM addresses WHERE user_id=? LIMIT 1", user.id));
            const made = await db.run(
              `INSERT INTO addresses(label,address,recipient,phone,line1,city,region,postal_code,country,user_id,is_default)
               VALUES(?,?,?,?,?,?,?,?,?,?,?)`,
              ...values, user.id, first ? 1 : makeDefault,
            );
            id = made.lastInsertRowid ?? made.last_row_id;
          }
          if (makeDefault && id != null) {
            await db.run("UPDATE addresses SET is_default=CASE WHEN id=? THEN 1 ELSE 0 END WHERE user_id=?", id, user.id);
          }
        } else if (route === "/api/remove-address") {
          await db.run(
            "DELETE FROM addresses WHERE id=? AND user_id=?",
            data.id,
            user.id,
          );
        } else reject(404, "Page unavailable.");
      }
    } else if (req.method !== "GET" || route !== "/api/account")
      reject(404, "Page unavailable.");
    return json({
      user: user ? { name: user.name, email: user.email, phone: user.phone ?? "", admin: !!user.is_admin } : null,
      addresses: user
        ? await db.all(
            "SELECT id,label,address,recipient,phone,line1,city,region,postal_code,country,is_default FROM addresses WHERE user_id=? ORDER BY is_default DESC,id",
            user.id,
          )
        : [],
      coupons: user ? [...(await personalCoupons(db, user.id)), ...(await publicCoupons(db))] : [],
      orders: user
        ? await db.all(
            `SELECT reference,status,placed_at,NULL AS product,NULL AS size,NULL AS color,NULL AS amount,
               0 AS discount,NULL AS coupon,NULL AS tracking FROM orders WHERE user_id=?
             UNION ALL
             SELECT o.reference,
               CASE WHEN o.paid_at IS NOT NULL THEN
                   CASE o.fulfillment WHEN 'new' THEN 'Paid' WHEN 'processing' THEN 'Processing'
                     WHEN 'shipped' THEN 'Shipped' WHEN 'delivered' THEN 'Delivered'
                     WHEN 'cancelled' THEN 'Cancelled' ELSE 'Refunded' END
                 WHEN o.placed_at <= ? THEN 'Payment unconfirmed'
                 ELSE 'Awaiting payment' END,
               strftime('%Y-%m-%dT%H:%M:%fZ', o.placed_at / 1000.0, 'unixepoch'),
               COALESCE(o.listing_name,(SELECT name FROM products p WHERE p.id=o.product_id))
                 || CASE
                      WHEN (SELECT COUNT(*) FROM order_items i WHERE i.reference=o.reference) > 1
                        THEN ' + ' || ((SELECT COUNT(*) FROM order_items i WHERE i.reference=o.reference) - 1) || ' more'
                      WHEN (SELECT COALESCE(SUM(quantity),1) FROM order_items i WHERE i.reference=o.reference) > 1
                        THEN ' × ' || (SELECT SUM(quantity) FROM order_items i WHERE i.reference=o.reference)
                      ELSE '' END,
               CASE WHEN (SELECT COUNT(*) FROM order_items i WHERE i.reference=o.reference) > 1 THEN NULL ELSE o.size END,
               CASE WHEN (SELECT COUNT(*) FROM order_items i WHERE i.reference=o.reference) > 1 THEN NULL ELSE o.color END, o.amount,
               o.discount_cents, o.coupon_code, o.tracking
             FROM checkout_orders o WHERE o.user_id=? ORDER BY placed_at DESC`,
            user.id,
            Date.now() - 7 * 86_400_000,
            user.id,
          )
        : [],
    });
  } catch (error) {
    if (!error.status) console.error("Account API failure", error.name);
    return json(
      {
        error: error.status
          ? error.message
          : "Your account is temporarily unavailable. Please try again.",
      },
      error.status || 500,
    );
  }
}
