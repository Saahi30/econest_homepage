import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  availabilityOf, editorialPhoto, formatPrice, shopCategory, swatchColor, useCatalog,
  type ColorWay, type Product as CatalogProduct, type Variant,
} from "@/data/catalog";
import SEO from "@/components/SEO";
import Icon from "@/components/Icon";
import { maxQuantity, useCart } from "@/cart/CartContext";
import { useLiveCheckout } from "@/cart/useLiveCheckout";

const rank = (variant: Variant) => Number(Boolean(variant.inStock && variant.priceCents));

const soldOut = (variants: Variant[]) => variants.every((item) => availabilityOf(item) === "sold-out");
const statusText = { "in-stock": "In stock", "sold-out": "Sold out", updating: "Stock updating" } as const;

function preferred(variants: Variant[]) {
  return variants.reduce<Variant | undefined>((best, item) => !best || rank(item) > rank(best) ? item : best, undefined);
}

function Product({ product, colorWays }: { product: CatalogProduct; colorWays: ColorWay[] }) {
  const [params, setParams] = useSearchParams();
  const [picked, setPicked] = useState<string>();
  const [fallbackChoice, setFallbackChoice] = useState<Variant>();
  const cart = useCart();
  const [cartNote, setCartNote] = useState<{ sku: string; full: boolean }>();
  const [quantity, setQuantity] = useState(1);
  const options = product.variants;
  const shade = params.get("shade");
  const variant = options.find((item) => item.sku && item.sku === params.get("variant"))
    ?? (fallbackChoice && options.includes(fallbackChoice) ? fallbackChoice : undefined)
    ?? preferred(options.filter((item) => item.color === shade)) ?? preferred(options)!;
  const sameSize = options.filter((item) => item.size === variant.size);
  const samePack = sameSize.filter((item) => item.pack === variant.pack);
  const matching = samePack.filter((item) => item.color === variant.color);
  const sizes = [...new Set(options.map((item) => item.size))];
  const packs = [...new Set(sameSize.map((item) => item.pack))];
  const colors = [...new Set(samePack.map((item) => item.color))];
  const price = variant.inStock ? variant.priceCents : undefined;
  const amazon = product.source === "amazon";
  const photos = variant.images ?? [
    ...product.images.filter((item) => item.color === variant.color),
    ...product.images.filter((item) => !item.color),
  ];
  const editorial = editorialPhoto(product);
  const allPhotos = [
    ...(editorial ? [editorial] : []),
    ...photos,
    ...(amazon ? product.images : []),
  ];
  const gallery = new Map<string, (typeof allPhotos)[number]>();
  for (const item of allPhotos) {
    if (!gallery.has(item.url)) gallery.set(item.url, item);
  }
  const thumbnails = [...gallery.values()];
  const chosenVariant = params.has("variant") || Boolean(shade || fallbackChoice);
  const photo = (picked ? gallery.get(picked) : undefined)
    ?? (chosenVariant ? photos[0] : editorial) ?? thumbnails[0] ?? product.images[0];
  const status = availabilityOf(variant);
  const availability = status === "sold-out" ? "Out of stock" : statusText[status];
  const notifyLink = `mailto:Econestexport@gmail.com?subject=${encodeURIComponent(
    `Notify me when back in stock: ${product.name} (${[variant.size, variant.color].filter(Boolean).join(", ")})`,
  )}`;

  const liveCheckout = useLiveCheckout(amazon);
  const canAdd = liveCheckout && status === "in-stock" && price !== undefined && Boolean(variant.sku);
  function addToCart() {
    if (!variant.sku) return;
    const added = cart.add({
      productId: product.id, sku: variant.sku, size: variant.size, color: variant.color, pack: variant.pack,
      name: product.name, image: variant.images?.[0]?.url ?? product.image,
    }, quantity);
    setCartNote({ sku: variant.sku, full: !added });
  }

  function select(next: Variant | undefined) {
    if (!next) return;
    setPicked(undefined);
    if (next.sku) {
      setParams({ variant: next.sku }, { replace: true, preventScrollReset: true });
    } else {
      setFallbackChoice(next);
    }
  }

  const bullets = variant.bullets?.length ? variant.bullets : product.features;
  return (
    <section className="store detail">
      <SEO title={product.name + " | Econest Living"} description={product.description || variant.details} image={editorial?.url || product.image} type="product" />
      <Link className="backlink" to="/collections">← All bedding</Link>
      <div className="detail-grid">
        <header className="detail-heading">
          <div className="eyebrow"><i />{shopCategory(product)}</div>
          <h1>{product.name}</h1>
          {product.description && <p>{product.description}</p>}
        </header>
        <figure className="detail-gallery">
          <div className={`detail-media${photo?.illustrated ? " detail-media-editorial" : ""}`}>
            <img className="detail-photo" src={photo?.url || product.image} alt={photo?.alt || product.name} fetchPriority="high" />
          </div>
          {thumbnails.length > 1 && (
            <div className="detail-thumbs" role="group" aria-label="Product photos">
              {thumbnails.map((item, index) => (
                <button type="button" key={item.url} aria-label={`Photo ${index + 1}${item.alt ? `: ${item.alt}` : ""}`}
                  aria-pressed={item.url === photo?.url} onClick={() => setPicked(item.url)}>
                  <img src={item.url} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          <figcaption className="shade-note">
            {photo?.illustrated ? "AI-generated styling illustration"
              : photo?.color === variant.color ? `Shown in ${variant.color}.`
                : "Product photo may show another colour."}
          </figcaption>
        </figure>
        <div className="detail-copy">
          <div className="detail-offer" aria-live="polite">
            {variant.priceCents !== undefined && status !== "sold-out" && <strong>{formatPrice.format(variant.priceCents / 100)} <small>USD</small></strong>}
            <span className={variant.inStock ? "stock-positive" : ""}>{variant.priceCents === undefined && !amazon ? "Price unavailable" : availability}</span>
          </div>
          <fieldset>
            <legend>Size</legend>
            <div className="options">
              {sizes.map((size) => (
                <button type="button" aria-pressed={size === variant.size} key={size}
                  className={soldOut(options.filter((item) => item.size === size)) ? "is-sold-out" : undefined}
                  onClick={() => {
                  const candidates = options.filter((item) => item.size === size);
                  const next = preferred(candidates.filter((item) => item.color === variant.color && item.pack === variant.pack))
                    ?? preferred(candidates.filter((item) => item.color === variant.color)) ?? preferred(candidates);
                  select(next);
                }}>{size}{soldOut(options.filter((item) => item.size === size)) && <small>Sold out</small>}</button>
              ))}
            </div>
          </fieldset>
          {packs.some(Boolean) && (
            <fieldset>
              <legend>Pack size</legend>
              <div className="options">
                {packs.map((pack) => (
                  <button type="button" aria-pressed={pack === variant.pack} key={pack ?? "default"}
                    className={soldOut(sameSize.filter((item) => item.pack === pack)) ? "is-sold-out" : undefined}
                    onClick={() => {
                    const candidates = sameSize.filter((item) => item.pack === pack);
                    select(preferred(candidates.filter((item) => item.color === variant.color)) ?? preferred(candidates));
                  }}>{pack === 1 ? "Single sheet" : pack ? `Pack of ${pack}` : "Standard pack"}{soldOut(sameSize.filter((item) => item.pack === pack)) && <small>Sold out</small>}</button>
                ))}
              </div>
            </fieldset>
          )}
          <fieldset>
            <legend>Colour <span className="selected-option">{variant.color}</span></legend>
            <div className="options shade-options">
              {colors.map((color) => {
                const candidates = samePack.filter((item) => item.color === color);
                const background = swatchColor(color, colorWays);
                return (
                  <button type="button" aria-pressed={color === variant.color} key={color}
                    className={soldOut(candidates) ? "is-sold-out" : undefined}
                    onClick={() => {
                      select(preferred(candidates));
                    }}>
                    {background && <b className={color.endsWith(" Stripe") ? "striped-swatch" : undefined} style={{ backgroundColor: background }} />}
                    {color}
                    {soldOut(candidates) && <small>Sold out</small>}
                  </button>
                );
              })}
            </div>
          </fieldset>
          {matching.length > 1 && (
            <label className="variant-list">
              Listing
              <select value={variant.sku} onChange={(event) => select(matching.find((item) => item.sku === event.target.value))}>
                {matching.map((item, index) => (
                  <option value={item.sku} key={item.sku}>
                    Option {index + 1}{item.priceCents !== undefined && availabilityOf(item) !== "sold-out" ? ` · ${formatPrice.format(item.priceCents / 100)}` : ""} · {availabilityOf(item) === "sold-out" ? "Sold out" : statusText[availabilityOf(item)]}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="detail-actions">
            {canAdd && price !== undefined && (
              <div className="buy-buttons">
                <div className="buy-quantity">
                  <span id="quantity-label">Quantity</span>
                  <div className="cart-qty" role="group" aria-labelledby="quantity-label">
                    <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1}
                      onClick={() => setQuantity(quantity - 1)}>−</button>
                    <output aria-live="polite">{quantity}</output>
                    <button type="button" aria-label="Increase quantity" disabled={quantity >= maxQuantity}
                      onClick={() => setQuantity(quantity + 1)}>+</button>
                  </div>
                </div>
                <button type="button" className="solid add-to-cart" onClick={addToCart}>
                  Add to cart · {formatPrice.format((price * quantity) / 100)}
                </button>
                <Link className="outline buy-now" to={`/checkout?${new URLSearchParams({
                  product: product.id, sku: variant.sku ?? "", size: variant.size, color: variant.color, qty: String(quantity),
                })}`}>Buy now</Link>
              </div>
            )}
            {cartNote && cartNote.sku === variant.sku && (
              <p className="cart-note" role="status">
                {cartNote.full
                  ? "Your cart is full. Check out or remove an item to add another."
                  : <>Added to your cart. <Link to="/cart">View cart</Link></>}
              </p>
            )}
            {status === "sold-out" && (
              <a className="notify-buy" href={notifyLink}>
                Email me when it's back <Icon name="arrow" size={18} />
              </a>
            )}
          </div>
          <div className="listing-details">
            <h2>Product details</h2>
            <p>{variant.details}</p>
            {bullets.length > 0 && <ul>{bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}</ul>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { products, colorWays, ready } = useCatalog();
  if (!ready) return <section className="shop-section"><p aria-live="polite">Loading…</p></section>;
  const product = products.find((item) => item.id === id);
  if (product) return <Product key={product.id} product={product} colorWays={colorWays} />;
  return (
    <section className="shop-section">
      <h1>Product unavailable</h1>
      <Link className="solid" to="/collections">Browse bedding</Link>
    </section>
  );
}
