import { Link, useSearchParams } from "react-router-dom";
import SEO from "@/components/SEO";
import RazorpayCheckout, { type CheckoutLine } from "@/components/RazorpayCheckout";
import { formatPrice, useCatalog } from "@/data/catalog";
import { maxQuantity, useCart, type CartLine } from "@/cart/CartContext";
import { resolveLines } from "@/cart/resolve";
import { useLiveCheckout } from "@/cart/useLiveCheckout";

export default function Checkout() {
  const [params] = useSearchParams();
  const cart = useCart();
  const { products, ready } = useCatalog();

  // "Buy now" checks out just that one item and leaves the cart alone.
  const buyNow: CartLine | null = params.get("sku") && params.get("product")
    ? {
        productId: params.get("product")!, sku: params.get("sku")!, size: params.get("size") ?? "",
        color: params.get("color") ?? "", name: "",
        quantity: Math.min(Math.max(Math.floor(Number(params.get("qty"))) || 1, 1), maxQuantity),
      }
    : null;
  const lines = buyNow ? [buyNow] : cart.lines;
  const rows = resolveLines(lines, products);
  const amazon = rows.some((row) => row.product?.source === "amazon");
  const liveCheckout = useLiveCheckout(amazon);
  const unavailable = rows.filter((row) => !row.available);
  const subtotal = rows.reduce((sum, row) => sum + (row.unit ?? 0) * row.line.quantity, 0);
  const items: CheckoutLine[] = rows.flatMap(({ line, product, variant }) => product ? [{
    productId: line.productId, sku: line.sku, size: line.size, color: line.color,
    quantity: line.quantity, name: product.name, pack: variant?.pack ?? line.pack,
  }] : []);
  const back = buyNow
    ? { to: `/product/${buyNow.productId}?variant=${encodeURIComponent(buyNow.sku)}`, label: "Back to product" }
    : { to: "/cart", label: "Back to cart" };

  const summary = (
    <ul className="checkout-items">
      {rows.map(({ line, product, variant, unit, image }) => {
        const pack = variant?.pack ?? line.pack;
        return (
          <li key={[line.productId, line.sku, line.size, line.color].join("|")}>
            <span className="checkout-thumb">
              {image && <img src={image} alt="" width={64} height={64} />}
              <b aria-label={`Quantity ${line.quantity}`}>{line.quantity}</b>
            </span>
            <span className="checkout-item-text">
              <strong>{product?.name ?? line.name}</strong>
              <small>{line.size} · {line.color}{pack ? ` · Pack of ${pack}` : ""}</small>
            </span>
            <span className="checkout-item-price">{unit === undefined ? "—" : formatPrice.format((unit * line.quantity) / 100)}</span>
          </li>
        );
      })}
    </ul>
  );

  let body;
  if (lines.length === 0) {
    body = (
      <div className="cart-empty">
        <p>There’s nothing to check out yet.</p>
        <Link className="solid" to="/collections">Shop bedding</Link>
      </div>
    );
  } else if (!ready) {
    body = <p aria-live="polite">Loading your order…</p>;
  } else if (unavailable.length > 0) {
    body = (
      <div className="cart-empty">
        <p role="alert">
          {unavailable.length === 1 ? "An item in your order is" : "Some items in your order are"} no longer available.
        </p>
        <Link className="text-link checkout-back" to={back.to}>{back.label}</Link>
      </div>
    );
  } else if (!liveCheckout) {
    body = <p>Checkout is temporarily unavailable. Please try again shortly.</p>;
  } else {
    body = (
      <RazorpayCheckout
        layout="page" summary={summary}
        productId={items[0].productId} productName={items[0].name} size={items[0].size} color={items[0].color}
        price={subtotal} amazon={amazon} items={items}
        onPaid={buyNow ? undefined : cart.clear}
      />
    );
  }

  return (
    <section className="store shop-section checkout-page">
      <SEO title="Checkout | Econest Living" description="Enter your delivery details and pay securely." />
      <Link className="text-link checkout-back" to={back.to}>← {back.label}</Link>
      <h1>Checkout</h1>
      {body}
    </section>
  );
}
