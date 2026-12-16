import { usd, when } from "./api";
import { Loading, PageHead, useLoad } from "./ui";

type Response = {
  customers: { id: number; name: string; email: string; orders: number; spent: number; last_order: number | null; addresses: number }[];
  guestBuyers: number;
};

export default function Customers() {
  const { data, error, reload } = useLoad<Response>("admin/customers");
  if (!data) return <Loading error={error} retry={reload} />;
  return (
    <>
      <PageHead title="Customers" sub={`${data.customers.length} customer account${data.customers.length === 1 ? "" : "s"}. ${data.guestBuyers} more bought as guests; find them under Orders.`} />
      <div className="card flush">
        <table className="tbl">
          <thead><tr><th>Name</th><th>Email</th><th className="num">Paid orders</th><th className="num">Spent</th><th>Last order</th><th className="num">Addresses</th></tr></thead>
          <tbody>
            {data.customers.map((c) => (
              <tr key={c.id}>
                <td><b>{c.name}</b></td>
                <td><a href={`mailto:${c.email}`}>{c.email}</a></td>
                <td className="num">{c.orders}</td>
                <td className="num">{usd(c.spent)}</td>
                <td>{when(c.last_order)}</td>
                <td className="num">{c.addresses}</td>
              </tr>
            ))}
            {data.customers.length === 0 && <tr><td colSpan={6} className="muted pad">No customer accounts yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
