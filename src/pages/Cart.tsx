import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import RazorpayCheckout, { type CheckoutLine } from "@/components/RazorpayCheckout";
import { formatPrice, useCatalog } from "@/data/catalog";
import { lineKey, maxQuantity, useCart } from "@/cart/CartContext";
import { useLiveCheckout } from "@/cart/useLiveCheckout";

export default function Cart() {
  const { lines, count, setQuantity, remove, clear } = useCart();
  const { products, ready } = useCatalog();

  // Prices and stock always come from the live catalogue, never from what was saved when the item was added.
  const rows = lines.map((line) => {
    const product = products.find((item) => item.id === line.productId);
    const variant = product?.variants.find((item) => item.sku === line.sku && item.size === line.size && item.color === line.color);
    const unit = variant?.inStock ? variant.priceCents : undefined;
    return { line, product, variant, unit, available: unit !== undefined };
  });
  const unavailable = ready ? rows.filter((row) => !row.available).length : 0;
  const subtotal = rows.reduce((sum, row) => sum + (row.unit ?? 0) * row.line.quantity, 0);
  const amazon = rows.some((row) => row.product?.source === "amazon");
  const liveCheckout = useLiveCheckout(amazon);
  const items: CheckoutLine[] = rows.flatMap(({ line, product }) => product ? [{
    productId: line.productId, sku: line.sku, size: line.size, color: line.color,
    quantity: line.quantity, name: product.name, pack: line.pack,
  }] : []);

  return (
    <section className="store shop-section cart-page">
      <SEO title="Your cart | Econest Living" description="Review the items in your cart and check out." />
      <h1>Your cart</h1>

      {lines.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link className="solid" to="/collections">Shop bedding</Link>
        </div>
      ) : !ready ? (
        <p aria-live="polite">Loading your cart…</p>
      ) : (
        <div className="cart-layout">
          <ul className="cart-lines" aria-label={`${count} ${count === 1 ? "item" : "items"} in your cart`}>
            {rows.map(({ line, product, variant, unit, available }) => {
              const key = lineKey(line);
              const name = product?.name ?? line.name;
              const link = `/product/${line.productId}?variant=${encodeURIComponent(line.sku)}`;
              const image = variant?.images?.[0]?.url ?? product?.image ?? line.image;
              return (
                <li key={key} className={available ? "cart-line" : "cart-line is-unavailable"}>
                  <Link to={link} className="cart-line-photo" tabIndex={-1} aria-hidden="true">
                    {image && <img src={image} alt="" width={96} height={96} loading="lazy" />}
                  </Link>
                  <div className="cart-line-info">
                    <Link to={link}><strong>{name}</strong></Link>
                    <span>{line.size} · {line.color}{line.pack ? ` · Pack of ${line.pack}` : ""}</span>
                    {available
                      ? <span>{formatPrice.format((unit ?? 0) / 100)} each</span>
                      : <span className="cart-warning" role="alert">No longer available</span>}
                  </div>
                  <div className="cart-qty" role="group" aria-label={`Quantity of ${name}, ${line.size}, ${line.color}`}>
                    <button type="button" aria-label="Decrease quantity" disabled={line.quantity <= 1}
                      onClick={() => setQuantity(key, line.quantity - 1)}>−</button>
                    <output aria-live="polite">{line.quantity}</output>
                    <button type="button" aria-label="Increase quantity" disabled={line.quantity >= maxQuantity}
                      onClick={() => setQuantity(key, line.quantity + 1)}>+</button>
                  </div>
                  <strong className="cart-line-total">{available ? formatPrice.format(((unit ?? 0) * line.quantity) / 100) : "—"}</strong>
                  <button type="button" className="text-link cart-remove" onClick={() => remove(key)}>
                    Remove<span className="sr-only"> {name}, {line.size}, {line.color}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <aside className="cart-summary" aria-label="Order summary">
            <h2>Order summary</h2>
            <dl className="order-totals">
              <div><dt>Subtotal</dt><dd>{formatPrice.format(subtotal / 100)}</dd></div>
              <div><dt>Shipping</dt><dd>Free</dd></div>
              <div className="grand"><dt>Total</dt><dd>{formatPrice.format(subtotal / 100)}</dd></div>
            </dl>
            {unavailable > 0 ? (
              <p role="alert">Remove the {unavailable === 1 ? "item that is" : "items that are"} no longer available to check out.</p>
            ) : liveCheckout ? (
              <RazorpayCheckout
                productId="cart" productName="Your cart" size="" color=""
                price={subtotal > 0 ? subtotal : undefined}
                amazon={amazon} items={items} inline onPaid={clear}
              />
            ) : (
              <p>Checkout is temporarily unavailable. Please try again shortly.</p>
            )}
            <p className="cart-continue"><Link className="text-link" to="/collections">Continue shopping</Link></p>
          </aside>
        </div>
      )}
    </section>
  );
}
