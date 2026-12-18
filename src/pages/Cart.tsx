import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { formatPrice, useCatalog } from "@/data/catalog";
import { lineKey, maxQuantity, useCart } from "@/cart/CartContext";
import { resolveLines } from "@/cart/resolve";
import { useLiveCheckout } from "@/cart/useLiveCheckout";

export default function Cart() {
  const { lines, count, setQuantity, remove } = useCart();
  const { products, ready } = useCatalog();

  const rows = resolveLines(lines, products);
  const unavailable = ready ? rows.filter((row) => !row.available).length : 0;
  const subtotal = rows.reduce((sum, row) => sum + (row.unit ?? 0) * row.line.quantity, 0);
  const amazon = rows.some((row) => row.product?.source === "amazon");
  const liveCheckout = useLiveCheckout(amazon);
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
            {rows.map(({ line, product, unit, image, available }) => {
              const key = lineKey(line);
              const name = product?.name ?? line.name;
              const link = `/product/${line.productId}?variant=${encodeURIComponent(line.sku)}`;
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
              <Link className="solid cart-checkout" to="/checkout">Checkout · {formatPrice.format(subtotal / 100)}</Link>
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
