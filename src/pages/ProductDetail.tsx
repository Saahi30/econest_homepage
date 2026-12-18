import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/Button";
import SEO from "@/components/SEO";
import {
  products,
  colorWays,
  amazonImage,
  sortSizes,
  catalogUpdated,
  type OptionKey,
  type Product,
  type Variant,
} from "@/data";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: "easeOut" as const },
};

type Selection = Record<OptionKey, string>;

const valueOf = (v: Variant, key: OptionKey) => String(v[key] ?? "");
const usd = (n: number) => `$${n.toFixed(2)}`;
const amazonUrl = (v: Variant) => `https://www.amazon.com/dp/${v.asin}`;
const selectionOf = (v: Variant): Selection => ({
  size: valueOf(v, "size"),
  color: valueOf(v, "color"),
  tc: valueOf(v, "tc"),
  pack: valueOf(v, "pack"),
});

function sortedValues(product: Product, key: OptionKey) {
  const values = Array.from(new Set(product.variants.map((v) => valueOf(v, key))));
  if (key === "size") return values.sort(sortSizes);
  if (key === "tc" || key === "pack") return values.sort((a, b) => Number(a) - Number(b));
  const order = colorWays.map((c) => c.name);
  return values.sort((a, b) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
  });
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="relative inline-block text-sm leading-none tracking-[0.15em]" aria-hidden="true">
      <span className="text-taupe/60">★★★★★</span>
      <span className="absolute inset-y-0 left-0 overflow-hidden text-amber" style={{ width: `${(rating / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

function Gallery({ variant, name }: { variant: Variant; name: string }) {
  const [index, setIndex] = useState(0);
  useEffect(() => setIndex(0), [variant.asin]);
  const current = variant.images[Math.min(index, variant.images.length - 1)];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-taupe/30 bg-white">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current}
            src={amazonImage(current, 1000)}
            alt={`${name}, ${variant.color}, ${variant.size} (image ${index + 1} of ${variant.images.length})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 h-full w-full object-contain"
          />
        </AnimatePresence>
        {variant.images.length > 1 && (
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => setIndex((i) => (i - 1 + variant.images.length) % variant.images.length)}
              className="h-10 w-10 rounded-full bg-cream/90 text-navy shadow-md transition hover:bg-cream"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setIndex((i) => (i + 1) % variant.images.length)}
              className="h-10 w-10 rounded-full bg-cream/90 text-navy shadow-md transition hover:bg-cream"
            >
              →
            </button>
          </div>
        )}
      </div>

      {variant.images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-6">
          {variant.images.map((id, i) => (
            <button
              key={id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              className={`aspect-square overflow-hidden rounded-[12px] border bg-white transition ${
                i === index ? "border-navy ring-1 ring-navy" : "border-taupe/40 opacity-75 hover:opacity-100"
              }`}
            >
              <img src={amazonImage(id, 200)} alt="" loading="lazy" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function OptionGroup({
  product,
  optionKey,
  label,
  selection,
  onChoose,
}: {
  product: Product;
  optionKey: OptionKey;
  label: string;
  selection: Selection;
  onChoose: (key: OptionKey, value: string) => void;
}) {
  const values = sortedValues(product, optionKey);
  const isColor = optionKey === "color";

  // A value is "direct" if it exists alongside everything else currently chosen.
  const isDirect = (value: string) =>
    product.variants.some(
      (v) =>
        valueOf(v, optionKey) === value &&
        product.options.every((o) => o.key === optionKey || valueOf(v, o.key) === selection[o.key])
    );

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <p className="text-caption text-sage">{label}</p>
        {isColor && <span className="text-sm font-semibold text-navy">{selection.color}</span>}
      </div>
      <div className={isColor ? "flex flex-wrap gap-3" : "flex flex-wrap gap-2"} role="radiogroup" aria-label={label}>
        {values.map((value) => {
          const selected = selection[optionKey] === value;
          const direct = isDirect(value);
          if (isColor) {
            const hex = colorWays.find((c) => c.name === value)?.hex ?? "#ddd";
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={value}
                title={value}
                onClick={() => onChoose(optionKey, value)}
                className={`h-10 w-10 rounded-full border p-[3px] transition ${
                  selected ? "border-navy" : "border-transparent hover:border-taupe"
                } ${direct ? "" : "opacity-40"}`}
              >
                <span className="block h-full w-full rounded-full border border-taupe/40" style={{ backgroundColor: hex }} />
              </button>
            );
          }
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChoose(optionKey, value)}
              className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                selected
                  ? "border-navy bg-navy text-cream"
                  : direct
                    ? "border-taupe/60 bg-cream text-navy hover:border-navy"
                    : "border-taupe/40 bg-cream text-stone/60 hover:border-taupe"
              }`}
            >
              {optionKey === "pack" ? value : optionKey === "tc" ? `${value} TC` : value}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function specsFor(product: Product, v: Variant): [string, string][] {
  const rows: [string, string][] = [
    ["Material", "100% Egyptian cotton"],
    ["Weave", "Sateen"],
  ];
  if (v.tc) rows.push(["Thread count", String(v.tc)]);
  rows.push(["Size", v.size]);
  if (v.pack) rows.push(["Set of", `${v.pack} pillowcases`]);
  if (v.pieces) rows.push(["Pieces", `${v.pieces}-piece set`]);
  if (v.dimensions) rows.push([product.id === "fitted-sheet" ? "Sheet size" : "Each case", v.dimensions]);
  if (v.pocket) rows.push(["Pocket depth", v.pocket]);
  rows.push(["Colour", v.color], ["Care", "Machine washable"], ["Amazon item", v.asin]);
  return rows;
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [selection, setSelection] = useState<Selection | null>(null);

  useEffect(() => {
    setSelection(product ? selectionOf(product.defaultVariant) : null);
  }, [product]);

  const variant = useMemo(() => {
    if (!product || !selection) return null;
    return product.variants.find((v) => product.options.every((o) => valueOf(v, o.key) === selection[o.key])) ?? null;
  }, [product, selection]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream pt-24">
        <SEO title="Product Not Found | Econest Living" description="The requested product could not be found." />
        <div className="text-center">
          <h1 className="text-2xl font-display text-navy mb-4">Product Not Found</h1>
          <p className="text-stone text-sm mb-6">The product you're looking for doesn't exist.</p>
          <Button to="/collections" variant="primary">
            View Collections
          </Button>
        </div>
      </div>
    );
  }

  if (!selection || !variant) return <div className="min-h-screen bg-cream" />;

  /** Pick an option; if that exact combination doesn't exist, keep as many other choices as possible. */
  const choose = (key: OptionKey, value: string) => {
    const candidates = product.variants.filter((v) => valueOf(v, key) === value);
    const score = (v: Variant) => product.options.filter((o) => o.key !== key && valueOf(v, o.key) === selection[o.key]).length;
    const best = candidates.reduce((a, b) => (score(b) > score(a) ? b : a));
    setSelection(selectionOf(best));
  };

  // Every size/pack at the chosen colour and thread count, for the price list.
  const priceRows = product.variants
    .filter((v) => v.color === variant.color && (v.tc ?? 0) === (variant.tc ?? 0))
    .sort((a, b) => sortSizes(a.size, b.size) || (a.pack ?? 0) - (b.pack ?? 0));
  const others = products.filter((p) => p.id !== product.id);

  return (
    <div className="overflow-hidden pt-24">
      <SEO
        title={`${product.name} | Econest Living`}
        description={product.description}
        image={amazonImage(product.defaultVariant.images[0], 1000)}
      />

      {/* Gallery + buy panel */}
      <section className="bg-cream py-10 md:py-16">
        <div className="container-full">
          <Link
            to="/collections"
            className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage transition-colors hover:text-navy"
          >
            ← All products
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Gallery variant={variant} name={product.name} />
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="text-caption text-sage mb-3">{product.tagline}</p>
                <h1 className="text-navy font-display !text-4xl md:!text-5xl">{product.name}</h1>

                {variant.rating && (
                  <p className="mt-4 flex items-center gap-3 text-sm text-stone">
                    <Stars rating={variant.rating} />
                    <span>
                      {variant.rating.toFixed(1)}
                      {variant.reviews ? ` · ${variant.reviews.toLocaleString()} reviews on Amazon` : ""}
                    </span>
                  </p>
                )}

                <p className="mt-6 font-display text-5xl text-navy">{usd(variant.price)}</p>
                <p className="mt-1 text-xs text-stone">
                  {variant.size}
                  {variant.pack ? `, set of ${variant.pack}` : ""} · {variant.color}
                  {variant.tc ? ` · ${variant.tc} thread count` : ""}
                </p>

                <div className="mt-8 space-y-7">
                  {product.options.map((o) => (
                    <OptionGroup
                      key={o.key}
                      product={product}
                      optionKey={o.key}
                      label={o.label}
                      selection={selection}
                      onChoose={choose}
                    />
                  ))}
                </div>

                <a
                  href={amazonUrl(variant)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex w-full items-center justify-center rounded-full bg-navy px-8 py-5 text-xs font-bold uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-soft"
                >
                  Buy on Amazon
                </a>
                <p className="mt-4 text-xs leading-relaxed text-stone">
                  You'll complete your order on Amazon. Prices shown were last checked on{" "}
                  {new Date(catalogUpdated + "T12:00:00").toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}{" "}
                  and may change.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="relative -mt-6 rounded-t-[3rem] bg-ivory py-16 md:py-24 md:rounded-t-[4rem]">
        <div className="container-full">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
            <motion.div {...fadeUp} className="lg:col-span-6">
              <p className="text-caption text-sage mb-5">About</p>
              <p className="text-editorial text-stone mb-8">{product.description}</p>
              <ul className="space-y-4">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-stone font-medium">
                    <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-sage" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-6">
              <p className="text-caption text-sage mb-5">Specifications</p>
              <dl className="divide-y divide-taupe/30 rounded-[2rem] border border-taupe/30 bg-cream px-6 md:px-8">
                {specsFor(product, variant).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3.5 text-sm">
                    <dt className="text-stone">{k}</dt>
                    <dd className="text-right font-semibold text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* Price list */}
          <motion.div {...fadeUp} className="mt-16 md:mt-24">
            <p className="text-caption text-sage mb-3">Sizes &amp; pricing</p>
            <p className="mb-6 text-sm text-stone">
              {variant.color}
              {variant.tc ? `, ${variant.tc} thread count` : ""}. Select a row to view it above.
            </p>
            <div className="overflow-hidden rounded-[2rem] border border-taupe/30 bg-cream">
              {priceRows.map((row) => {
                const active = row.asin === variant.asin;
                return (
                  <div
                    key={row.asin}
                    className={`flex items-center justify-between gap-4 border-b border-taupe/25 px-6 py-4 last:border-b-0 md:px-8 ${
                      active ? "bg-powder-muted/60" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelection(selectionOf(row));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="flex-1 text-left"
                    >
                      <span className="block font-semibold text-navy">
                        {row.size}
                        {row.pack ? ` · set of ${row.pack}` : ""}
                      </span>
                      {(row.dimensions || row.pieces) && (
                        <span className="block text-xs text-stone">
                          {row.pieces ? `${row.pieces}-piece set` : row.dimensions}
                        </span>
                      )}
                    </button>
                    <span className="font-display text-2xl text-navy">{usd(row.price)}</span>
                    <a
                      href={amazonUrl(row)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden text-xs font-bold uppercase tracking-wider text-sage transition-colors hover:text-navy sm:block"
                    >
                      Amazon →
                    </a>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other products */}
      <section className="relative -mt-6 rounded-t-[3rem] bg-cream py-16 md:py-24 md:rounded-t-[4rem]">
        <div className="container-full">
          <motion.div {...fadeUp}>
            <p className="text-caption text-sage mb-8">Also from Econest</p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {others.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="group flex items-center gap-6 rounded-[2rem] border border-taupe/30 bg-ivory p-4 transition hover:border-sage"
                >
                  <img
                    src={amazonImage(p.defaultVariant.images[0], 400)}
                    alt=""
                    loading="lazy"
                    className="h-28 w-28 flex-shrink-0 rounded-2xl bg-white object-contain"
                  />
                  <div>
                    <p className="font-display text-2xl text-navy">{p.name}</p>
                    <p className="mt-1 text-sm text-stone">From {usd(Math.min(...p.variants.map((v) => v.price)))}</p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-wider text-sage group-hover:text-navy">View →</p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
