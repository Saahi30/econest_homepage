import { useEffect, useState } from "react";

const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
let cached: Promise<{ enabled?: boolean; keyId?: string; amazon?: boolean } | null> | undefined;

/** Whether this site can take real payments right now (the same test the checkout button uses). */
export function useLiveCheckout(amazon: boolean): boolean {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (typeof keyId !== "string" || !keyId.startsWith("rzp_live_")) return;
    let active = true;
    cached ??= fetch("/api/checkout-options").then((r) => (r.ok ? r.json() : null)).catch(() => null);
    void cached.then((options) => {
      if (active) setEnabled(options?.enabled === true && options.keyId === keyId && (!amazon || options.amazon === true));
    });
    return () => { active = false; };
  }, [amazon]);
  return enabled;
}
