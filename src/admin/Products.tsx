import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  api, toCents, toDollars, usd,
  type AdminColor, type AdminImage, type AdminProduct, type AdminVariant, type ProductsResponse,
} from "./api";
import { Badge, Field, ImageAdder, Loading, PageHead, Swatch, notify, run, useLoad } from "./ui";

const priceRange = (p: AdminProduct) => {
  const prices = p.variants.filter((v) => v.active).map((v) => v.price_cents);
  if (!prices.length) return "—";
  const [lo, hi] = [Math.min(...prices), Math.max(...prices)];
  return lo === hi ? usd(lo) : `${usd(lo)} – ${usd(hi)}`;
};

export function ProductList() {
  const { data, error, reload } = useLoad<ProductsResponse>("admin/products");
  if (!data) return <Loading error={error} retry={reload} />;
  return (
    <>
      <PageHead title="Products & SKUs" sub="View Amazon inventory and edit products managed in this store.">
        <Link className="btn primary" to="/admin/products/new">New product</Link>
      </PageHead>
      <AmazonStock />
      <div className="card flush">
        <table className="tbl hover">
          <thead>
            <tr><th></th><th>Product</th><th>Status</th><th>SKUs</th><th>Price</th><th className="num">Sold</th></tr>
          </thead>
          <tbody>
            {data.products.map((p) => {
              const live = p.variants.filter((v) => v.active).length;
              const low = p.variants.filter((v) => v.active && v.stock !== null && v.stock <= 5).length;
              return (
                <tr key={p.id}>
                  <td className="thumb-cell">{p.images[0] && <img className="thumb" src={p.images[0].url} alt="" />}</td>
                  <td>
                    <Link to={`/admin/products/${p.id}`}><b>{p.name}</b></Link>
                    <small className="block">/product/{p.id}</small>
                  </td>
                  <td>
                    {!p.active ? <Badge tone="mute">Hidden</Badge> : live === 0 ? <Badge tone="warn">No live SKUs</Badge> : <Badge tone="ok">Live</Badge>}
                  </td>
                  <td>{live} live of {p.variants.length}{low > 0 && <> · <Badge tone="warn">{low} low stock</Badge></>}</td>
                  <td>{priceRange(p)}</td>
                  <td className="num">{p.orders}</td>
                </tr>
              );
            })}
            {data.products.length === 0 && <tr><td colSpan={6} className="muted pad">No products yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

type AmazonInventory = {
  configured: boolean;
  syncedAt: number | null;
  fresh: boolean;
  products: {
    id: string;
    name: string;
    parentAsin?: string;
    variants: {
      sku: string; asin: string; size: string; color: string; pack?: number;
      stock: number; amazonAvailable: boolean; priceCents?: number;
    }[];
  }[];
};

function AmazonStock() {
  const { data, error, reload } = useLoad<AmazonInventory>("admin/amazon-catalog");
  const [id, setId] = useState("");
  const [busy, setBusy] = useState(false);
  if (!data) return error ? <p role="alert">{error}</p> : null;
  if (!data.configured && !data.syncedAt) return null;
  const product = data.products.find((item) => item.id === id);
  async function sync() {
    setBusy(true);
    try {
      if (await run(() => api("admin/amazon-catalog/sync", {}), "Amazon catalog refreshed")) await reload();
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="card">
      <PageHead title="Amazon inventory" sub={data.syncedAt
        ? `${data.products.length} products · ${data.fresh ? "Synced" : "Last snapshot"} ${new Date(data.syncedAt).toLocaleString()}`
        : "Sync the US catalog to view Amazon stock."}>
        {data.configured && <button className="btn" type="button" onClick={() => void sync()} disabled={busy}>
          {busy ? "Syncing…" : "Sync from Amazon"}
        </button>}
      </PageHead>
      {data.products.length > 0 && (
        <Field label="Product">
          <select value={id} onChange={(event) => setId(event.target.value)}>
            <option value="">Choose a product</option>
            {data.products.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </Field>
      )}
      {product && (
        <div className="amazon-stock-table">
          <p>{product.parentAsin ? `Parent ASIN ${product.parentAsin} · ` : ""}{product.variants.length} SKUs</p>
          <table className="tbl">
            <thead><tr><th>Seller SKU</th><th>ASIN</th><th>Size</th><th>Colour</th><th>Pack</th><th>Price</th><th className="num">FBA units</th><th>Amazon</th></tr></thead>
            <tbody>
              {product.variants.map((item) => (
                <tr key={item.sku}>
                  <td>{item.sku}</td><td>{item.asin}</td><td>{item.size}</td><td>{item.color}</td><td>{item.pack ?? "—"}</td>
                  <td>{item.priceCents === undefined ? "—" : usd(item.priceCents)}</td>
                  <td className="num">{item.stock}</td><td>{item.amazonAvailable ? "Buyable" : "Unavailable"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- editor

export function ProductEditor() {
  const { id = "" } = useParams();
  const { data, error, reload } = useLoad<ProductsResponse>("admin/products");
  if (!data) return <Loading error={error} retry={reload} />;
  const product = id === "new" ? null : data.products.find((p) => p.id === id);
  if (id !== "new" && !product)
    return (
      <div className="empty">
        <p>That product doesn’t exist.</p>
        <Link className="btn" to="/admin/products">Back to products</Link>
      </div>
    );
  return (
    <>
      <Link className="back" to="/admin/products">← All products</Link>
      <DetailsForm key={product?.id ?? "new"} product={product ?? null} reload={reload} />
      {product && (
        <>
          <SkuTable product={product} colors={data.colors} sizes={[...new Set(data.products.flatMap((p) => p.variants.map((v) => v.size)))]} reload={reload} />
          <Gallery product={product} colors={data.colors} reload={reload} />
        </>
      )}
    </>
  );
}

function DetailsForm({ product, reload }: { product: AdminProduct | null; reload: () => Promise<void> }) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState({
    id: product?.id ?? "",
    name: product?.name ?? "",
    tagline: product?.tagline ?? "",
    description: product?.description ?? "",
    highlights: (product?.highlights ?? []).join("\n"),
    features: (product?.features ?? []).join("\n"),
    sort_order: String(product?.sort_order ?? 100),
    active: product?.active ?? true,
  });
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof typeof draft>(key: K, value: (typeof draft)[K]) => setDraft((d) => ({ ...d, [key]: value }));
  const list = (text: string) => text.split("\n").map((l) => l.trim()).filter(Boolean);

  const save = async () => {
    setBusy(true);
    const ok = await run(
      () =>
        api("admin/product", {
          create: !product,
          id: draft.id.trim(),
          name: draft.name,
          tagline: draft.tagline,
          description: draft.description,
          highlights: list(draft.highlights),
          features: list(draft.features),
          sort_order: Number(draft.sort_order),
          active: draft.active,
        }),
      product ? "Product saved" : "Product created",
    );
    setBusy(false);
    if (!ok) return;
    if (product) await reload();
    else navigate(`/admin/products/${draft.id.trim()}`);
  };
  const remove = async () => {
    if (!product || !confirm(`Delete “${product.name}”, all its SKUs and images? This cannot be undone.`)) return;
    if (await run(() => api("admin/product/delete", { id: product.id }), "Product deleted")) navigate("/admin/products");
  };

  return (
    <>
      <PageHead title={product ? product.name : "New product"} sub={product ? `/product/${product.id}` : "Create the parent listing first, then add SKUs and photos."}>
        {product && <a className="btn" href={`/product/${product.id}`} target="_blank" rel="noreferrer">View on store ↗</a>}
      </PageHead>
      <section className="card">
        <h2>Details</h2>
        <div className="form-grid">
          <Field label="Name"><input value={draft.name} onChange={(e) => set("name", e.target.value)} maxLength={160} /></Field>
          {!product && (
            <Field label="URL slug" hint="Lowercase letters, numbers, hyphens. Can’t be changed later.">
              <input value={draft.id} onChange={(e) => set("id", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))} placeholder="duvet-cover" maxLength={60} />
            </Field>
          )}
          <Field label="Tagline"><input value={draft.tagline} onChange={(e) => set("tagline", e.target.value)} maxLength={160} /></Field>
          <Field label="Sort order" hint="Lower numbers appear first."><input inputMode="numeric" value={draft.sort_order} onChange={(e) => set("sort_order", e.target.value)} /></Field>
          <Field label="Description" wide><textarea rows={3} value={draft.description} onChange={(e) => set("description", e.target.value)} maxLength={2000} /></Field>
          <Field label="Highlights" hint="One per line. Up to 8." ><textarea rows={4} value={draft.highlights} onChange={(e) => set("highlights", e.target.value)} /></Field>
          <Field label="Features" hint="One per line. Up to 16."><textarea rows={4} value={draft.features} onChange={(e) => set("features", e.target.value)} /></Field>
        </div>
        <div className="form-foot">
          <label className="check">
            <input type="checkbox" checked={draft.active} onChange={(e) => set("active", e.target.checked)} />
            Visible on the storefront
          </label>
          <span className="grow" />
          {product && <button className="btn danger" onClick={remove}>Delete product</button>}
          <button className="btn primary" onClick={save} disabled={busy || !draft.name.trim() || (!product && !draft.id.trim())}>
            {busy ? "Saving…" : product ? "Save details" : "Create product"}
          </button>
        </div>
      </section>
    </>
  );
}

// ---------------------------------------------------------------- SKUs

type SkuDraft = { size: string; color: string; details: string; price: string; stock: string; active: boolean };
const toDraft = (v: AdminVariant): SkuDraft => ({
  size: v.size, color: v.color, details: v.details, price: toDollars(v.price_cents),
  stock: v.stock === null ? "" : String(v.stock), active: v.active,
});

function parseSku(draft: SkuDraft) {
  const price_cents = toCents(draft.price);
  if (price_cents === undefined) {
    notify("Enter a price of at least $1.00, e.g. 89.99.", true);
    return null;
  }
  const stock = draft.stock.trim() === "" ? null : Number(draft.stock);
  if (stock !== null && (!Number.isInteger(stock) || stock < 0)) {
    notify("Stock must be a whole number, or blank if you don’t track it.", true);
    return null;
  }
  return { size: draft.size.trim(), color: draft.color, details: draft.details, price_cents, stock, active: draft.active };
}

function SkuFields({ draft, setDraft, colors, sizes, lockedAxes }: {
  draft: SkuDraft; setDraft: (d: SkuDraft) => void; colors: AdminColor[]; sizes: string[]; lockedAxes?: boolean;
}) {
  const patch = (p: Partial<SkuDraft>) => setDraft({ ...draft, ...p });
  return (
    <>
      <td><input list="sizes" aria-label="Size" disabled={lockedAxes} title={lockedAxes ? "Locked because this SKU has orders" : ""} value={draft.size} onChange={(e) => patch({ size: e.target.value })} className="w-size" />
        <datalist id="sizes">{sizes.map((s) => <option key={s} value={s} />)}</datalist></td>
      <td>
        <span className="with-swatch"><Swatch hex={colors.find((c) => c.name === draft.color)?.hex} />
          <select aria-label="Colour" disabled={lockedAxes} title={lockedAxes ? "Locked because this SKU has orders" : ""} value={draft.color} onChange={(e) => patch({ color: e.target.value })}>
            {colors.map((c) => <option key={c.name}>{c.name}</option>)}
          </select></span>
      </td>
      <td><span className="money"><i>$</i><input aria-label="Price in dollars" inputMode="decimal" value={draft.price} onChange={(e) => patch({ price: e.target.value })} /></span></td>
      <td><input aria-label="Stock" inputMode="numeric" placeholder="untracked" value={draft.stock} onChange={(e) => patch({ stock: e.target.value })} className="w-stock" /></td>
      <td><input type="checkbox" aria-label="Live" checked={draft.active} onChange={(e) => patch({ active: e.target.checked })} /></td>
      <td><input aria-label="Details" value={draft.details} onChange={(e) => patch({ details: e.target.value })} placeholder="Shown under the options on the product page" /></td>
    </>
  );
}

function SkuRow({ variant, colors, sizes, reload }: { variant: AdminVariant; colors: AdminColor[]; sizes: string[]; reload: () => Promise<void> }) {
  const [draft, setDraft] = useState(toDraft(variant));
  const [busy, setBusy] = useState(false);
  const base = toDraft(variant);
  const dirty = (Object.keys(base) as (keyof SkuDraft)[]).some((k) => base[k] !== draft[k]);
  const save = async () => {
    const parsed = parseSku(draft);
    if (!parsed) return;
    setBusy(true);
    const ok = await run(() => api("admin/variant", { ...parsed, sku: variant.sku, product_id: variant.product_id, sort_order: variant.sort_order }), `${variant.sku} saved`);
    if (ok) await reload();
    setBusy(false);
  };
  const remove = async () => {
    if (!confirm(`Delete SKU ${variant.sku}?`)) return;
    if (await run(() => api("admin/variant/delete", { sku: variant.sku }), "SKU deleted")) await reload();
  };
  const low = draft.stock !== "" && Number(draft.stock) <= 5;
  return (
    <tr className={dirty ? "dirty" : ""}>
      <td><code>{variant.sku}</code>{variant.orders > 0 && <small className="block">{variant.orders} sold</small>}</td>
      <SkuFields draft={draft} setDraft={setDraft} colors={colors} sizes={sizes} lockedAxes={variant.orders > 0} />
      <td className="actions">
        {low && !dirty && <Badge tone="warn">{draft.stock === "0" ? "Sold out" : "Low"}</Badge>}
        <button className="btn small primary" disabled={!dirty || busy} onClick={save}>Save</button>
        <button className="btn small ghost" disabled={variant.orders > 0} title={variant.orders > 0 ? "Has orders. Untick Live to retire it." : "Delete SKU"} onClick={remove} aria-label={`Delete ${variant.sku}`}>✕</button>
      </td>
    </tr>
  );
}

function SkuTable({ product, colors, sizes, reload }: { product: AdminProduct; colors: AdminColor[]; sizes: string[]; reload: () => Promise<void> }) {
  const blank: SkuDraft = { size: "", color: colors[0]?.name ?? "", details: "", price: "", stock: "", active: true };
  const [sku, setSku] = useState("");
  const [draft, setDraft] = useState(blank);
  const [busy, setBusy] = useState(false);
  const add = async () => {
    const parsed = parseSku(draft);
    if (!parsed) return;
    setBusy(true);
    const next = Math.max(0, ...product.variants.map((v) => v.sort_order)) + 10;
    const ok = await run(() => api("admin/variant", { ...parsed, create: true, sku, product_id: product.id, sort_order: next }), "SKU added");
    if (ok) {
      setSku("");
      setDraft({ ...blank, size: draft.size, color: draft.color });
      await reload();
    }
    setBusy(false);
  };
  return (
    <section className="card flush">
      <div className="card-head">
        <h2>SKUs <span className="count">{product.variants.length}</span></h2>
        <p className="muted">Price is what the customer pays, in USD. Leave stock blank to not track it; tracked stock is deducted on each paid order and blocks checkout at zero.</p>
      </div>
      {colors.length === 0 && <p className="form-error pad">Add a colour on the Colours page before creating SKUs.</p>}
      <div className="scroll">
        <table className="tbl sku-table">
          <thead><tr><th>SKU</th><th>Size</th><th>Colour</th><th>Price</th><th>Stock</th><th>Live</th><th>Details</th><th></th></tr></thead>
          <tbody>
            {product.variants.map((v) => (
              <SkuRow key={v.sku + JSON.stringify(v)} variant={v} colors={colors} sizes={sizes} reload={reload} />
            ))}
            <tr className="new-row">
              <td><input aria-label="New SKU code" placeholder="ECO-XX-QUE-IVO" value={sku} onChange={(e) => setSku(e.target.value.toUpperCase())} className="w-sku" /></td>
              <SkuFields draft={draft} setDraft={setDraft} colors={colors} sizes={sizes} />
              <td className="actions"><button className="btn small primary" disabled={busy || !sku || !draft.size.trim() || !draft.price} onClick={add}>Add SKU</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- images

function ImageCard({ image, first, colors, reload }: { image: AdminImage; first: boolean; colors: AdminColor[]; reload: () => Promise<void> }) {
  const [alt, setAlt] = useState(image.alt);
  const update = async (patch: { alt?: string; color?: string | null; main?: boolean }) => {
    const ok = await run(() => api("admin/image/update", { id: image.id, alt: patch.alt ?? alt, color: patch.color === undefined ? image.color : patch.color, main: patch.main }));
    if (ok) await reload();
  };
  const remove = async () => {
    if (confirm("Remove this image?") && (await run(() => api("admin/image/delete", { id: image.id }), "Image removed"))) await reload();
  };
  return (
    <figure className="img-card">
      <div className="img-frame">
        <img src={image.url} alt={image.alt} />
        {first && <Badge tone="ok">Main</Badge>}
      </div>
      <select aria-label="Colour this photo shows" value={image.color ?? ""} onChange={(e) => update({ color: e.target.value || null })}>
        <option value="">Any colour</option>
        {colors.map((c) => <option key={c.name}>{c.name}</option>)}
      </select>
      <input aria-label="Description" placeholder="Describe the photo" value={alt} onChange={(e) => setAlt(e.target.value)} onBlur={() => alt !== image.alt && update({ alt })} />
      <div className="img-actions">
        {!first && <button className="btn small" onClick={() => update({ main: true })}>Make main</button>}
        <button className="btn small ghost" onClick={remove}>Remove</button>
      </div>
    </figure>
  );
}

function Gallery({ product, colors, reload }: { product: AdminProduct; colors: AdminColor[]; reload: () => Promise<void> }) {
  const [color, setColor] = useState("");
  return (
    <section className="card">
      <div className="card-head">
        <h2>Photos <span className="count">{product.images.length}</span></h2>
        <p className="muted">When a shopper picks a colour, photos tagged with it show first. “Any colour” photos show for every colour. The main photo is used on product cards and link previews.</p>
      </div>
      <div className="gallery">
        {product.images.map((image, i) => <ImageCard key={image.id + image.url + image.color} image={image} first={i === 0} colors={colors} reload={reload} />)}
        {product.images.length === 0 && <p className="muted">No photos yet.</p>}
      </div>
      <div className="adder-row">
        <label className="inline">New photos show colour
          <select value={color} onChange={(e) => setColor(e.target.value)}>
            <option value="">Any colour</option>
            {colors.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
        </label>
        <ImageAdder onAdd={async (url) => { await api("admin/image", { product_id: product.id, url, alt: product.name, color: color || null }); await reload(); }} />
      </div>
    </section>
  );
}
