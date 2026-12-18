import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import SEO from "@/components/SEO";

type Step = { key: string; label: string; note: string; at: number | null; done: boolean; current: boolean };
type OrderView = {
  reference: string;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded";
  headline: string;
  placedAt: number;
  estimatedDelivery: string | null;
  steps: Step[];
  tracking: { number: string; carrier: string; url: string } | null;
  item: { name: string; size: string; color: string; image: string | null };
  items: { name: string; size: string; color: string; quantity: number; unitPrice: number; image: string | null }[];
  totals: { currency: string; subtotal: number; discount: number; coupon: string | null; total: number };
  shipping: { name: string; address: string; city: string; region: string; postalCode: string; country: string };
  email: string;
};
type Lookup = { reference: string; email?: string };

const money = (cents: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
const longDay = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
const stamp = (ms: number) =>
  new Date(ms).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

async function fetchOrder(body: object): Promise<OrderView> {
  const response = await fetch("/api/order-status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw Object.assign(new Error(data?.error || "Your order is unavailable. Please try again."), { status: response.status });
  return data as OrderView;
}

function LookupForm({ initial, error, busy, onSubmit }: { initial: Lookup | null; error: string; busy: boolean; onSubmit: (l: Lookup) => void }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSubmit({ reference: String(form.get("reference")).trim().toUpperCase(), email: String(form.get("email")).trim() });
  }
  return (
    <form className="order-lookup" onSubmit={submit}>
      <label>
        Order number
        <input name="reference" defaultValue={initial?.reference ?? ""} placeholder="ECO-…" maxLength={40} autoCapitalize="characters" spellCheck={false} required />
      </label>
      <label>
        Email used at checkout
        <input name="email" type="email" defaultValue={initial?.email ?? ""} maxLength={254} autoComplete="email" required />
      </label>
      {error && <p role="alert" className="order-error">{error}</p>}
      <button className="solid" disabled={busy}>{busy ? "Looking…" : "Track my order"}</button>
    </form>
  );
}

export default function OrderStatus() {
  const { reference: routeRef } = useParams();
  const [params] = useSearchParams();
  const location = useLocation();
  const state = (location.state ?? {}) as { justPlaced?: boolean; email?: string };
  const token = params.get("t") ?? "";

  const [lookup, setLookup] = useState<Lookup | null>(routeRef ? { reference: routeRef, email: state.email } : null);
  const [order, setOrder] = useState<OrderView | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (target: Lookup, quiet = false) => {
    if (!quiet) setBusy(true);
    try {
      setOrder(await fetchOrder({ reference: target.reference, token: token || undefined, email: target.email || undefined }));
      setError("");
    } catch (e) {
      if (!quiet) {
        setOrder(null);
        setError(e instanceof Error ? e.message : "Your order is unavailable.");
      }
    } finally {
      if (!quiet) setBusy(false);
    }
  }, [token]);

  // Opening an order link, or arriving from checkout, loads it straight away.
  useEffect(() => {
    if (routeRef) {
      const target = { reference: routeRef, email: state.email };
      setLookup(target);
      void load(target);
    } else {
      setOrder(null);
      setError("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeRef, load]);

  // Opening the page asks the server (and, for shipped orders, Amazon) for the latest. After that it only refreshes
  // when the shopper comes back to the tab or presses Refresh, apart from a quick poll while payment is confirming.
  useEffect(() => {
    if (!lookup || !order) return;
    const timer = order.status === "pending" ? setInterval(() => void load(lookup, true), 8000) : undefined;
    const onFocus = () => void load(lookup, true);
    window.addEventListener("focus", onFocus);
    return () => {
      if (timer) clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [lookup, order?.status, load]); // eslint-disable-line react-hooks/exhaustive-deps

  const justPlaced = !!state.justPlaced && order?.status !== "cancelled" && order?.status !== "refunded";
  const first = order?.shipping.name.trim().split(/\s+/)[0];
  const done = order?.status === "delivered";
  const stopped = order?.status === "cancelled" || order?.status === "refunded";

  return (
    <section className="order-page">
      <SEO title="Your order | Econest Living" description="Track your Econest Living order." noindex />

      {!order && (
        <div className="order-card-wide order-lookup-card">
          <div className="eyebrow"><i />Track your order</div>
          <h1>Where’s my order?</h1>
          <p>Enter your order number and the email you used at checkout. You’ll find both in your confirmation email.</p>
          <LookupForm
            initial={lookup}
            error={error}
            busy={busy}
            onSubmit={(next) => {
              setLookup(next);
              void load(next);
            }}
          />
          <p className="order-fine">
            Have an account? <Link className="text-link" to="/account">Sign in</Link> to see all your orders.
          </p>
        </div>
      )}

      {order && (
        <div className="order-card-wide">
          <header className="order-hero">
            {justPlaced ? (
              <>
                <div className="order-check" aria-hidden="true">✓</div>
                <div className="eyebrow"><i />Order placed successfully</div>
                <h1>Thank you{first ? `, ${first}` : ""}.</h1>
                <p>
                  Your order is confirmed and your payment has been received. We’ve emailed a confirmation to{" "}
                  <strong>{order.email}</strong>.
                </p>
              </>
            ) : (
              <>
                <div className="eyebrow"><i />Order {order.reference}</div>
                <h1>{order.headline}</h1>
                <p>Placed {stamp(order.placedAt)}</p>
              </>
            )}
          </header>

          {justPlaced && <p className="order-ref">Order number <strong>{order.reference}</strong></p>}

          {order.estimatedDelivery && !done && (
            <div className="order-estimate">
              <span>Estimated delivery</span>
              <strong>{longDay(order.estimatedDelivery)}</strong>
              <small>Free shipping · about 7 business days from your order</small>
            </div>
          )}

          <ol className="order-steps" aria-label="Order progress">
            {order.steps.map((step) => (
              <li key={step.key} className={`${step.done ? "done" : ""} ${step.current ? "current" : ""} ${stopped && step.current ? "stopped" : ""}`}>
                <i aria-hidden="true">{step.done ? "✓" : ""}</i>
                <div>
                  <strong>{step.label}</strong>
                  {step.note && <p>{step.note}</p>}
                  {step.at && <time>{stamp(step.at)}</time>}
                </div>
              </li>
            ))}
          </ol>

          {order.tracking && (
            <div className="order-track">
              <span>Tracking{order.tracking.carrier ? ` · ${order.tracking.carrier}` : ""}</span>
              <strong>{order.tracking.number}</strong>
              {order.tracking.url && (
                <a className="solid" href={order.tracking.url} target="_blank" rel="noreferrer">Track package ↗</a>
              )}
            </div>
          )}

          <div className="order-grid">
            <section>
              <h2>{order.items.length > 1 || order.items[0].quantity > 1 ? "Your items" : "Your item"}</h2>
              {order.items.map((item, index) => (
                <div className="order-item" key={index}>
                  {item.image && <img src={item.image} alt="" width={84} height={84} />}
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.size} · {item.color} · Qty {item.quantity}</p>
                  </div>
                </div>
              ))}
              <dl className="order-totals">
                <div><dt>Subtotal</dt><dd>{money(order.totals.subtotal, order.totals.currency)}</dd></div>
                {order.totals.discount > 0 && (
                  <div><dt>Discount{order.totals.coupon ? ` (${order.totals.coupon})` : ""}</dt><dd>−{money(order.totals.discount, order.totals.currency)}</dd></div>
                )}
                <div><dt>Shipping</dt><dd>Free</dd></div>
                <div className="grand"><dt>Total</dt><dd>{money(order.totals.total, order.totals.currency)}</dd></div>
              </dl>
            </section>
            <section>
              <h2>Delivering to</h2>
              <address>
                {order.shipping.name}<br />
                {order.shipping.address}<br />
                {[order.shipping.city, order.shipping.region, order.shipping.postalCode].filter(Boolean).join(", ")}<br />
                {order.shipping.country}
              </address>
              <h2>Order details</h2>
              <p className="order-meta">
                {order.reference}<br />
                Placed {stamp(order.placedAt)}<br />
                Receipt sent to {order.email}
              </p>
            </section>
          </div>

          <footer className="order-actions">
            {lookup && order.status !== "delivered" && order.status !== "cancelled" && order.status !== "refunded" && (
              <button className="outline" disabled={busy} onClick={() => void load(lookup)}>{busy ? "Checking…" : "Refresh status"}</button>
            )}
            <button className="outline" onClick={() => window.print()}>Print receipt</button>
            <a className="outline" href={`mailto:Econestexport@gmail.com?subject=${encodeURIComponent(`Order ${order.reference}`)}`}>
              Need help? Email us
            </a>
            <Link className="solid" to="/collections">Continue shopping</Link>
          </footer>
        </div>
      )}
    </section>
  );
}
