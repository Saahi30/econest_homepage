import { Link } from "react-router-dom";
import { fulfillmentLabels, shortDate, usd, when } from "./api";
import { Badge, fulfillmentTone, Loading, PageHead, useLoad } from "./ui";

type Summary = {
  allTime: { orders: number; revenue: number };
  last30: { orders: number; revenue: number };
  toShip: number;
  awaitingPayment: number;
  customers: number;
  lowStock: { sku: string; product_id: string; size: string; color: string; stock: number; product: string }[];
  series: { day: string; orders: number; revenue: number }[];
  top: { product: string | null; product_id: string; size: string; color: string; units: number; revenue: number }[];
  recent: { reference: string; product_id: string; size: string; color: string; amount: number; placed_at: number; paid: boolean; fulfillment: string; customer: { name: string } }[];
  catalog: { products: number; activeProducts: number; skus: number; activeSkus: number };
};

function Bars({ series }: { series: Summary["series"] }) {
  const max = Math.max(...series.map((d) => d.revenue), 1);
  const w = 100 / series.length;
  return (
    <svg className="bars" viewBox="0 0 100 40" preserveAspectRatio="none" role="img"
      aria-label={`Daily revenue for the last 14 days. Total ${usd(series.reduce((s, d) => s + d.revenue, 0))}.`}>
      {series.map((d, i) => (
        <g key={d.day}>
          <title>{`${shortDate(Date.parse(d.day))}: ${usd(d.revenue)} from ${d.orders} order${d.orders === 1 ? "" : "s"}`}</title>
          <rect x={i * w + w * 0.15} y={40 - (d.revenue / max) * 38} width={w * 0.7} height={Math.max((d.revenue / max) * 38, d.revenue ? 0.6 : 0.3)} rx="0.6" />
        </g>
      ))}
    </svg>
  );
}

export default function Dashboard() {
  const { data, error, reload } = useLoad<Summary>("admin/summary");
  if (!data) return <Loading error={error} retry={reload} />;
  const stats: [string, string, string?][] = [
    ["Revenue, 30 days", usd(data.last30.revenue), `${data.last30.orders} paid order${data.last30.orders === 1 ? "" : "s"}`],
    ["To ship", String(data.toShip), "paid, not yet shipped"],
    ["Awaiting payment", String(data.awaitingPayment), "started in the last 7 days"],
    ["All-time revenue", usd(data.allTime.revenue), `${data.allTime.orders} orders, excl. cancelled & refunded`],
    ["Customer accounts", String(data.customers)],
    ["Live SKUs", `${data.catalog.activeSkus}`, `${data.catalog.activeProducts} of ${data.catalog.products} products live`],
  ];
  return (
    <>
      <PageHead title="Dashboard" sub="Orders and catalogue at a glance. Revenue is in USD." />
      <div className="stats">
        {stats.map(([label, value, note]) => (
          <div className="stat" key={label}>
            <span>{label}</span>
            <b>{value}</b>
            {note && <small>{note}</small>}
          </div>
        ))}
      </div>
      <div className="grid-2">
        <section className="card">
          <h2>Revenue, last 14 days</h2>
          <Bars series={data.series} />
          <div className="axis"><span>{shortDate(Date.parse(data.series[0].day))}</span><span>Today</span></div>
        </section>
        <section className="card">
          <h2>Needs attention</h2>
          {data.toShip === 0 && data.lowStock.length === 0 ? (
            <p className="muted">Nothing waiting. All paid orders are shipped and stock levels are healthy.</p>
          ) : (
            <ul className="plain">
              {data.toShip > 0 && <li><Link to="/admin/orders">{data.toShip} paid order{data.toShip === 1 ? "" : "s"} to fulfil →</Link></li>}
              {data.lowStock.map((v) => (
                <li key={v.sku}>
                  <Link to={`/admin/products/${v.product_id}`}>
                    <b>{v.stock === 0 ? "Out of stock" : `${v.stock} left`}</b> · {v.product}, {v.size} / {v.color} <code>{v.sku}</code>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <div className="grid-2">
        <section className="card">
          <h2>Best sellers</h2>
          {data.top.length === 0 ? <p className="muted">No paid orders yet.</p> : (
            <table className="tbl"><tbody>
              {data.top.map((t) => (
                <tr key={t.product_id + t.size + t.color}>
                  <td>{t.product ?? t.product_id}<small className="block">{t.size} / {t.color}</small></td>
                  <td className="num">{t.units} sold</td><td className="num">{usd(t.revenue)}</td>
                </tr>
              ))}
            </tbody></table>
          )}
        </section>
        <section className="card">
          <h2>Recent orders <Link to="/admin/orders" className="more">All orders →</Link></h2>
          {data.recent.length === 0 ? <p className="muted">No orders yet.</p> : (
            <table className="tbl"><tbody>
              {data.recent.map((o) => (
                <tr key={o.reference}>
                  <td>{o.customer.name || "Guest"}<small className="block">{when(o.placed_at)}</small></td>
                  <td>{o.paid ? <Badge tone={fulfillmentTone(o.fulfillment)}>{fulfillmentLabels[o.fulfillment]}</Badge> : <Badge tone="mute">Unpaid</Badge>}</td>
                  <td className="num">{usd(o.amount)}</td>
                </tr>
              ))}
            </tbody></table>
          )}
        </section>
      </div>
    </>
  );
}
