import { useState } from "react";
import { api, toCents, toDollars, usd } from "./api";
import { Badge, Field, Loading, PageHead, run, useLoad } from "./ui";

type Coupon = {
  code: string; description: string; kind: "percent" | "fixed"; value: number; min_subtotal_cents: number;
  max_uses: number | null; one_per_customer: boolean; starts_at: number | null; expires_at: number | null;
  active: boolean; public: boolean; uses: number; discounted: number; orders: number;
};
type Welcome = { issued: number; redeemed: number; discounted: number };

// Unambiguous characters (no 0/O/1/I) so a code read aloud or from an email can be typed back.
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function generateCode(prefix: string) {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `${prefix.replace(/[^A-Z0-9]/g, "").slice(0, 14) || "ECO"}-${suffix}`;
}

const dateInput = (ms: number | null) => (ms ? new Date(ms - new Date(ms).getTimezoneOffset() * 60000).toISOString().slice(0, 10) : "");
const startOfDay = (d: string) => (d ? new Date(d + "T00:00:00").getTime() : null);
const endOfDay = (d: string) => (d ? new Date(d + "T23:59:59").getTime() : null);

type Draft = {
  code: string; description: string; kind: "percent" | "fixed"; value: string; min: string; maxUses: string;
  onePer: boolean; starts: string; expires: string; active: boolean; isPublic: boolean;
};
const toDraft = (c?: Coupon): Draft => ({
  code: c?.code ?? "", description: c?.description ?? "", kind: c?.kind ?? "percent",
  value: c ? (c.kind === "percent" ? String(c.value) : toDollars(c.value)) : "10",
  min: c?.min_subtotal_cents ? toDollars(c.min_subtotal_cents) : "", maxUses: c?.max_uses ? String(c.max_uses) : "",
  onePer: c?.one_per_customer ?? false, starts: dateInput(c?.starts_at ?? null), expires: dateInput(c?.expires_at ?? null),
  active: c?.active ?? true, isPublic: c?.public ?? false,
});

function status(c: Coupon) {
  const now = Date.now();
  if (!c.active) return <Badge tone="mute">Off</Badge>;
  if (c.expires_at && c.expires_at <= now) return <Badge tone="bad">Expired</Badge>;
  if (c.starts_at && c.starts_at > now) return <Badge tone="info">Scheduled</Badge>;
  if (c.max_uses && c.uses >= c.max_uses) return <Badge tone="warn">Used up</Badge>;
  return <Badge tone="ok">Live</Badge>;
}

function CouponForm({ coupon, onDone, onCancel }: { coupon?: Coupon; onDone: () => Promise<void>; onCancel: () => void }) {
  const [d, setD] = useState(toDraft(coupon));
  const [busy, setBusy] = useState(false);
  const set = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const save = async () => {
    const value = d.kind === "percent" ? Number(d.value) : toCents(d.value);
    const min = d.min.trim() ? toCents(d.min) : 0;
    if (value === undefined || min === undefined) return run(async () => { throw new Error("Check the amount and minimum order."); });
    setBusy(true);
    const ok = await run(
      () => api("admin/coupon", {
        create: !coupon, code: d.code, description: d.description, kind: d.kind, value, min_subtotal_cents: min,
        max_uses: d.maxUses.trim() ? Number(d.maxUses) : null, one_per_customer: d.onePer,
        starts_at: startOfDay(d.starts), expires_at: endOfDay(d.expires), active: d.active, public: d.isPublic,
      }),
      coupon ? "Coupon saved" : "Coupon created",
    );
    setBusy(false);
    if (ok) await onDone();
  };
  return (
    <section className="card">
      <h2>{coupon ? `Edit ${coupon.code}` : "New coupon"}</h2>
      <div className="form-grid">
        <Field label="Code" hint={coupon ? "What shoppers type. Not case sensitive." : "Type your own, or press Generate. Anything you’ve typed becomes the prefix, e.g. DIWALI → DIWALI-K7QP2M."}>
          <span className="input-row">
            <input value={d.code} disabled={!!coupon} onChange={(e) => set({ code: e.target.value.toUpperCase() })} placeholder="WELCOME10" maxLength={32} />
            {!coupon && <button type="button" className="btn small" onClick={() => set({ code: generateCode(d.code.replace(/-[A-Z0-9]{6}$/, "")) })}>Generate</button>}
          </span>
        </Field>
        <Field label="Description" hint="Shown to customers if the coupon is public.">
          <input value={d.description} onChange={(e) => set({ description: e.target.value })} maxLength={200} />
        </Field>
        <Field label="Discount type">
          <select value={d.kind} onChange={(e) => set({ kind: e.target.value as Draft["kind"], value: e.target.value === "percent" ? "10" : "10.00" })}>
            <option value="percent">Percent off</option>
            <option value="fixed">Fixed amount off (USD)</option>
          </select>
        </Field>
        <Field label={d.kind === "percent" ? "Percent off (1–100)" : "Amount off (USD)"}>
          <input inputMode="decimal" value={d.value} onChange={(e) => set({ value: e.target.value })} />
        </Field>
        <Field label="Minimum order (USD)" hint="Leave blank for none."><input inputMode="decimal" value={d.min} onChange={(e) => set({ min: e.target.value })} /></Field>
        <Field label="Total uses allowed" hint="Leave blank for unlimited."><input inputMode="numeric" value={d.maxUses} onChange={(e) => set({ maxUses: e.target.value })} /></Field>
        <Field label="Starts"><input type="date" value={d.starts} onChange={(e) => set({ starts: e.target.value })} /></Field>
        <Field label="Ends (end of day)"><input type="date" value={d.expires} onChange={(e) => set({ expires: e.target.value })} /></Field>
      </div>
      <div className="form-foot">
        <label className="check"><input type="checkbox" checked={d.active} onChange={(e) => set({ active: e.target.checked })} />Active</label>
        <label className="check"><input type="checkbox" checked={d.onePer} onChange={(e) => set({ onePer: e.target.checked })} />One use per customer</label>
        <label className="check"><input type="checkbox" checked={d.isPublic} onChange={(e) => set({ isPublic: e.target.checked })} />Show in customers’ accounts</label>
        <span className="grow" />
        <button className="btn" onClick={onCancel}>Cancel</button>
        <button className="btn primary" disabled={busy || !d.code.trim()} onClick={save}>{busy ? "Saving…" : "Save coupon"}</button>
      </div>
    </section>
  );
}

export default function Coupons() {
  const { data, error, reload } = useLoad<{ coupons: Coupon[]; welcome: Welcome }>("admin/coupons");
  const [editing, setEditing] = useState<Coupon | "new" | null>(null);
  if (!data) return <Loading error={error} retry={reload} />;
  const done = async () => { setEditing(null); await reload(); };
  const remove = async (c: Coupon) => {
    if (confirm(`Delete ${c.code}?`) && (await run(() => api("admin/coupon/delete", { code: c.code }), "Coupon deleted"))) await reload();
  };
  return (
    <>
      <PageHead title="Coupons" sub="Discount codes shoppers enter at checkout. The server recalculates every discount, so a code can’t be faked.">
        {!editing && <button className="btn primary" onClick={() => setEditing("new")}>New coupon</button>}
      </PageHead>
      {editing && <CouponForm key={editing === "new" ? "new" : editing.code} coupon={editing === "new" ? undefined : editing} onDone={done} onCancel={() => setEditing(null)} />}
      <p className="muted small">
        Welcome offer: every new account gets its own one-time 11% code, shown in their account and emailed to them.
        {" "}{data.welcome.issued} issued · {data.welcome.redeemed} redeemed · {usd(data.welcome.discounted)} given away.
      </p>
      <div className="card flush">
        <table className="tbl hover">
          <thead><tr><th>Code</th><th>Discount</th><th>Status</th><th>Rules</th><th className="num">Used</th><th className="num">Given away</th><th></th></tr></thead>
          <tbody>
            {data.coupons.map((c) => (
              <tr key={c.code} onClick={() => setEditing(c)}>
                <td><code>{c.code}</code>{c.public && <small className="block">Shown to customers</small>}</td>
                <td>{c.kind === "percent" ? `${c.value}% off` : `${usd(c.value)} off`}</td>
                <td>{status(c)}</td>
                <td><small>
                  {[c.min_subtotal_cents ? `min ${usd(c.min_subtotal_cents)}` : "", c.one_per_customer ? "once per customer" : "", c.expires_at ? `ends ${new Date(c.expires_at).toLocaleDateString("en-GB")}` : ""].filter(Boolean).join(" · ") || "No limits"}
                </small></td>
                <td className="num">{c.uses}{c.max_uses ? ` / ${c.max_uses}` : ""}</td>
                <td className="num">{usd(c.discounted)}</td>
                <td className="actions" onClick={(e) => e.stopPropagation()}>
                  <button className="btn small ghost" disabled={c.orders > 0} title={c.orders > 0 ? "Used on orders. Switch it off instead." : "Delete"} onClick={() => remove(c)} aria-label={`Delete ${c.code}`}>✕</button>
                </td>
              </tr>
            ))}
            {data.coupons.length === 0 && <tr><td colSpan={7} className="muted pad">No coupons yet. Create one to offer a discount.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
