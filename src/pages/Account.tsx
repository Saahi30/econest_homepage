import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { shippingCountries } from "@/data/checkout.mjs";
import { postalAutofill } from "@/utils/postal";

type Address = {
  id: number; label: string; address: string; recipient: string; phone: string; line1: string;
  city: string; region: string; postal_code: string; country: string; is_default: number;
};
type Order = {
  reference: string; status: string; placed_at: string; product: string | null; size: string | null;
  color: string | null; amount: number | null; discount: number; coupon: string | null; tracking: string | null;
};
type Coupon = { code: string; description: string; terms: string; expires_at: number | null; personal?: boolean; used?: boolean };
type AccountData = {
  user: { name: string; email: string; phone: string } | null;
  addresses: Address[];
  orders: Order[];
  coupons: Coupon[];
};
const usd = new Intl.NumberFormat("en-GB", { style: "currency", currency: "USD" });
const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
async function request(route: string, body?: object): Promise<AccountData> {
  const response = await fetch(
    "/api/" + route,
    body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : {},
  );
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}
export default function Account() {
  const [data, setData] = useState<AccountData | null>(null);
  const [register, setRegister] = useState(false);
  const [tab, setTab] = useState("Orders");
  const [editing, setEditing] = useState<Partial<Address> | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function act(route: string, body?: object) {
    setBusy(true);
    setError("");
    try {
      setData(await request(route, body));
      setEditing(null);
      if (route === "logout") {
        setRegister(false);
        setTab("Orders");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void act("account");
  }, []);
  function submit(e: FormEvent<HTMLFormElement>, route: string, extra = {}) {
    e.preventDefault();
    void act(route, {
      ...Object.fromEntries(new FormData(e.currentTarget)),
      ...extra,
    });
  }
  return (
    <section className="account">
      <SEO
        title="My Account | Econest Living"
        description="Manage your Econest Living account, orders and addresses."
      />
      <div className="account-panel">
        <div className="eyebrow">
          <i />
          Customer account
        </div>
        <h1>
          {data?.user
            ? "My account"
            : register
              ? "Create a profile"
              : "Welcome back."}
        </h1>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        {!data ? (
          <p>
            {error ? (
              <button className="outline" onClick={() => act("account")}>
                Try again
              </button>
            ) : (
              "Loading account…"
            )}
          </p>
        ) : !data.user ? (
          <>
            <div className="options">
              {["Sign in", "Create a profile"].map((label, i) => (
                <button
                  key={label}
                  aria-pressed={register === !!i}
                  onClick={() => {
                    setRegister(!!i);
                    setError("");
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <form
              key={String(register)}
              onSubmit={(e) => submit(e, register ? "register" : "login")}
            >
              {register && (
                <label>
                  Name
                  <input
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </label>
              )}
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </label>
              {register && (
                <label>
                  Phone (optional)
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    maxLength={30}
                    placeholder="+1 212 555 0147"
                  />
                </label>
              )}
              <label>
                Password{register ? " (10 characters or more)" : ""}
                <input
                  type="password"
                  name="password"
                  minLength={register ? 10 : 1}
                  maxLength={256}
                  autoComplete={register ? "new-password" : "current-password"}
                  required
                />
              </label>
              <button className="solid" disabled={busy}>
                {register ? "Create profile" : "Sign in"}
              </button>
            </form>
          </>
        ) : (
          <>
            <p>
              {data.user.name} · {data.user.email}
              {data.user.phone ? ` · ${data.user.phone}` : ""}
            </p>
            <div className="options">
              {["Orders", "Addresses", "Coupons", "Profile"].map((t) => (
                <button
                  key={t}
                  aria-pressed={tab === t}
                  onClick={() => {
                    setTab(t);
                    setEditing(null);
                    setError("");
                  }}
                >
                  {t}
                </button>
              ))}
              <button disabled={busy} onClick={() => act("logout", {})}>
                Sign out
              </button>
            </div>
            {tab === "Orders" && (
              <>
                <h2>Your orders</h2>
                {data.orders.length ? (
                  data.orders.map((o) => (
                    <article className="order-card" key={o.reference}>
                      <header>
                        <strong>{o.reference}</strong>
                        <span className="order-status">{o.status}</span>
                      </header>
                      <p>{day(o.placed_at)}</p>
                      {o.product && (
                        <p>
                          {o.product}
                          <br />
                          {o.size} · {o.color}
                        </p>
                      )}
                      {o.amount != null && (
                        <p>
                          {o.discount > 0 && (
                            <>
                              Code {o.coupon}: −{usd.format(o.discount / 100)}
                              <br />
                            </>
                          )}
                          <strong>Total {usd.format(o.amount / 100)}</strong>
                        </p>
                      )}
                      {o.tracking && <p>Tracking: {o.tracking}</p>}
                      {o.amount != null && (
                        <p>
                          <Link className="text-link" to={`/order/${o.reference}`}>
                            View details &amp; track →
                          </Link>
                        </p>
                      )}
                    </article>
                  ))
                ) : (
                  <p>Orders placed while signed in will appear here.</p>
                )}
                <a
                  className="text-link"
                  href="https://www.amazon.com/gp/your-account/order-history"
                  target="_blank"
                  rel="noreferrer"
                >
                  View your orders on Amazon ↗
                </a>
              </>
            )}
            {tab === "Addresses" && (
              <>
                <h2>Address book</h2>
                {!data.addresses.length && (
                  <p>Save a delivery address. We’ll fill it in at checkout.</p>
                )}
                {data.addresses.map((a) => (
                  <div key={a.id}>
                    <address>
                      <strong>
                        {a.label}
                        {a.is_default ? " · Default" : ""}
                      </strong>
                      <br />
                      {a.address.split("\n").map((line, i) => (
                        <span key={i}>
                          {line}
                          <br />
                        </span>
                      ))}
                      {a.phone}
                    </address>
                    <button className="outline" onClick={() => setEditing(a)}>
                      Edit
                    </button>{" "}
                    <button
                      className="outline"
                      disabled={busy}
                      onClick={() => act("remove-address", { id: a.id })}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                {editing ? (
                  <form
                    key={editing.id || "new"}
                    onSubmit={(e) => submit(e, "address", { id: editing.id })}
                    {...postalAutofill({ country: "country", postal: "postal_code", city: "city", region: "region" })}
                  >
                    <label>
                      Address label
                      <input name="label" defaultValue={editing.label} placeholder="Home" maxLength={80} required />
                    </label>
                    <label>
                      Recipient name
                      <input name="recipient" defaultValue={editing.recipient || data.user.name} autoComplete="name" maxLength={100} required />
                    </label>
                    <label>
                      Phone for delivery
                      <input name="phone" type="tel" defaultValue={editing.phone || data.user.phone} autoComplete="tel" maxLength={30} />
                    </label>
                    <label>
                      Country
                      <select name="country" defaultValue={editing.country || "US"} required>
                        {shippingCountries.map(({ code, name }) => (
                          <option key={code} value={code}>{name}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Postal code
                      <input name="postal_code" defaultValue={editing.postal_code} autoComplete="postal-code" maxLength={16} required />
                    </label>
                    <label>
                      Street address and apartment
                      <input name="line1" defaultValue={editing.line1} autoComplete="address-line1" maxLength={200} required />
                    </label>
                    <label>
                      City
                      <input name="city" defaultValue={editing.city} autoComplete="address-level2" maxLength={100} required />
                    </label>
                    <label>
                      State, province or region
                      <input name="region" defaultValue={editing.region} autoComplete="address-level1" maxLength={100} required />
                    </label>
                    <label className="check-row">
                      <input name="is_default" type="checkbox" defaultChecked={!!editing.is_default || !data.addresses.length} />
                      Use as my default address
                    </label>
                    <button className="solid" disabled={busy}>Save address</button>
                    <button type="button" onClick={() => setEditing(null)}>Cancel</button>
                  </form>
                ) : (
                  <button className="solid mt-4" onClick={() => setEditing({})}>
                    Add address
                  </button>
                )}
              </>
            )}
            {tab === "Coupons" && (
              <>
                <h2>Coupon codes</h2>
                {data.coupons.length ? (
                  data.coupons.map((c) => (
                    <article className="order-card" key={c.code} style={c.used ? { opacity: 0.6 } : undefined}>
                      <header>
                        <strong className="coupon-code">{c.code}</strong>
                        {c.used ? (
                          <span className="order-status">Used</span>
                        ) : (
                          <button
                            type="button"
                            className="outline"
                            onClick={() => navigator.clipboard?.writeText(c.code)}
                          >
                            Copy
                          </button>
                        )}
                      </header>
                      <p>
                        <strong>{c.terms}</strong>
                        {c.personal && !c.used && " · one-time use, just for you"}
                      </p>
                      {c.description && c.description !== c.terms && <p>{c.description}</p>}
                      {c.personal && !c.used && <p>Enter it at checkout while signed in to this account.</p>}
                      {c.expires_at && <p>Ends {new Date(c.expires_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>}
                    </article>
                  ))
                ) : (
                  <p>No offers right now. Codes you receive from us can be entered at checkout.</p>
                )}
              </>
            )}
            {tab === "Profile" && (
              <>
                <h2>Your details</h2>
                <form
                  key={data.user.name + data.user.phone}
                  onSubmit={(e) => submit(e, "profile")}
                >
                  <label>
                    Name
                    <input name="name" defaultValue={data.user.name} autoComplete="name" maxLength={100} required />
                  </label>
                  <label>
                    Email
                    <input value={data.user.email} disabled readOnly />
                  </label>
                  <label>
                    Phone
                    <input name="phone" type="tel" defaultValue={data.user.phone} autoComplete="tel" maxLength={30} />
                  </label>
                  <button className="solid" disabled={busy}>Save details</button>
                </form>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
