// Read-only SP-API access for the storefront. MCF sandbox settings do not apply to catalog reads.
import { spApiCall, spApiConfig } from "./mcf.mjs";

const listingsPath = "/listings/2021-08-01/items";
const inventoryPath = "/fba/inventory/v1/summaries";
const usMarketplace = "ATVPDKIKX0DER";

async function pages(cfg, path, query, itemsFrom, pageKey) {
  const items = [];
  const cursors = new Set();
  let cursor;
  do {
    const params = new URLSearchParams(query);
    if (cursor) params.set(pageKey, cursor);
    let response;
    for (let attempt = 0; ; attempt++) {
      try {
        response = await spApiCall(cfg, "GET", path + "?" + params);
        break;
      } catch (error) {
        if (!error.transient || attempt === 3) throw error;
        await new Promise((resolve) => setTimeout(resolve, 600 * 2 ** attempt));
      }
    }
    const page = itemsFrom(response);
    if (!Array.isArray(page)) throw new Error("Unexpected Amazon catalog response.");
    items.push(...page);
    cursor = response.pagination?.nextToken;
    if (cursor && cursors.has(cursor)) throw new Error("Amazon repeated a catalog page.");
    if (cursor) cursors.add(cursor);
  } while (cursor);
  return items;
}

export function amazonCatalogConfigured(env) {
  return Boolean(spApiConfig(env)?.marketplaceId === usMarketplace && env.SP_API_SELLER_ID);
}

async function readAmazonCatalog(cfg, sellerId) {
  const marketplaceIds = cfg.marketplaceId;
  return Promise.all([
    pages(cfg, listingsPath + "/" + encodeURIComponent(sellerId), {
      marketplaceIds,
      includedData: "summaries,attributes,relationships,offers,fulfillmentAvailability",
      pageSize: "20",
    }, (response) => response.items, "pageToken"),
    pages(cfg, inventoryPath, {
      marketplaceIds, granularityType: "Marketplace", granularityId: marketplaceIds, details: "true",
    }, (response) => response.payload?.inventorySummaries, "nextToken"),
  ]);
}

const families = {
  "Bedsheet_Set_Parent": ["sheet-set", "Egyptian Cotton Deep Pocket Sheet Set"],
  "ftd- 1000tc- parent": ["fitted-sheet", "1000 Thread Count Fitted Sheet"],
  "1000 SPC BLE": ["pillowcase-set", "1000 Thread Count Pillowcases"],
  "1D2F-HMZZ-02FH": ["sheet-set-600", "600 Thread Count Sheet Set"],
  "6PC-CLEARANCE-PARENT": ["sheet-set-clearance", "Egyptian Cotton Sheet Set – Clearance"],
  "fitted_sheet_parent": ["fitted-sheet-800", "800 Thread Count Fitted Sheet"],
  "Pillowcase_Packof_2and_4": ["pillowcase-set-800", "800 Thread Count Pillowcases"],
  "1D3G-VDBA-HOSU": ["pillowcase-set-800-classic", "800 Thread Count Hotel Pillowcases"],
  "EconestLiving-600TC-Pillowcase-Parent": ["pillowcase-set-600", "600 Thread Count Pillowcases"],
};

const categories = { BED_LINEN_SET: "Sheet sets", FITTED_SHEET: "Fitted sheets", PILLOWCASE: "Pillowcases" };
const freshFor = 30 * 60_000;
const syncInterval = 4 * 60_000;
const illustration = { url: "/images/econest-cotton-drape.webp", alt: "Cotton fabric drape illustration", illustrated: true, color: null };
const marketMatch = (entry, market) => (entry.marketplaceId ?? entry.marketplace_id ?? market) === market;
// Amazon listings whose size/colour attributes contradict their own title, SKU and bullet points.
// Remove an entry once the listing is corrected in Seller Central (leaving it in is harmless).
const listingFixes = {
  "ECO-600TC-Light Blue-Split-King": { size: "Split King", color: "Light Blue" }, // Amazon says Twin XL / White
  "800-Bundle-Fitted-4SPC": { size: "Queen", color: "White" }, // Amazon has no size or colour set
};
const normalizeSize = (value) => value
  .replace(/^split[\s-]*king$/i, "Split King")
  .replace(/^cal(?:ifornia)?\.?[\s-]*king$/i, "California King");
const text = (value) => typeof value === "string" ? value.trim() : "";
const brandMatch = (value) => /\beconest\s*living\b/i.test(value);
const asinPattern = /^[A-Z0-9]{10}$/;

function normalizeColor(value) {
  return value.replaceAll("-", " ").replace(/\bgrey\b/gi, "Gray").toLowerCase()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function picturesFor(item, market, name, color) {
  const locators = Object.entries(item.attributes ?? {})
    .filter(([key]) => /^(main|other)_product_image_locator/.test(key))
    .sort(([first], [second]) => first.localeCompare(second));
  const primary = locators.find(([key]) => key === "main_product_image_locator");
  const links = [
    primary?.[1].find((entry) => marketMatch(entry, market))?.media_location,
    item.summaries.find((entry) => marketMatch(entry, market))?.mainImage?.link,
    ...locators.filter(([key]) => key !== "main_product_image_locator")
      .map(([, values]) => values.find((entry) => marketMatch(entry, market))?.media_location),
  ];
  const urls = new Map();
  for (const link of links) {
    if (typeof link !== "string" || !/^https:\/\/(?:m\.media-amazon\.com|images-na\.ssl-images-amazon\.com)\/images\/I\/[\w+.,%~-]+$/i.test(link)) continue;
    const id = link.split("/").at(-1).replace(/\._[^.]+_\./, ".");
    if (!urls.has(id)) urls.set(id, link);
  }
  return [...urls.values()].slice(0, 4).map((url, index) => ({
    url, alt: [name, color, index ? `view ${index + 1}` : ""].filter(Boolean).join(" · "), color,
  }));
}

/**
 * Amazon titles are keyword-stuffed ("ECONEST LIVING Luxury Egyptian Cotton King Size Sheet Set, 1000 Thread
 * Count 6 Piece ..."). Build a short storefront name from the parts that matter instead.
 */
export function tidyListingName(title, category) {
  const raw = String(title ?? "");
  const threads = /\b(\d{3,4})\s*(?:tc\b|thread)/i.exec(raw)?.[1];
  let kind;
  if (category === "Fitted sheets") kind = /pillowcase/i.test(raw) ? "Fitted Sheet & Pillowcase Set" : "Fitted Sheet";
  else if (category === "Pillowcases") kind = "Pillowcases";
  else {
    const pieces = /\b(\d{1,2})\s*-?\s*(?:pcs?|pieces?)\b/i.exec(raw)?.[1];
    kind = (pieces ? pieces + "-Piece " : "") + "Sheet Set";
  }
  const lead = threads ? threads + " Thread Count" : /egyptian/i.test(raw) ? "Egyptian Cotton" : "";
  return [lead, kind].filter(Boolean).join(" ");
}

export function normalizeAmazonCatalog(listings, inventory, market) {
  const bySku = new Map(listings.filter((item) => item.summaries?.some((entry) => marketMatch(entry, market))).map((item) => [item.sku, item]));
  const summary = (item) => item?.summaries.find((entry) => marketMatch(entry, market));
  const attr = (item, key) => item?.attributes?.[key]?.find((entry) => marketMatch(entry, market));
  const relations = (item) => item.relationships?.filter((entry) => marketMatch(entry, market))
    .flatMap((entry) => entry.relationships).filter((entry) => entry.type === "VARIATION") ?? [];
  const stock = new Map(inventory.map((entry) => [entry.sellerSku, Math.max(0, entry.inventoryDetails?.fulfillableQuantity ?? 0)]));
  const parentHints = new Map();
  const parents = new Set();
  for (const item of bySku.values()) {
    for (const relation of relations(item)) {
      for (const sku of relation.childSkus ?? []) {
        parents.add(item.sku);
        if (parentHints.has(sku) && parentHints.get(sku) !== item.sku) parentHints.set(sku, null);
        else parentHints.set(sku, item.sku);
      }
    }
    if (attr(item, "parentage_level")?.value === "parent") parents.add(item.sku);
  }

  const groups = new Map();
  for (const item of bySku.values()) {
    const info = summary(item);
    const category = categories[info.productType];
    if (!category || parents.has(item.sku) || info.conditionType !== "new_new" || !asinPattern.test(info.asin)) continue;
    const parentSku = relations(item).flatMap((entry) => entry.parentSkus ?? [])[0]
      || attr(item, "child_parent_sku_relationship")?.parent_sku || parentHints.get(item.sku);
    const parent = bySku.get(parentSku);
    const brand = attr(item, "brand")?.value ?? attr(parent, "brand")?.value ?? info.itemName ?? "";
    if (!brandMatch(brand)) continue;

    const key = parentSku || item.sku;
    const [id, name] = families[key] ?? [
      "amazon-" + Buffer.from(key).toString("base64url"),
      tidyListingName(summary(parent)?.itemName || info.itemName, category),
    ];
    const offer = item.offers?.find((entry) => marketMatch(entry, market) && entry.offerType === "B2C");
    const amount = Number(offer?.price?.amount);
    const priceCents = (offer?.price?.currencyCode ?? offer?.price?.currency) === "USD" && Number.isFinite(amount) && amount > 0
      ? Math.round(amount * 100)
      : undefined;

    let size = text(attr(item, "size")?.value) || "One size";
    let pack;
    if (category === "Pillowcases") {
      const prefix = /^(\d+)\s*(?:pc|piece)s?\s+/i.exec(size);
      const suffix = /\s*-?\s*pack of (\d+)\s*$/i.exec(size);
      pack = Number(prefix?.[1] ?? suffix?.[1] ?? attr(item, "number_of_items")?.value) || undefined;
      size = size.replace(/^(\d+)\s*(?:pc|piece)s?\s+/i, "").replace(/\s*-?\s*pack of \d+\s*$/i, "")
        .replace(/\s+pillowcases?$/i, "").trim();
    } else if (category === "Fitted sheets") {
      const itemCount = Number(/\bpack of (\d+)\b/i.exec(info.itemName)?.[1] ?? attr(item, "number_of_items")?.value);
      if (Number.isSafeInteger(itemCount) && itemCount > 1) pack = itemCount;
    }
    const fix = listingFixes[item.sku];
    size = normalizeSize(fix?.size ?? size);
    const color = fix?.color ?? (normalizeColor(text(attr(item, "color")?.value)) || "As shown");
    const images = picturesFor(item, market, name, color);
    const bullets = (item.attributes?.bullet_point ?? []).filter((entry) => marketMatch(entry, market))
      .map((entry) => text(entry.value)).filter(Boolean).slice(0, 4);
    const inFba = stock.get(item.sku) ?? 0;
    const amazonAvailable = info.status?.includes("BUYABLE") ?? false;
    const variant = { sku: item.sku, asin: info.asin, size, color, pack, priceCents, amazonAvailable, inFba, images, bullets, details: text(info.itemName) };

    if (!groups.has(key)) groups.set(key, { id, name, category, description: "", tagline: "", variants: [], source: "amazon" });
    groups.get(key).variants.push(variant);
  }

  const sizeOrder = ["Twin", "Twin XL", "Full", "Queen", "King", "California King", "Split King", "Standard", "Standard / Queen"];
  const products = [...groups.entries()].map(([key, product]) => {
    // A listing that stands alone has its size and colour in the name, so cards in the shop stay distinct.
    if (!families[key] && product.variants.length === 1) {
      const [only] = product.variants;
      const detail = [only.size === "One size" ? "" : only.size, only.color === "As shown" ? "" : only.color].filter(Boolean).join(", ");
      if (detail) product.name += " – " + detail;
    }
    if (product.category === "Fitted sheets" && product.variants.some((variant) => variant.pack)) {
      for (const variant of product.variants) variant.pack ??= 1;
    }
    const ranked = [...product.variants].sort((a, b) =>
      Number(b.inFba > 0) - Number(a.inFba > 0) || Number(b.amazonAvailable) - Number(a.amazonAvailable) ||
      (a.color === "White" ? -1 : 0) - (b.color === "White" ? -1 : 0),
    );
    const cover = ranked.find((item) => item.images.length)?.images[0];
    product.variants.sort((a, b) => {
      const rank = (size) => sizeOrder.includes(size) ? sizeOrder.indexOf(size) : sizeOrder.length;
      return rank(a.size) - rank(b.size) || a.size.localeCompare(b.size) || (a.pack ?? 0) - (b.pack ?? 0) ||
        a.color.localeCompare(b.color) || a.sku.localeCompare(b.sku);
    });
    return {
      ...product, parentAsin: parents.has(key) ? summary(bySku.get(key))?.asin : undefined,
      highlights: [], features: [], image: cover?.url ?? illustration.url, images: [illustration],
      sizes: [...new Set(product.variants.map((v) => v.size))],
      colors: [...new Set(product.variants.map((v) => v.color))],
    };
  });
  return products.sort((a, b) => Number(a.id.startsWith("amazon-")) - Number(b.id.startsWith("amazon-"))
    || a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
}

export async function syncAmazonCatalog(db, env, { force = false } = {}) {
  const config = spApiConfig(env);
  if (!amazonCatalogConfigured(env)) return null;
  const now = Date.now();
  const lease = now + syncInterval;
  const claimed = await db.run(
    "UPDATE amazon_catalog SET lease_until=? WHERE id=1 AND lease_until<=? AND (? OR synced_at<=?)",
    lease, now, Number(force), now - syncInterval,
  );
  if (!claimed.changes) return null;
  try {
    const [listings, inventory] = await readAmazonCatalog(config, env.SP_API_SELLER_ID);
    const products = normalizeAmazonCatalog(listings, inventory, config.marketplaceId);
    if (!products.length) throw new Error("Amazon returned no storefront products.");
    const stats = { listings: listings.length, inventory: inventory.length, products: products.length };
    await db.run(
      "UPDATE amazon_catalog SET products=?, synced_at=?, lease_until=0 WHERE id=1 AND lease_until=?",
      JSON.stringify(products), now, lease,
    );
    return { ...stats, syncedAt: now };
  } finally {
    await db.run("UPDATE amazon_catalog SET lease_until=0 WHERE id=1 AND lease_until=?", lease);
  }
}

export async function amazonStorefront(db, { adjustForOrders = true } = {}) {
  const snapshot = await db.get("SELECT products,synced_at FROM amazon_catalog WHERE id=1");
  if (!snapshot?.synced_at) return null;
  const fresh = Date.now() - snapshot.synced_at <= freshFor;
  const products = JSON.parse(snapshot.products);
  if (fresh && adjustForOrders) {
    // Account for paid units Amazon has not accepted yet, and those submitted during the snapshot read.
    const committed = new Map((await db.all(
      `SELECT amazon_sku, SUM(quantity) AS quantity FROM (
         SELECT i.amazon_sku, i.quantity FROM order_items i JOIN checkout_orders o ON o.reference=i.reference
         WHERE i.amazon_sku IS NOT NULL AND o.paid_at IS NOT NULL AND o.fulfillment NOT IN ('cancelled','refunded')
           AND (o.mcf_submitted_at IS NULL OR o.mcf_submitted_at>=?)
         UNION ALL
         SELECT o.amazon_sku, 1 FROM checkout_orders o
         WHERE o.amazon_sku IS NOT NULL AND o.paid_at IS NOT NULL AND o.fulfillment NOT IN ('cancelled','refunded')
           AND (o.mcf_submitted_at IS NULL OR o.mcf_submitted_at>=?)
           AND NOT EXISTS (SELECT 1 FROM order_items i WHERE i.reference=o.reference)
       ) GROUP BY amazon_sku`,
      snapshot.synced_at, snapshot.synced_at,
    )).map((order) => [order.amazon_sku, order.quantity]));
    for (const product of products) {
      for (const variant of product.variants) {
        variant.inFba = Math.max(0, variant.inFba - (committed.get(variant.sku) ?? 0));
      }
    }
  }
  return { products, fresh, syncedAt: snapshot.synced_at };
}
