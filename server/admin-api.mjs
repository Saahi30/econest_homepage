// Public catalog, media delivery and the admin portal API.
// Admin routes are only reached after account-api has confirmed an admin session.
import { randomBytes } from "node:crypto";
import { reject, readBytes, readJson } from "./http.mjs";
import { codePattern, normalizeCode } from "./coupons.mjs";
import { cancelMcf, mcfInfo, sendToMcf } from "./mcf.mjs";
import { orderMilestone } from "./orders.mjs";
import { amazonCatalogConfigured, amazonStorefront, syncAmazonCatalog } from "./amazon-catalog.mjs";

const day = 86_400_000;
const maxImage = 5 * 1024 * 1024;
export const fulfillmentStates = ["new", "processing", "shipped", "delivered", "cancelled", "refunded"];
const inactiveStates = ["cancelled", "refunded"];
const imageTypes = {
  "image/jpeg": { ext: "jpg", magic: [[0xff, 0xd8, 0xff]] },
  "image/png": { ext: "png", magic: [[0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]] },
  "image/webp": { ext: "webp", magic: [[0x52, 0x49, 0x46, 0x46]] },
};
const mediaPattern = /^[a-f0-9]{32}\.(?:jpg|png|webp)$/;
const imageUrlPattern = /^(?:\/images\/[\w./-]+|\/api\/media\/[a-f0-9]{32}\.(?:jpg|png|webp)|https:\/\/[^\s"'<>]+)$/;

// ---------- validation ----------

function text(data, key, max, { optional = false } = {}) {
  const raw = data[key];
  if (raw == null || raw === "") {
    if (optional) return "";
    reject(400, `Please fill in ${key.replace(/_/g, " ")}.`);
  }
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value && !optional) reject(400, `Please fill in ${key.replace(/_/g, " ")}.`);
  if (value.length > max) reject(400, `${key.replace(/_/g, " ")} is too long (max ${max} characters).`);
  return value;
}

function lines(data, key, maxItems) {
  const list = data[key];
  if (!Array.isArray(list) || list.length > maxItems)
    reject(400, `${key} must be a list of at most ${maxItems} entries.`);
  return list
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean)
    .map((item) => {
      if (item.length > 240) reject(400, `Each ${key} entry must be under 240 characters.`);
      return item;
    });
}

function integer(value, min, max, label) {
  if (!Number.isSafeInteger(value) || value < min || value > max)
    reject(400, `${label} must be a whole number between ${min} and ${max}.`);
  return value;
}

function flag(value) {
  return value === false || value === 0 ? 0 : 1;
}

function imageUrl(value, { optional = false } = {}) {
  if (!value && optional) return "";
  if (typeof value !== "string" || !imageUrlPattern.test(value) || value.length > 500)
    reject(400, "Use an uploaded image or an https:// image address.");
  return value;
}

function stockValue(value) {
  if (value === null || value === undefined || value === "") return null;
  return integer(value, 0, 1_000_000, "Stock");
}

const asJson = (value) => {
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
};

// ---------- public catalog ----------

export async function handleCatalog(db) {
  const [products, variants, images, colors, amazon] = await Promise.all([
    db.all("SELECT id,name,tagline,description,highlights,features FROM products WHERE active=1 ORDER BY sort_order,name"),
    db.all(
      `SELECT sku,product_id,size,color,details,price_cents,stock FROM variants
       WHERE active=1 ORDER BY sort_order,rowid`,
    ),
    db.all("SELECT product_id,url,alt,color FROM product_images ORDER BY sort_order,id"),
    db.all("SELECT name,hex,description,preview FROM colors ORDER BY sort_order,name"),
    amazonStorefront(db),
  ]);
  const catalog = (amazon?.products ?? []).map((product) => ({
    ...product,
    variants: product.variants.map(({ inFba, ...variant }) => ({
      ...variant,
      inStock: amazon.fresh ? inFba > 0 : null,
    })),
  }));
  const amazonIds = new Set(catalog.map((product) => product.id));
  for (const product of products) {
    if (amazonIds.has(product.id)) continue;
    const mine = variants.filter((v) => v.product_id === product.id);
    if (!mine.length) continue;
    const pictures = images
      .filter((i) => i.product_id === product.id)
      .map(({ url, alt, color }) => ({ url, alt, color }));
    catalog.push({
      id: product.id,
      name: product.name,
      tagline: product.tagline,
      description: product.description,
      highlights: asJson(product.highlights),
      features: asJson(product.features),
      sizes: [...new Set(mine.map((v) => v.size))],
      colors: [...new Set(mine.map((v) => v.color))],
      image: pictures[0]?.url ?? "",
      images: pictures,
      variants: mine.map((v) => ({
        sku: v.sku,
        size: v.size,
        color: v.color,
        details: v.details,
        priceCents: v.price_cents,
        inStock: v.stock === null || v.stock > 0,
      })),
    });
  }
  const used = new Set(catalog.flatMap((p) => p.colors));
  return {
    products: catalog,
    colorWays: colors.filter((c) => used.has(c.name)),
  };
}

// ---------- media ----------

export async function serveMedia(key, media) {
  if (!media || !mediaPattern.test(key)) return new Response("Not found", { status: 404 });
  const found = await media.get(key);
  if (!found) return new Response("Not found", { status: 404 });
  return new Response(found.body, {
    headers: {
      "Content-Type": found.type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'",
    },
  });
}

async function releaseMedia(db, media, url) {
  const match = /^\/api\/media\/([a-f0-9]{32}\.(?:jpg|png|webp))$/.exec(url || "");
  if (!match || !media) return;
  const inUse =
    (await db.get("SELECT 1 AS n FROM product_images WHERE url=? LIMIT 1", url)) ||
    (await db.get("SELECT 1 AS n FROM colors WHERE preview=? LIMIT 1", url));
  if (!inUse) await media.delete(match[1]);
}

async function upload(req, media) {
  if (!media) reject(503, "Image storage is not set up. Paste an https:// image address instead.");
  const type = (req.headers.get("content-type") || "").split(";")[0].trim();
  const kind = imageTypes[type];
  if (!kind) reject(415, "Upload a JPEG, PNG or WebP image.");
  const bytes = await readBytes(req, maxImage, "Images can be up to 5 MB.");
  if (!bytes.length || !kind.magic.some((sig) => sig.every((b, i) => bytes[i] === b)))
    reject(415, "That file is not a valid image.");
  if (type === "image/webp" && new TextDecoder().decode(bytes.slice(8, 12)) !== "WEBP")
    reject(415, "That file is not a valid image.");
  const key = `${randomBytes(16).toString("hex")}.${kind.ext}`;
  await media.put(key, bytes, type);
  return { url: `/api/media/${key}` };
}

// ---------- admin portal ----------

export async function handleAdmin(route, req, { db, media, json, env }) {
  const name = route.slice("/api/admin/".length);
  const get = req.method === "GET";
  if (!get && req.method !== "POST") reject(405, "Method not allowed.");
  const body = async () => (get ? {} : await readJson(req, 65536));
  const url = new URL(req.url);

  if (get && name === "summary") return json(await summary(db));
  if (get && name === "products") return json(await listProducts(db));
  if (get && name === "amazon-catalog") {
    const snapshot = await amazonStorefront(db, { adjustForOrders: false });
    return json({
      configured: amazonCatalogConfigured(env),
      syncedAt: snapshot?.syncedAt ?? null,
      fresh: snapshot?.fresh ?? false,
      products: (snapshot?.products ?? []).map(({ id, name, parentAsin, variants }) => ({
        id, name, parentAsin,
        variants: variants.map(({ sku, asin, size, color, pack, inFba, amazonAvailable, priceCents }) => ({
          sku, asin, size, color, pack, stock: inFba, amazonAvailable, priceCents,
        })),
      })),
    });
  }
  if (get && name === "orders") return json({ ...(await listOrders(db, url.searchParams)), mcf: mcfInfo(env) });
  if (get && name === "customers") return json(await listCustomers(db));
  if (get && name === "coupons") return json(await listCoupons(db));

  if (!get && name === "upload") return json(await upload(req, media));
  if (!get && name === "amazon-catalog/sync") {
    if (!amazonCatalogConfigured(env)) reject(503, "The US Amazon catalog credentials are missing.");
    const result = await syncAmazonCatalog(db, env, { force: true });
    if (!result) reject(409, "The Amazon catalog is already syncing.");
    return json(result);
  }

  if (!get) {
    const data = await body();
    switch (name) {
      case "product":
        return json(await saveProduct(db, data));
      case "product/delete":
        return json(await deleteProduct(db, media, data));
      case "variant":
        return json(await saveVariant(db, data));
      case "variant/delete":
        return json(await deleteVariant(db, data));
      case "image":
        return json(await addImage(db, data));
      case "image/update":
        return json(await updateImage(db, data));
      case "image/delete":
        return json(await deleteImage(db, media, data));
      case "color":
        return json(await saveColor(db, media, data));
      case "color/delete":
        return json(await deleteColor(db, media, data));
      case "order":
        return json(await updateOrder(db, env, data));
      case "order/mcf":
        return json({ ok: true, ...(await sendToMcf(db, env, text(data, "reference", 40))) });
      case "coupon":
        return json(await saveCoupon(db, data));
      case "coupon/delete":
        return json(await deleteCoupon(db, data));
    }
  }
  reject(404, "Page unavailable.");
}

async function summary(db) {
  const now = Date.now();
  const live = "paid_at IS NOT NULL AND fulfillment NOT IN ('cancelled','refunded')";
  const liveOrders = "o.paid_at IS NOT NULL AND o.fulfillment NOT IN ('cancelled','refunded')";
  const [all, month, toShip, awaiting, customers, lowStock, daily, top, recent, catalog] = await Promise.all([
    db.get(`SELECT COUNT(*) AS orders, COALESCE(SUM(amount),0) AS revenue FROM checkout_orders WHERE ${live}`),
    db.get(
      `SELECT COUNT(*) AS orders, COALESCE(SUM(amount),0) AS revenue FROM checkout_orders WHERE ${live} AND paid_at>=?`,
      now - 30 * day,
    ),
    db.get("SELECT COUNT(*) AS n FROM checkout_orders WHERE paid_at IS NOT NULL AND fulfillment IN ('new','processing')"),
    db.get("SELECT COUNT(*) AS n FROM checkout_orders WHERE paid_at IS NULL AND placed_at>?", now - 7 * day),
    db.get("SELECT COUNT(*) AS n FROM users WHERE is_admin=0"),
    db.all(
      `SELECT v.sku,v.product_id,v.size,v.color,v.stock,p.name AS product FROM variants v JOIN products p ON p.id=v.product_id
       WHERE v.active=1 AND v.stock IS NOT NULL AND v.stock<=5 ORDER BY v.stock,v.sku LIMIT 10`,
    ),
    db.all(
      `SELECT strftime('%Y-%m-%d', paid_at/1000, 'unixepoch') AS day, COUNT(*) AS orders, SUM(amount) AS revenue
       FROM checkout_orders WHERE ${live} AND paid_at>=? GROUP BY day`,
      now - 14 * day,
    ),
    db.all(
      `SELECT i.product_id,i.size,i.color,SUM(i.quantity) AS units,SUM(i.unit_price_cents*i.quantity) AS revenue,
         COALESCE(MAX(i.listing_name),(SELECT name FROM products WHERE id=i.product_id)) AS product
       FROM order_items i JOIN checkout_orders o ON o.reference=i.reference WHERE ${liveOrders}
       GROUP BY i.product_id,i.size,i.color ORDER BY units DESC, revenue DESC LIMIT 5`,
    ),
    db.all(
      `SELECT reference,product_id,size,color,amount,placed_at,paid_at,fulfillment,shipping_address
       FROM checkout_orders ORDER BY placed_at DESC LIMIT 6`,
    ),
    db.get(
      `SELECT (SELECT COUNT(*) FROM products) AS products,
              (SELECT COUNT(*) FROM products WHERE active=1) AS activeProducts,
              (SELECT COUNT(*) FROM variants) AS skus,
              (SELECT COUNT(*) FROM variants WHERE active=1) AS activeSkus`,
    ),
  ]);
  const byDay = new Map(daily.map((d) => [d.day, d]));
  const series = [];
  for (let i = 13; i >= 0; i--) {
    const key = new Date(now - i * day).toISOString().slice(0, 10);
    series.push({ day: key, orders: byDay.get(key)?.orders ?? 0, revenue: byDay.get(key)?.revenue ?? 0 });
  }
  return {
    currency: "USD",
    allTime: all,
    last30: month,
    toShip: toShip.n,
    awaitingPayment: awaiting.n,
    customers: customers.n,
    lowStock,
    series,
    top,
    recent: recent.map(orderRow),
    catalog,
  };
}

function orderRow(row) {
  let shipping = {};
  try {
    shipping = JSON.parse(row.shipping_address || "{}");
  } catch {}
  const { shipping_address, ...rest } = row;
  void shipping_address;
  return {
    ...rest,
    paid: row.paid_at != null,
    customer: { name: shipping.name ?? "", email: shipping.email ?? "" },
  };
}

async function listProducts(db) {
  const [products, variants, images, colors, sold] = await Promise.all([
    db.all("SELECT * FROM products ORDER BY sort_order,name"),
    db.all("SELECT * FROM variants ORDER BY sort_order,rowid"),
    db.all("SELECT * FROM product_images ORDER BY sort_order,id"),
    db.all("SELECT * FROM colors ORDER BY sort_order,name"),
    db.all(
      `SELECT product_id,size,color,SUM(quantity) AS n FROM order_items GROUP BY product_id,size,color`,
    ),
  ]);
  const unitsFor = (p, v) =>
    sold.filter((s) => s.product_id === p && (!v || (s.size === v.size && s.color === v.color)))
      .reduce((sum, s) => sum + s.n, 0);
  return {
    colors: colors.map((c) => ({
      ...c,
      skus: variants.filter((v) => v.color === c.name).length,
    })),
    products: products.map((p) => ({
      ...p,
      highlights: asJson(p.highlights),
      features: asJson(p.features),
      active: !!p.active,
      orders: unitsFor(p.id),
      images: images.filter((i) => i.product_id === p.id),
      variants: variants
        .filter((v) => v.product_id === p.id)
        .map((v) => ({ ...v, active: !!v.active, orders: unitsFor(p.id, v) })),
    })),
  };
}

async function saveProduct(db, data) {
  const fields = [
    text(data, "name", 160),
    text(data, "tagline", 160, { optional: true }),
    text(data, "description", 2000, { optional: true }),
    JSON.stringify(lines(data, "highlights", 8)),
    JSON.stringify(lines(data, "features", 16)),
    flag(data.active),
    integer(data.sort_order ?? 0, 0, 100_000, "Sort order"),
    Date.now(),
  ];
  if (data.create) {
    const id = text(data, "id", 60);
    if (!/^[a-z0-9][a-z0-9-]{1,59}$/.test(id))
      reject(400, "The URL slug can use lowercase letters, numbers and hyphens.");
    if (await db.get("SELECT 1 AS n FROM products WHERE id=?", id)) reject(409, "A product with that URL slug already exists.");
    await db.run(
      `INSERT INTO products(name,tagline,description,highlights,features,active,sort_order,updated_at,id)
       VALUES(?,?,?,?,?,?,?,?,?)`,
      ...fields,
      id,
    );
    return { id };
  }
  const id = text(data, "id", 60);
  const result = await db.run(
    `UPDATE products SET name=?,tagline=?,description=?,highlights=?,features=?,active=?,sort_order=?,updated_at=? WHERE id=?`,
    ...fields,
    id,
  );
  if (!result.changes) reject(404, "Product not found.");
  return { id };
}

async function deleteProduct(db, media, data) {
  const id = text(data, "id", 60);
  if (await db.get("SELECT 1 AS n FROM checkout_orders WHERE product_id=? LIMIT 1", id))
    reject(409, "This product has orders. Mark it inactive instead of deleting it.");
  const images = await db.all("SELECT url FROM product_images WHERE product_id=?", id);
  await db.run("DELETE FROM product_images WHERE product_id=?", id);
  await db.run("DELETE FROM variants WHERE product_id=?", id);
  const result = await db.run("DELETE FROM products WHERE id=?", id);
  if (!result.changes) reject(404, "Product not found.");
  for (const { url } of images) await releaseMedia(db, media, url);
  return { ok: true };
}

async function saveVariant(db, data) {
  const productId = text(data, "product_id", 60);
  if (!(await db.get("SELECT 1 AS n FROM products WHERE id=?", productId))) reject(404, "Product not found.");
  const sku = text(data, "sku", 40).toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9._-]{2,39}$/.test(sku))
    reject(400, "SKU can use letters, numbers, dots, hyphens and underscores (3–40 characters).");
  const size = text(data, "size", 40);
  const color = text(data, "color", 40);
  if (!(await db.get("SELECT 1 AS n FROM colors WHERE name=?", color)))
    reject(400, "Choose one of the colours from the Colours page.");
  const details = text(data, "details", 400, { optional: true });
  const price = integer(data.price_cents, 100, 10_000_000, "Price");
  const stock = stockValue(data.stock);
  const active = flag(data.active);
  const sort = integer(data.sort_order ?? 0, 0, 100_000, "Sort order");
  if (await db.get("SELECT 1 AS n FROM variants WHERE product_id=? AND size=? AND color=? AND sku!=?", productId, size, color, sku))
    reject(409, `${size} / ${color} already exists for this product.`);

  if (data.create) {
    if (await db.get("SELECT 1 AS n FROM variants WHERE sku=?", sku)) reject(409, "That SKU is already in use.");
    await db.run(
      `INSERT INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES(?,?,?,?,?,?,?,?,?)`,
      sku, productId, size, color, details, price, stock, active, sort,
    );
  } else {
    const current = await db.get("SELECT size,color FROM variants WHERE sku=? AND product_id=?", sku, productId);
    if (!current) reject(404, "SKU not found.");
    if (
      (current.size !== size || current.color !== color) &&
      (await db.get("SELECT 1 AS n FROM checkout_orders WHERE product_id=? AND size=? AND color=? LIMIT 1", productId, current.size, current.color))
    )
      reject(409, "This SKU has orders, so its size and colour are locked. Create a new SKU instead.");
    await db.run(
      `UPDATE variants SET size=?,color=?,details=?,price_cents=?,stock=?,active=?,sort_order=? WHERE sku=?`,
      size, color, details, price, stock, active, sort, sku,
    );
  }
  return { sku };
}

async function deleteVariant(db, data) {
  const sku = text(data, "sku", 40);
  const variant = await db.get("SELECT product_id,size,color FROM variants WHERE sku=?", sku);
  if (!variant) reject(404, "SKU not found.");
  if (await db.get("SELECT 1 AS n FROM order_items WHERE product_id=? AND size=? AND color=? LIMIT 1", variant.product_id, variant.size, variant.color))
    reject(409, "This SKU has orders. Mark it inactive instead of deleting it.");
  await db.run("DELETE FROM variants WHERE sku=?", sku);
  return { ok: true };
}

async function addImage(db, data) {
  const productId = text(data, "product_id", 60);
  if (!(await db.get("SELECT 1 AS n FROM products WHERE id=?", productId))) reject(404, "Product not found.");
  const url = imageUrl(data.url);
  const color = await imageColor(db, data.color);
  const next = await db.get("SELECT COALESCE(MAX(sort_order),0)+10 AS n FROM product_images WHERE product_id=?", productId);
  await db.run(
    "INSERT INTO product_images(product_id,url,alt,color,sort_order) VALUES(?,?,?,?,?)",
    productId, url, text(data, "alt", 200, { optional: true }), color, next.n,
  );
  return { ok: true };
}

async function imageColor(db, value) {
  if (value == null || value === "") return null;
  if (typeof value !== "string" || !(await db.get("SELECT 1 AS n FROM colors WHERE name=?", value)))
    reject(400, "Choose one of the colours from the Colours page.");
  return value;
}

async function updateImage(db, data) {
  const id = integer(data.id, 1, Number.MAX_SAFE_INTEGER, "Image");
  const image = await db.get("SELECT product_id FROM product_images WHERE id=?", id);
  if (!image) reject(404, "Image not found.");
  await db.run(
    "UPDATE product_images SET alt=?,color=? WHERE id=?",
    text(data, "alt", 200, { optional: true }), await imageColor(db, data.color), id,
  );
  if (data.main) {
    const first = await db.get("SELECT COALESCE(MIN(sort_order),0)-10 AS n FROM product_images WHERE product_id=?", image.product_id);
    await db.run("UPDATE product_images SET sort_order=? WHERE id=?", first.n, id);
  }
  return { ok: true };
}

async function deleteImage(db, media, data) {
  const id = integer(data.id, 1, Number.MAX_SAFE_INTEGER, "Image");
  const image = await db.get("SELECT url FROM product_images WHERE id=?", id);
  if (!image) reject(404, "Image not found.");
  await db.run("DELETE FROM product_images WHERE id=?", id);
  await releaseMedia(db, media, image.url);
  return { ok: true };
}

async function saveColor(db, media, data) {
  const name = text(data, "name", 40);
  const hex = text(data, "hex", 7);
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) reject(400, "Use a hex colour such as #A1AA94.");
  const description = text(data, "description", 300, { optional: true });
  const preview = imageUrl(data.preview, { optional: true });
  const sort = integer(data.sort_order ?? 0, 0, 100_000, "Sort order");
  if (data.create) {
    if (await db.get("SELECT 1 AS n FROM colors WHERE name=?", name)) reject(409, "That colour already exists.");
    await db.run(
      "INSERT INTO colors(name,hex,description,preview,sort_order) VALUES(?,?,?,?,?)",
      name, hex.toUpperCase(), description, preview, sort,
    );
  } else {
    const before = await db.get("SELECT preview FROM colors WHERE name=?", name);
    if (!before) reject(404, "Colour not found.");
    await db.run(
      "UPDATE colors SET hex=?,description=?,preview=?,sort_order=? WHERE name=?",
      hex.toUpperCase(), description, preview, sort, name,
    );
    if (before.preview !== preview) await releaseMedia(db, media, before.preview);
  }
  return { name };
}

async function deleteColor(db, media, data) {
  const name = text(data, "name", 40);
  const color = await db.get("SELECT preview FROM colors WHERE name=?", name);
  if (!color) reject(404, "Colour not found.");
  if (await db.get("SELECT 1 AS n FROM variants WHERE color=? LIMIT 1", name))
    reject(409, "SKUs still use this colour. Change or remove them first.");
  await db.run("UPDATE product_images SET color=NULL WHERE color=?", name);
  await db.run("DELETE FROM colors WHERE name=?", name);
  await releaseMedia(db, media, color.preview);
  return { ok: true };
}

async function listOrders(db, params) {
  const filter = params.get("filter") || "all";
  const query = (params.get("q") || "").trim().toLowerCase().slice(0, 100);
  const where = [];
  const args = [];
  if (filter === "unpaid") where.push("o.paid_at IS NULL AND o.fulfillment<>'cancelled'");
  else if (filter === "cancelled") {
    // Unpaid orders can be cancelled too, so this tab isn't limited to paid ones.
    where.push("o.fulfillment='cancelled'");
  } else if (fulfillmentStates.includes(filter)) {
    where.push("o.paid_at IS NOT NULL AND o.fulfillment=?");
    args.push(filter);
  } else if (filter !== "all") reject(400, "Unknown filter.");
  if (query) {
    where.push("instr(lower(o.reference || ' ' || o.shipping_address || ' ' || o.tracking), ?) > 0");
    args.push(query);
  }
  const rows = await db.all(
    `SELECT o.reference,o.razorpay_order_id,o.razorpay_payment_id,o.product_id,o.size,o.color,o.amount,o.currency,
            o.placed_at,o.paid_at,o.shipping_address,o.fulfillment,o.tracking,o.admin_note,o.user_id,o.coupon_code,o.discount_cents,
            o.mcf_status,o.mcf_mode,o.mcf_error,o.mcf_submitted_at,
            COALESCE(o.sku,(SELECT sku FROM variants v WHERE v.product_id=o.product_id AND v.size=o.size AND v.color=o.color)) AS sku,
            COALESCE(o.listing_name,(SELECT name FROM products p WHERE p.id=o.product_id)) AS product_name,
            (SELECT email FROM users u WHERE u.id=o.user_id) AS account_email
     FROM checkout_orders o ${where.length ? "WHERE " + where.join(" AND ") : ""}
     ORDER BY o.placed_at DESC LIMIT 200`,
    ...args,
  );
  const itemRows = rows.length
    ? await db.all(
        `SELECT i.reference,i.line,i.size,i.color,i.quantity,i.sku,
           COALESCE(i.listing_name,(SELECT name FROM products p WHERE p.id=i.product_id)) AS name
         FROM order_items i WHERE i.reference IN (${rows.map(() => "?").join(",")}) ORDER BY i.reference,i.line`,
        ...rows.map((row) => row.reference),
      )
    : [];
  const itemsByOrder = new Map();
  for (const item of itemRows) {
    const { reference, ...line } = item;
    itemsByOrder.set(reference, [...(itemsByOrder.get(reference) ?? []), line]);
  }
  const counts = await db.all(
    "SELECT paid_at IS NOT NULL AS paid, fulfillment, COUNT(*) AS n FROM checkout_orders GROUP BY paid, fulfillment",
  );
  const tally = { all: 0, unpaid: 0 };
  for (const state of fulfillmentStates) tally[state] = 0;
  for (const c of counts) {
    tally.all += c.n;
    if (c.fulfillment === "cancelled") tally.cancelled += c.n;
    else if (c.paid) tally[c.fulfillment] = (tally[c.fulfillment] ?? 0) + c.n;
    else tally.unpaid += c.n;
  }
  const staleBefore = Date.now() - 7 * day;
  return {
    counts: tally,
    orders: rows.map((row) => {
      let shipping = {};
      try {
        shipping = JSON.parse(row.shipping_address);
      } catch {}
      const { shipping_address, ...rest } = row;
      void shipping_address;
      return {
        ...rest,
        items: itemsByOrder.get(row.reference) ?? [{
          line: 1, name: row.product_name ?? row.product_id, size: row.size, color: row.color, quantity: 1, sku: row.sku,
        }],
        paid: row.paid_at != null,
        paymentState: row.paid_at != null ? "Paid" : row.placed_at <= staleBefore ? "Payment unconfirmed" : "Awaiting payment",
        shipping,
      };
    }),
  };
}

async function updateOrder(db, env, data) {
  const reference = text(data, "reference", 40);
  const fulfillment = typeof data.fulfillment === "string" ? data.fulfillment : "";
  if (!fulfillmentStates.includes(fulfillment)) reject(400, "Unknown order status.");
  const order = await db.get("SELECT paid_at,fulfillment FROM checkout_orders WHERE reference=?", reference);
  if (!order) reject(404, "Order not found.");
  if (order.paid_at == null && fulfillment !== "new" && fulfillment !== "cancelled")
    reject(409, "Only paid orders can be fulfilled. Wait for payment confirmation.");
  await db.run(
    "UPDATE checkout_orders SET fulfillment=?,tracking=?,admin_note=? WHERE reference=?",
    fulfillment, text(data, "tracking", 120, { optional: true }), text(data, "admin_note", 1000, { optional: true }), reference,
  );
  // Customers see this on their order page and get an email for shipped, delivered, cancelled and refunded.
  // Tracking is saved above first, so the shipped email includes it. Each email is only ever sent once per order.
  if (fulfillment !== order.fulfillment && order.paid_at != null && fulfillment !== "new")
    await orderMilestone(db, env, reference, fulfillment);
  // Stop Amazon from shipping an order that was just cancelled or refunded, if it hasn't shipped yet.
  const mcfWarning = fulfillment === "cancelled" || fulfillment === "refunded" ? await cancelMcf(db, env, reference) : "";
  return { ok: true, ...(mcfWarning ? { warning: mcfWarning } : {}) };
}

async function listCustomers(db) {
  const rows = await db.all(
    `SELECT u.id,u.name,u.email,
       (SELECT COUNT(*) FROM checkout_orders o WHERE o.user_id=u.id AND o.paid_at IS NOT NULL) AS orders,
       (SELECT COALESCE(SUM(amount),0) FROM checkout_orders o WHERE o.user_id=u.id AND o.paid_at IS NOT NULL
          AND o.fulfillment NOT IN ('cancelled','refunded')) AS spent,
       (SELECT MAX(placed_at) FROM checkout_orders o WHERE o.user_id=u.id) AS last_order,
       (SELECT COUNT(*) FROM addresses a WHERE a.user_id=u.id) AS addresses
     FROM users u WHERE u.is_admin=0 ORDER BY u.id DESC LIMIT 500`,
  );
  const guests = await db.get(
    "SELECT COUNT(DISTINCT lower(json_extract(shipping_address,'$.email'))) AS n FROM checkout_orders WHERE user_id IS NULL AND paid_at IS NOT NULL",
  );
  return { customers: rows, guestBuyers: guests?.n ?? 0 };
}

// ---------- coupons ----------

const liveCoupon = "o.paid_at IS NOT NULL AND o.fulfillment NOT IN ('cancelled','refunded')";

async function listCoupons(db) {
  const rows = await db.all(
    `SELECT c.*,
       (SELECT COUNT(*) FROM checkout_orders o WHERE o.coupon_code=c.code AND ${liveCoupon}) AS uses,
       (SELECT COALESCE(SUM(o.discount_cents),0) FROM checkout_orders o WHERE o.coupon_code=c.code AND ${liveCoupon}) AS discounted,
       (SELECT COUNT(*) FROM checkout_orders o WHERE o.coupon_code=c.code) AS orders
     FROM coupons c WHERE c.user_id IS NULL ORDER BY c.active DESC, c.created_at DESC, c.code`,
  );
  const welcome = await db.get(
    `SELECT COUNT(*) AS issued,
       COALESCE(SUM(CASE WHEN EXISTS(SELECT 1 FROM checkout_orders o WHERE o.coupon_code=c.code AND ${liveCoupon}) THEN 1 ELSE 0 END),0) AS redeemed,
       COALESCE(SUM((SELECT COALESCE(SUM(o.discount_cents),0) FROM checkout_orders o WHERE o.coupon_code=c.code AND ${liveCoupon})),0) AS discounted
     FROM coupons c WHERE c.user_id IS NOT NULL`,
  );
  return { welcome, coupons: rows.map((c) => ({ ...c, active: !!c.active, public: !!c.public, one_per_customer: !!c.one_per_customer })) };
}

function optionalTime(value, label) {
  if (value === null || value === undefined || value === "") return null;
  return integer(value, 0, 4_102_444_800_000, label);
}

async function saveCoupon(db, data) {
  const code = normalizeCode(data.code);
  if (!codePattern.test(code))
    reject(400, "Codes use letters, numbers, hyphens and underscores (3–32 characters).");
  const kind = data.kind === "percent" || data.kind === "fixed" ? data.kind : reject(400, "Choose percent or fixed amount.");
  const value = kind === "percent"
    ? integer(data.value, 1, 100, "Percent off")
    : integer(data.value, 100, 10_000_000, "Amount off");
  const startsAt = optionalTime(data.starts_at, "Start date");
  const expiresAt = optionalTime(data.expires_at, "Expiry date");
  if (startsAt && expiresAt && expiresAt <= startsAt) reject(400, "The expiry must be after the start.");
  const maxUses = data.max_uses === null || data.max_uses === undefined || data.max_uses === ""
    ? null : integer(data.max_uses, 1, 1_000_000, "Maximum uses");
  const fields = [
    text(data, "description", 200, { optional: true }), kind, value,
    integer(data.min_subtotal_cents ?? 0, 0, 10_000_000, "Minimum order"),
    maxUses, data.one_per_customer ? 1 : 0,
    startsAt, expiresAt, flag(data.active), data.public ? 1 : 0,
  ];
  if (data.create) {
    if (await db.get("SELECT 1 AS n FROM coupons WHERE code=?", code)) reject(409, "That code already exists.");
    await db.run(
      `INSERT INTO coupons(description,kind,value,min_subtotal_cents,max_uses,one_per_customer,starts_at,expires_at,active,public,code,created_at)
       VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`,
      ...fields, code, Date.now(),
    );
  } else {
    const result = await db.run(
      `UPDATE coupons SET description=?,kind=?,value=?,min_subtotal_cents=?,max_uses=?,one_per_customer=?,starts_at=?,expires_at=?,active=?,public=?
       WHERE code=?`,
      ...fields, code,
    );
    if (!result.changes) reject(404, "Coupon not found.");
  }
  return { code };
}

async function deleteCoupon(db, data) {
  const code = normalizeCode(data.code);
  if (await db.get("SELECT 1 AS n FROM checkout_orders WHERE coupon_code=? LIMIT 1", code))
    reject(409, "This code has been used on orders. Switch it off instead of deleting it.");
  const result = await db.run("DELETE FROM coupons WHERE code=?", code);
  if (!result.changes) reject(404, "Coupon not found.");
  return { ok: true };
}
