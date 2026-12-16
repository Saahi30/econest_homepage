import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useCatalog, type ColorWay, type Product as CatalogProduct } from "@/data/catalog";
import RazorpayCheckout from "@/components/RazorpayCheckout";
import SEO from "@/components/SEO";

const formatPrice = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "USD",
});

function Product({ product, colorWays }: { product: CatalogProduct; colorWays: ColorWay[] }) {
  const [params] = useSearchParams();
  const [picked, setPicked] = useState<string>();
  const [variant, setVariant] = useState(
    () =>
      product.variants.find((v) => v.color === params.get("shade")) ||
      product.variants[0],
  );
  const fitOptions = [...new Set(product.variants.map((v) => v.size))];
  const shadeOptions = product.variants.filter((v) => v.size === variant.size);
  const price = variant.inStock ? variant.priceCents : undefined;
  // Photos tagged with the chosen colour come first, then untagged product photos.
  const gallery = [
    ...product.images.filter((i) => i.color === variant.color),
    ...product.images.filter((i) => !i.color),
  ];
  const photo = gallery.find((i) => i.url === picked) ?? gallery[0] ?? product.images[0];
  const colorMatched = photo?.color === variant.color;
  return (
    <section className="store detail">
      <SEO
        title={product.name + " | Econest Living"}
        description={product.description}
        image={product.image}
      />
      <Link className="backlink" to="/collections">
        ← All bedding
      </Link>
      <div className="detail-grid">
        <figure>
          <img
            className="detail-photo"
            src={photo?.url ?? product.image}
            alt={photo?.alt || product.name}
          />
          {gallery.length > 1 && (
            <div className="detail-thumbs">
              {gallery.map((image) => (
                <button
                  type="button"
                  key={image.url}
                  aria-label={image.alt || "View photo"}
                  aria-pressed={image.url === photo?.url}
                  onClick={() => setPicked(image.url)}
                >
                  <img src={image.url} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          <figcaption className="shade-note">
            {colorMatched
              ? `Shown in ${variant.color}.`
              : "This photo may show a different colour. Check the selected colour before purchase."}
          </figcaption>
        </figure>
        <div className="detail-copy">
          <div className="eyebrow">
            <i />
            Egyptian cotton bedding
          </div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <fieldset>
            <legend>Size</legend>
            <div className="options">
              {fitOptions.map((size) => (
                <button
                  aria-pressed={size === variant.size}
                  key={size}
                  onClick={() =>
                    setVariant(
                      product.variants.find(
                        (v) => v.size === size && v.color === variant.color,
                      ) || product.variants.find((v) => v.size === size)!,
                    )
                  }
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Colour</legend>
            <div className="options">
              {shadeOptions.map((v) => (
                <button
                  aria-pressed={v.color === variant.color}
                  key={v.color}
                  onClick={() => setVariant(v)}
                >
                  <b
                    style={{
                      background: colorWays.find((c) => c.name === v.color)
                        ?.hex,
                    }}
                  />
                  {v.color}
                </button>
              ))}
            </div>
          </fieldset>
          <p className="shade-note">Screen swatches are approximate.</p>
          <p aria-live="polite">{variant.details}</p>
          <p aria-live="polite" className="detail-price">
            {!variant.inStock
              ? "Sold out"
              : price === undefined
                ? "Price unavailable"
                : formatPrice.format(price / 100)}
          </p>
          <RazorpayCheckout
            productId={product.id}
            productName={product.name}
            size={variant.size}
            color={variant.color}
            price={price}
          />
        </div>
      </div>
    </section>
  );
}
export default function ProductDetail() {
  const { id } = useParams();
  const { products, colorWays, ready } = useCatalog();
  // Hold the page until real prices arrive so a stale price never flashes.
  if (!ready)
    return (
      <section className="shop-section">
        <p aria-live="polite">Loading…</p>
      </section>
    );
  const product = products.find((p) => p.id === id);
  if (product) return <Product key={product.id} product={product} colorWays={colorWays} />;
  return (
    <section className="shop-section">
      <h1>Product unavailable</h1>
      <Link to="/collections">Browse bedding</Link>
    </section>
  );
}
