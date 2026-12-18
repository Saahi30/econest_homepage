import { useEffect, useState } from "react";
import { api, fulfillmentLabels, mcfLabels, shortWhen, usd, when, type AdminOrder } from "./api";
import { Badge, fulfillmentTone, Loading, notify, PageHead, run, useLoad } from "./ui";

type Mcf = { enabled: boolean; mode: "sandbox" | "live" | null };
type Response = { counts: Record<string, number>; orders: AdminOrder[]; mcf: Mcf };
const mcfTone = (o: AdminOrder) =>
  o.mcf_status === "failed" ? "bad" : o.mcf_status === "shipped" ? "ok" : o.mcf_mode === "sandbox" || o.mcf_status === "cancelled" ? "mute" : "info";
const tabs = ["all", "unpaid", "new", "processing", "shipped", "delivered", "cancelled", "refunded"];
const tabLabel = (t: string) => (t === "all" ? "All" : t === "unpaid" ? "Unpaid" : fulfillmentLabels[t]);

function address(o: AdminOrder) {
  const s = o.shipping;
  return [s.name, s.address, [s.city, s.region, s.postalCode].filter(Boolean).join(", "), s.country].filter(Boolean).join("\n");
}

function Detail({ order, mcf, onSaved, onClose }: { order: AdminOrder; mcf: Mcf; onSaved: () => Promise<void>; onClose: () => void }) {
  const [state, setState] = useState(order.fulfillment);
  const [tracking, setTracking] = useState(order.tracking);
  const [note, setNote] = useState(order.admin_note);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setState(order.fulfillment);
    setTracking(order.tracking);
    setNote(order.admin_note);
  }, [order]);
  const dirty = state !== order.fulfillment || tracking !== order.tracking || note !== order.admin_note;
  const save = async () => {
    setBusy(true);
    let warning = "";
    const ok = await run(async () => {
      const result = await api<{ warning?: string }>("admin/order", { reference: order.reference, fulfillment: state, tracking, admin_note: note });
      warning = result.warning ?? "";
    }, "Order updated");
    if (warning) notify(warning, true);
    if (ok) await onSaved();
    setBusy(false);
  };
  const sendToAmazon = async () => {
    setBusy(true);
    const ok = await run(() => api("admin/order/mcf", { reference: order.reference }), "Sent to Amazon MCF");
    await onSaved();
    setBusy(false);
    void ok;
  };
  const canSend = mcf.enabled && order.paid && !["cancelled", "refunded"].includes(order.fulfillment) &&
    !(["submitted", "shipped"].includes(order.mcf_status) && order.mcf_mode === mcf.mode);
  const s = order.shipping;
  return (
    <aside className="card detail-panel" aria-label={`Order ${order.reference}`}>
      <div className="card-head row">
        <div>
          <h2>{order.reference}</h2>
          <p className="muted">Placed {when(order.placed_at)}</p>
        </div>
        <button className="btn small ghost" onClick={onClose} aria-label="Close order">✕</button>
      </div>
      <dl className="kv">
        <dt>{order.items.length > 1 ? "Items" : "Item"}</dt>
        <dd>
          {order.items.map((item) => (
            <div key={item.line}>
              {item.quantity > 1 && <>{item.quantity} × </>}{item.name ?? order.product_id}
              <small className="block">{item.size} / {item.color}{item.sku && <> · <code>{item.sku}</code></>}</small>
            </div>
          ))}
        </dd>
        <dt>Total</dt>
        <dd>
          {usd(order.amount)} {order.currency}
          {order.coupon_code && <small className="block">Code <code>{order.coupon_code}</code> took off {usd(order.discount_cents)}</small>}
        </dd>
        <dt>Payment</dt>
        <dd>
          {order.paid ? <Badge tone="ok">Paid {when(order.paid_at)}</Badge> : <Badge tone="warn">{order.paymentState}</Badge>}
          {order.razorpay_payment_id && <small className="block">Razorpay <code>{order.razorpay_payment_id}</code></small>}
          <small className="block">Order <code>{order.razorpay_order_id}</code></small>
        </dd>
        <dt>Customer</dt>
        <dd>{s.name}<small className="block"><a href={`mailto:${s.email}`}>{s.email}</a> · {s.phone}</small>
          <small className="block">{order.user_id ? `Account: ${order.account_email}` : "Guest checkout"}</small></dd>
        <dt>Ship to</dt>
        <dd>
          <pre className="addr">{address(order)}</pre>
          <button className="btn small" onClick={() => navigator.clipboard?.writeText(address(order)).then(() => run(async () => {}, "Address copied"))}>Copy address</button>
        </dd>
      </dl>
      {mcf.enabled && (
        <>
          <h3>Amazon MCF</h3>
          <p>
            {order.mcf_status ? <Badge tone={mcfTone(order)}>{mcfLabels[order.mcf_status] ?? order.mcf_status}</Badge> : <Badge tone="mute">Not sent</Badge>}
            {order.mcf_mode === "sandbox" && <> <Badge tone="warn">Sandbox: nothing will ship</Badge></>}
          </p>
          {order.mcf_error && <p className="muted small">{order.mcf_error}</p>}
          {order.mcf_submitted_at && <p className="muted small">Sent {when(order.mcf_submitted_at)}</p>}
          {canSend && (
            <div className="form-foot">
              <button className="btn small" disabled={busy} onClick={sendToAmazon}>
                {order.mcf_status === "failed" || order.mcf_status === "cancelled" ? "Retry Amazon MCF" : mcf.mode === "live" && order.mcf_mode === "sandbox" ? "Send to Amazon (live)" : "Send to Amazon MCF"}
              </button>
            </div>
          )}
        </>
      )}
      <h3>Fulfilment</h3>
      {!order.paid && <p className="muted">Payment isn’t confirmed yet. Fulfilment unlocks once Razorpay confirms the payment.</p>}
      <div className="form-grid one">
        <label className="field"><span>Status</span>
          <select value={state} onChange={(e) => setState(e.target.value)}>
            {Object.entries(fulfillmentLabels).map(([k, v]) => (
              <option key={k} value={k} disabled={!order.paid && k !== "new" && k !== "cancelled"}>{v}</option>
            ))}
          </select>
        </label>
        <label className="field"><span>Tracking number</span><input value={tracking} onChange={(e) => setTracking(e.target.value)} maxLength={120} /></label>
        <label className="field"><span>Internal note</span><textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} maxLength={1000} placeholder="Only visible to admins" /></label>
      </div>
      <p className="muted small">Refunds are issued in the Razorpay dashboard. Mark the order Refunded here so revenue stays accurate.</p>
      <div className="form-foot"><span className="grow" /><button className="btn primary" disabled={!dirty || busy} onClick={save}>{busy ? "Saving…" : "Save changes"}</button></div>
    </aside>
  );
}

export default function Orders() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const { data, error, reload } = useLoad<Response>(`admin/orders?filter=${filter}&q=${encodeURIComponent(term)}`);
  useEffect(() => {
    const t = setTimeout(() => setTerm(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);
  const selected = data?.orders.find((o) => o.reference === open);

  return (
    <>
      <PageHead title="Orders" sub="Direct checkout orders. Amazon orders are managed in Seller Central." />
      <div className="toolbar">
        <div className="tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={filter === t} onClick={() => setFilter(t)}>
              {tabLabel(t)}{data && <span>{data.counts[t] ?? 0}</span>}
            </button>
          ))}
        </div>
        <input className="search" type="search" placeholder="Search name, email, reference, tracking…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search orders" />
      </div>
      {!data ? <Loading error={error} retry={reload} /> : (
        <div className={selected ? "split" : ""}>
          <div className="card flush">
            <table className="tbl hover">
              <thead><tr><th>Placed</th><th>Order</th><th>Customer</th><th>Item</th><th className="num">Total</th><th>Status</th></tr></thead>
              <tbody>
                {data.orders.map((o) => (
                  <tr key={o.reference} className={o.reference === open ? "selected" : ""} onClick={() => setOpen(o.reference)}>
                    <td className="nowrap">{shortWhen(o.placed_at)}</td>
                    <td><button className="linkish" onClick={() => setOpen(o.reference)}><code>{o.reference}</code></button></td>
                    <td>{o.shipping.name}<small className="block">{o.shipping.email}</small></td>
                    <td>
                      {o.items.length > 1
                        ? <>{o.items.reduce((n, i) => n + i.quantity, 0)} items<small className="block">{o.items[0].name ?? o.product_id} + {o.items.length - 1} more</small></>
                        : <>{o.items[0].quantity > 1 && <>{o.items[0].quantity} × </>}{o.product_name ?? o.product_id}<small className="block">{o.size} / {o.color}</small></>}
                    </td>
                    <td className="num">{usd(o.amount)}</td>
                    <td>
                      {o.paid ? <Badge tone={fulfillmentTone(o.fulfillment)}>{fulfillmentLabels[o.fulfillment]}</Badge> : <Badge tone="mute">{o.paymentState}</Badge>}
                      {o.mcf_status && <small className="block">Amazon: {mcfLabels[o.mcf_status] ?? o.mcf_status}{o.mcf_mode === "sandbox" ? " (sandbox)" : ""}</small>}
                    </td>
                  </tr>
                ))}
                {data.orders.length === 0 && <tr><td colSpan={6} className="muted pad">{term ? "No orders match that search." : "No orders here yet."}</td></tr>}
              </tbody>
            </table>
            {data.orders.length === 200 && <p className="muted pad">Showing the 200 most recent. Use search to find older orders.</p>}
          </div>
          {selected && <Detail order={selected} mcf={data.mcf} onSaved={reload} onClose={() => setOpen(null)} />}
        </div>
      )}
    </>
  );
}
