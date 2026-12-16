import { useCallback, useEffect, useState, type ReactNode } from "react";
import { api, message, uploadImage } from "./api";

// ---------- toasts ----------
type Toast = { id: number; text: string; bad: boolean };
const listeners = new Set<(t: Toast) => void>();
let toastId = 0;
export const notify = (text: string, bad = false) =>
  listeners.forEach((fn) => fn({ id: ++toastId, text, bad }));

export function ToastHost() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  useEffect(() => {
    const add = (t: Toast) => {
      setToasts((list) => [...list.slice(-3), t]);
      setTimeout(() => setToasts((list) => list.filter((x) => x.id !== t.id)), t.bad ? 7000 : 3500);
    };
    listeners.add(add);
    return () => void listeners.delete(add);
  }, []);
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={t.bad ? "toast bad" : "toast"}>{t.text}</div>
      ))}
    </div>
  );
}

/** Runs an admin action, reporting success or the server's error as a toast. Returns true on success. */
export async function run(action: () => Promise<unknown>, success?: string): Promise<boolean> {
  try {
    await action();
    if (success) notify(success);
    return true;
  } catch (error) {
    notify(message(error), true);
    return false;
  }
}

// ---------- data loading ----------
export function useLoad<T>(route: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const reload = useCallback(async () => {
    try {
      setData(await api<T>(route));
      setError("");
    } catch (e) {
      setError(message(e));
    }
  }, [route]);
  useEffect(() => void reload(), [reload]);
  return { data, error, reload };
}

export function Loading({ error, retry }: { error?: string; retry?: () => void }) {
  return error ? (
    <div className="empty">
      <p>{error}</p>
      {retry && <button className="btn" onClick={retry}>Try again</button>}
    </div>
  ) : (
    <div className="empty" aria-busy="true"><p>Loading…</p></div>
  );
}

// ---------- small pieces ----------
export function PageHead({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      <div className="page-actions">{children}</div>
    </header>
  );
}

export function Badge({ tone, children }: { tone: "ok" | "warn" | "bad" | "info" | "mute"; children: ReactNode }) {
  return <span className={"badge " + tone}>{children}</span>;
}

export const fulfillmentTone = (state: string) =>
  ({ new: "info", processing: "warn", shipped: "info", delivered: "ok", cancelled: "mute", refunded: "bad" })[state] as
    "ok" | "warn" | "bad" | "info" | "mute";

export function Swatch({ hex }: { hex?: string }) {
  return <i className="swatch" style={{ background: hex || "transparent" }} />;
}

export function Field({ label, hint, children, wide }: { label: string; hint?: string; children: ReactNode; wide?: boolean }) {
  return (
    <label className={wide ? "field wide" : "field"}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

/** Upload from disk or paste an https:// address; calls back with the resulting image URL. */
export function ImageAdder({ onAdd, busyLabel = "Uploading…" }: { onAdd: (url: string) => Promise<unknown> | void; busyLabel?: string }) {
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState("");
  const pick = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    for (const file of Array.from(files)) {
      const ok = await run(async () => onAdd(await uploadImage(file)));
      if (!ok) break;
    }
    setBusy(false);
  };
  return (
    <div className="image-adder">
      <label className={"btn" + (busy ? " disabled" : "")}>
        {busy ? busyLabel : "Upload image"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          disabled={busy}
          onChange={(e) => {
            void pick(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!url.trim()) return;
          setBusy(true);
          if (await run(async () => onAdd(url.trim()))) setUrl("");
          setBusy(false);
        }}
      >
        <input placeholder="…or paste an https:// image address" value={url} onChange={(e) => setUrl(e.target.value)} />
        <button className="btn" disabled={busy || !url.trim()}>Add</button>
      </form>
    </div>
  );
}
