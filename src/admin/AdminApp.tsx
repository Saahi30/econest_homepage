import { useEffect, useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { NavLink, Route, Routes } from "react-router-dom";
import { api, message, onSessionExpired } from "./api";
import { ToastHost } from "./ui";
import Dashboard from "./Dashboard";
import { ProductEditor, ProductList } from "./Products";
import Orders from "./Orders";
import Customers from "./Customers";
import Colors from "./Colors";
import Coupons from "./Coupons";
import "./admin.css";

type Session = { user: { name: string; email: string; admin: boolean } | null };

function SignIn({ onDone, denied }: { onDone: () => void; denied?: string }) {
  const [error, setError] = useState(denied ?? "");
  const [busy, setBusy] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    try {
      await api("login", form);
      onDone();
    } catch (e) {
      setError(message(e));
    }
    setBusy(false);
  };
  return (
    <main className="adm login">
      <form onSubmit={submit}>
        <p className="brand">Econest Living</p>
        <h1>Admin sign in</h1>
        <label className="field"><span>Email</span><input name="email" type="email" autoComplete="username" required autoFocus /></label>
        <label className="field"><span>Password</span><input name="password" type="password" autoComplete="current-password" required /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}

const nav = [
  ["/admin", "Dashboard", true],
  ["/admin/orders", "Orders", false],
  ["/admin/products", "Products & SKUs", false],
  ["/admin/colors", "Colours", false],
  ["/admin/coupons", "Coupons", false],
  ["/admin/customers", "Customers", false],
] as const;

export default function AdminApp() {
  const [session, setSession] = useState<Session | "loading">("loading");
  const refresh = () => api<Session>("account").then(setSession, () => setSession({ user: null }));
  useEffect(() => {
    void refresh();
    return onSessionExpired(() => setSession({ user: null }));
  }, []);

  const head = <Helmet><title>Admin | Econest Living</title><meta name="robots" content="noindex,nofollow" /></Helmet>;
  if (session === "loading")
    return <>{head}<main className="adm login"><p>Loading…</p></main></>;
  if (!session.user) return <>{head}<SignIn onDone={refresh} /></>;
  if (!session.user.admin)
    return (
      <>
        {head}
        <main className="adm login">
          <div className="card">
            <h1>No admin access</h1>
            <p>{session.user.email} is a customer account. Ask the store owner to grant admin access.</p>
            <button className="btn" onClick={() => api("logout", {}).then(refresh)}>Sign out</button>
          </div>
        </main>
      </>
    );

  return (
    <div className="adm shell">
      {head}
      <aside className="side">
        <p className="brand">Econest Living<small>Admin</small></p>
        <nav aria-label="Admin">
          {nav.map(([to, label, end]) => (
            <NavLink key={to} to={to} end={end}>{label}</NavLink>
          ))}
        </nav>
        <div className="side-foot">
          <a href="/" target="_blank" rel="noreferrer">View storefront ↗</a>
          <span>{session.user.email}</span>
          <button onClick={() => api("logout", {}).then(refresh)}>Sign out</button>
        </div>
      </aside>
      <main className="content">
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/:id" element={<ProductEditor />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="colors" element={<Colors />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="*" element={<div className="empty"><p>Page not found.</p></div>} />
        </Routes>
      </main>
      <ToastHost />
    </div>
  );
}
