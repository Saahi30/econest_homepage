import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { shippingCountries } from "@/data/checkout.mjs";
import { postalAutofill } from "@/utils/postal";

type Payment = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type CheckoutOptions = {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill?: { name: string; email: string; contact: string };
  handler: (payment: Payment) => void;
  modal: { ondismiss: () => void };
};

declare global {
  interface Window {
    Razorpay?: new (options: CheckoutOptions) => {
      on: (event: "payment.failed", listener: () => void) => void;
      open: () => void;
    };
  }
}

let checkoutScript: Promise<void> | undefined;

async function loadCheckout() {
  if (!window.Razorpay) {
    checkoutScript ??= new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      const fail = () => {
        script.remove();
        reject(new Error("Could not load Razorpay Checkout. Please try again."));
      };
      script.onload = () => (window.Razorpay ? resolve() : fail());
      script.onerror = fail;
      document.head.append(script);
    }).catch((error) => {
      checkoutScript = undefined;
      throw error;
    });
    await checkoutScript;
  }
  if (!window.Razorpay) throw new Error("Razorpay Checkout is unavailable.");
  return window.Razorpay;
}

async function post<T>(path: string, data: object, token?: string) {
  const response = await fetch(path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "X-Checkout-Order-Token": token } : {}),
    },
    body: JSON.stringify(data),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body)
    throw new Error(body?.error || "Checkout is unavailable. Please try again.");
  return { body: body as T, token: response.headers.get("X-Checkout-Order-Token") };
}

type Order = Pick<CheckoutOptions, "order_id" | "amount" | "currency"> & {
  reference?: string;
};
type Verification = { success: boolean; pending?: boolean; reference?: string; track?: string };
export type CheckoutLine = { productId: string; sku?: string; size: string; color: string; quantity: number; name: string; pack?: number };
type Product = {
  productId: string; productName: string; size: string; color: string; price?: number; sku?: string; pack?: number; amazon?: boolean;
  /** A cart: when given, these lines are bought together and the single-product fields above are ignored. */
  items?: CheckoutLine[];
  /** Show the shipping form straight away instead of a "Buy now" button (used on the cart page). */
  inline?: boolean;
  /** Called once the payment is confirmed, just before the order page opens. */
  onPaid?: () => void;
  /** "page": a full checkout page, delivery details on the left and the order summary (this node) on the right. */
  layout?: "page";
  summary?: ReactNode;
};
const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
const testMode = typeof keyId === "string" && keyId.startsWith("rzp_test_");
const liveMode = typeof keyId === "string" && keyId.startsWith("rzp_live_");
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const checkingCoupon = "Checking…";

const contactFields = [
  { name: "name", label: "Full name", autoComplete: "shipping name", maxLength: 100 },
  { name: "email", label: "Email", autoComplete: "email", maxLength: 254, type: "email" },
  { name: "phone", label: "Phone", autoComplete: "shipping tel", maxLength: 30, type: "tel" },
];
// Postal code comes first so city and state can be filled from it.
const placeFields = [
  { name: "postalCode", label: "Postal code", autoComplete: "shipping postal-code", maxLength: 16 },
  { name: "address", label: "Street address and apartment", autoComplete: "shipping street-address", maxLength: 200 },
  { name: "city", label: "City", autoComplete: "shipping address-level2", maxLength: 100 },
  { name: "region", label: "State, province or region", autoComplete: "shipping address-level1", maxLength: 100 },
];
const autofillNames = { country: "country", postal: "postalCode", city: "city", region: "region" };

type Saved = {
  recipient: string; phone: string; line1: string; city: string; region: string; postal_code: string;
  country: string; label: string; id: number; is_default: number;
};
type Applied = { code: string; discount: number; total: number };

export default function RazorpayCheckout({ productId, productName, size, color, price, sku, pack, amazon, items, inline = false, onPaid, layout, summary }: Product) {
  const lines: CheckoutLine[] = items ?? [{ productId, sku, size, color, quantity: 1, name: productName, pack }];
  const orderItems = lines.map(({ productId, sku, size, color, quantity }) => ({ productId, sku, size, color, quantity }));
  const linesKey = JSON.stringify(orderItems);
  const multiple = lines.length > 1 || lines[0].quantity > 1;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [liveEnabled, setLiveEnabled] = useState(false);
  const [showShipping, setShowShipping] = useState(inline || layout === "page");
  const [finished, setFinished] = useState(false);
  const [account, setAccount] = useState<{ name: string; email: string; phone: string } | null>(null);
  const [saved, setSaved] = useState<Saved[]>([]);
  const [chosen, setChosen] = useState<number>();
  const [couponInput, setCouponInput] = useState("");
  const [applied, setApplied] = useState<Applied | null>(null);
  const [couponNote, setCouponNote] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const navigate = useNavigate();

  // A different size, colour or quantity changes the price, so any applied code is re-checked.
  useEffect(() => {
    setApplied(null);
    setCouponNote("");
  }, [linesKey]);

  // Signed-in shoppers get their saved details filled in.
  useEffect(() => {
    if (!showShipping) return;
    fetch("/api/account")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.user) return;
        setAccount(data.user);
        const book = (data.addresses as Saved[]).filter((a) => a.line1 && (!amazon || a.country === "US"));
        setSaved(book);
        setChosen(book[0]?.id);
      })
      .catch(() => {});
  }, [showShipping, amazon]);

  useEffect(() => {
    if (!liveMode) return;
    const abort = new AbortController();
    fetch("/api/checkout-options", { signal: abort.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((options) => {
        if (!abort.signal.aborted) setLiveEnabled(options?.enabled === true && options.keyId === keyId && (!amazon || options.amazon === true));
      })
      .catch(() => {});
    return () => abort.abort();
  }, [amazon]);

  const total = applied?.total ?? price;

  if (testMode && amazon) return null;
  if (!testMode && (!liveEnabled || (price === undefined && !busy && !finished))) return null;

  async function pay(shipping?: Record<string, FormDataEntryValue>) {
    setBusy(true);
    setMessage("");
    try {
      const Razorpay = await loadCheckout();
      const { body: order, token } = await post<Order>(
        "/api/create-order",
        shipping
          ? { items: orderItems, shipping, coupon: applied?.code }
          : { amount: 100, currency: "INR", receipt: `test_${crypto.randomUUID().replace(/-/g, "")}` },
      );
      if (!token || !order.order_id)
        throw new Error("Checkout order could not be opened.");
      if (shipping && (order.amount !== total || order.currency !== "USD" || !order.reference))
        throw new Error("The price changed. Refresh the page to see the current total.");

      let verifying = false;
      let failed = false;
      const checkout = new Razorpay({
        key: keyId,
        order_id: order.order_id,
        amount: order.amount,
        currency: order.currency,
        name: "Econest Living",
        description: !shipping ? "Test payment"
          : multiple ? `${lines.reduce((n, line) => n + line.quantity, 0)} items from Econest Living`
          : `${productName} · ${size} · ${color}${pack ? ` · Pack of ${pack}` : ""}`,
        prefill: shipping ? {
          name: String(shipping.name), email: String(shipping.email), contact: String(shipping.phone),
        } : undefined,
        async handler(payment) {
          if (verifying) return;
          verifying = true;
          if (shipping) setFinished(true);
          setMessage("Verifying payment…");
          try {
            let result = await post<Verification>("/api/verify-payment", payment, token);
            for (let retry = 0; shipping && result.body.pending && retry < 3; retry++) {
              await new Promise((resolve) => setTimeout(resolve, 2000));
              result = await post<Verification>("/api/verify-payment", payment, token);
            }
            if (result.body.success && shipping && order.reference) {
              // Straight to the order confirmation page. The signed token lets guests open it without an account.
              onPaid?.();
              navigate(`/order/${order.reference}${result.body.track ? `?t=${result.body.track}` : ""}`, {
                state: { justPlaced: true, email: String(shipping.email) },
              });
              return;
            }
            if (result.body.success) {
              setMessage(shipping ? `Payment confirmed. Your order is ${order.reference}.` : "Test payment verified.");
            } else if (shipping && result.body.pending) {
              setMessage(`Payment confirmation is pending for order ${order.reference}. If you need help, contact us with this reference before trying again.`);
            } else {
              throw new Error("The payment could not be verified.");
            }
          } catch (error) {
            setMessage(shipping
              ? `Payment could not be confirmed for order ${order.reference}. Contact us with this reference before trying again.`
              : error instanceof Error ? error.message : "Test payment could not be verified.");
          } finally {
            setBusy(false);
          }
        },
        modal: {
          ondismiss() {
            if (verifying) return;
            setBusy(false);
            setMessage(failed ? "Payment failed. You can try again." : "Checkout cancelled.");
          },
        },
      });
      checkout.on("payment.failed", () => {
        if (verifying) return;
        failed = true;
        setMessage("Payment failed. You can retry in Checkout.");
      });
      checkout.open();
    } catch (error) {
      setBusy(false);
      setMessage(error instanceof Error ? error.message : "Checkout is unavailable.");
    }
  }

  async function applyCoupon() {
    const code = couponInput.trim();
    if (!code) return;
    setCouponNote(checkingCoupon);
    try {
      const email = (form.current?.elements.namedItem("email") as HTMLInputElement | null)?.value ?? "";
      const { body } = await post<{ code: string | null; discount: number; total: number }>(
        "/api/coupon-check",
        { code, items: orderItems, email },
      );
      if (!body.code) throw new Error("That code isn’t valid or has expired.");
      setApplied({ code: body.code, discount: body.discount, total: body.total });
      setCouponNote("");
    } catch (error) {
      setApplied(null);
      setCouponNote(error instanceof Error ? error.message : "That code could not be applied.");
    }
  }

  const address = saved.find((a) => a.id === chosen);
  const prefill: Record<string, string> = {
    name: address?.recipient || account?.name || "",
    email: account?.email ?? "",
    phone: address?.phone || account?.phone || "",
    address: address?.line1 ?? "",
    city: address?.city ?? "",
    region: address?.region ?? "",
    postalCode: address?.postal_code ?? "",
  };
  const prefillKey = `${account?.email ?? "guest"}:${chosen ?? "none"}`;

  function submitShipping(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (couponInput.trim() && !applied) {
      setCouponNote("Press Apply to use your code, or clear the field to continue without it.");
      return;
    }
    if (!busy && price !== undefined) void pay(Object.fromEntries(new FormData(event.currentTarget)));
  }

  if (layout === "page") {
    const fieldFor = (wanted: string) => {
      const { name, label, ...input } = [...contactFields, ...placeFields].find((f) => f.name === wanted)!;
      return (
        <label key={name + prefillKey} className={`field-${name}`}>
          {label}
          <input name={name} {...input} defaultValue={prefill[name]} required />
        </label>
      );
    };
    const subtotal = price ?? 0;
    return (
      <form className="checkout-page-form" onSubmit={submitShipping} ref={form} {...postalAutofill(autofillNames)}>
        <div className="checkout-main">
          <fieldset disabled={busy || finished} className="checkout-section">
            <legend>Contact</legend>
            <p className="checkout-hint">We’ll send your order confirmation and tracking here.</p>
            <div className="checkout-grid">
              {fieldFor("email")}
              {fieldFor("phone")}
            </div>
          </fieldset>
          <fieldset disabled={busy || finished} className="checkout-section">
            <legend>Delivery</legend>
            {saved.length > 1 && (
              <label className="field-saved">
                Saved address
                <select value={chosen} onChange={(e) => setChosen(Number(e.target.value))}>
                  {saved.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
                </select>
              </label>
            )}
            <div className="checkout-grid">
              {fieldFor("name")}
              <label key={"country" + prefillKey} className="field-country">
                Country
                <select name="country" autoComplete="shipping country" required defaultValue={address?.country || "US"}>
                  {shippingCountries.filter(({ code }) => !amazon || code === "US").map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
                </select>
              </label>
              {fieldFor("address")}
              {fieldFor("postalCode")}
              {fieldFor("city")}
              {fieldFor("region")}
            </div>
          </fieldset>
        </div>

        <aside className="checkout-aside" aria-label="Order summary">
          <h2>Order summary</h2>
          {summary}
          <div className="coupon-row">
            <label>
              Discount code
              <input
                value={couponInput}
                onChange={(e) => { setCouponInput(e.target.value); setApplied(null); }}
                maxLength={32} autoCapitalize="characters" spellCheck={false} disabled={busy}
              />
            </label>
            <button type="button" className="outline" onClick={applyCoupon} disabled={busy || !couponInput.trim()}>Apply</button>
          </div>
          {couponNote && <p className="checkout-alert" data-checking={couponNote === checkingCoupon} role="alert">{couponNote}</p>}
          <dl className="order-totals">
            <div><dt>Subtotal</dt><dd>{usd.format(subtotal / 100)}</dd></div>
            {applied && <div className="checkout-discount"><dt>Discount ({applied.code})</dt><dd>−{usd.format(applied.discount / 100)}</dd></div>}
            <div><dt>Shipping</dt><dd>Free</dd></div>
            <div className="grand"><dt>Total</dt><dd>{total === undefined ? "—" : usd.format(total / 100)}</dd></div>
          </dl>
          <button className="solid checkout-pay" data-busy={busy} disabled={busy || finished || price === undefined}>
            {busy ? "Opening secure payment…" : total === undefined ? "Price unavailable" : `Pay ${usd.format(total / 100)}`}
          </button>
          <p className="checkout-trust">Secure payment by Razorpay · Charged in USD · Free shipping</p>
          {message && <p className="checkout-alert" role="status">{message}</p>}
        </aside>
      </form>
    );
  }

  return (
    <div className="direct-checkout">
      {!finished && (testMode || !showShipping) && (
        <button
          type="button"
          className="solid" data-busy={busy}
          onClick={() => testMode ? void pay() : setShowShipping(true)}
          disabled={busy}
        >
          {busy ? "Checkout in progress…" : testMode ? "Test checkout · ₹1" : `Buy now · ${usd.format((price ?? 0) / 100)}`}
        </button>
      )}
      {!testMode && showShipping && !finished && (
        <form className="checkout-form" onSubmit={submitShipping} ref={form} {...postalAutofill(autofillNames)}>
          {!inline && (
            <div className="checkout-heading">
              <div>
                <strong>{lines.length > 1 ? `${lines.length} items` : productName}</strong>
                <span>{lines.length > 1 ? "Your cart" : `${size} · ${color}${pack ? ` · Pack of ${pack}` : ""}${lines[0].quantity > 1 ? ` · Qty ${lines[0].quantity}` : ""}`}</span>
              </div>
              <button className="text-link" type="button" disabled={busy} onClick={() => setShowShipping(false)}>Close</button>
            </div>
          )}
          <fieldset disabled={busy}>
            <legend>Shipping details</legend>
            {saved.length > 1 && (
              <label>
                Saved address
                <select value={chosen} onChange={(e) => setChosen(Number(e.target.value))}>
                  {saved.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
                </select>
              </label>
            )}
            {contactFields.map(({ name, label, ...input }) => (
              <label key={name + prefillKey}>
                {label}
                <input name={name} {...input} defaultValue={prefill[name]} required />
              </label>
            ))}
            <label key={"country" + prefillKey}>
              Country
              <select name="country" autoComplete="shipping country" required defaultValue={address?.country || "US"}>
                {shippingCountries.filter(({ code }) => !amazon || code === "US").map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
              </select>
            </label>
            {placeFields.map(({ name, label, ...input }) => (
              <label key={name + prefillKey}>
                {label}
                <input name={name} {...input} defaultValue={prefill[name]} required />
              </label>
            ))}
          </fieldset>
          <div className="coupon-row">
            <label>
              Discount code
              <input
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value);
                  setApplied(null);
                }}
                maxLength={32}
                autoCapitalize="characters"
                spellCheck={false}
                disabled={busy}
              />
            </label>
            <button type="button" className="outline" onClick={applyCoupon} disabled={busy || !couponInput.trim()}>
              Apply
            </button>
          </div>
          {applied && (
            <p className="checkout-discount" role="status">
              Code {applied.code} applied: −{usd.format(applied.discount / 100)}
            </p>
          )}
          {couponNote && <p className="checkout-alert" data-checking={couponNote === checkingCoupon} role="alert">{couponNote}</p>}
          <p>Free shipping. Guest checkout. You’ll be charged in USD.</p>
          <button className="solid checkout-pay" data-busy={busy} disabled={busy || price === undefined}>
            {busy ? "Checkout in progress…" : total === undefined ? "Price unavailable" : `Pay ${usd.format(total / 100)}`}
          </button>
        </form>
      )}
      <p className="mt-2 text-sm" role="status">
        {message}
      </p>
    </div>
  );
}
