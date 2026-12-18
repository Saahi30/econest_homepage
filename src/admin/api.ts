export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const expiredListeners = new Set<() => void>();
export const onSessionExpired = (fn: () => void) => {
  expiredListeners.add(fn);
  return () => void expiredListeners.delete(fn);
};

async function parse<T>(response: Response): Promise<T> {
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) expiredListeners.forEach((fn) => fn());
    throw new ApiError(result.error || "Something went wrong. Please try again.", response.status);
  }
  return result as T;
}

/** GET when no body is given, JSON POST otherwise. */
export function api<T = { ok: true }>(route: string, body?: object): Promise<T> {
  return fetch(
    "/api/" + route,
    body
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : {},
  ).then((r) => parse<T>(r));
}

export async function uploadImage(file: File): Promise<string> {
  const result = await fetch("/api/admin/upload", {
    method: "POST",
    headers: { "Content-Type": file.type },
    body: file,
  }).then((r) => parse<{ url: string }>(r));
  return result.url;
}

export const message = (error: unknown) => (error instanceof Error ? error.message : String(error));

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const usd = (cents: number) => money.format(cents / 100);
export const when = (ms: number | null | undefined) =>
  ms
    ? new Date(ms).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
    : "—";
export const shortWhen = (ms: number) =>
  new Date(ms).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
export const shortDate = (ms: number) =>
  new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/** "89.99" -> 8999; returns undefined for anything that is not a positive price. */
export function toCents(input: string): number | undefined {
  if (!/^\d+(\.\d{1,2})?$/.test(input.trim())) return undefined;
  const cents = Math.round(Number(input) * 100);
  return cents >= 100 ? cents : undefined;
}
export const toDollars = (cents: number) => (cents / 100).toFixed(2);

// ---- shared shapes returned by /api/admin/*
export type AdminColor = { name: string; hex: string; description: string; preview: string; sort_order: number; skus: number };
export type AdminVariant = {
  sku: string; product_id: string; size: string; color: string; details: string;
  price_cents: number; stock: number | null; active: boolean; sort_order: number; orders: number;
};
export type AdminImage = { id: number; product_id: string; url: string; alt: string; color: string | null; sort_order: number };
export type AdminProduct = {
  id: string; name: string; tagline: string; description: string; highlights: string[]; features: string[];
  active: boolean; sort_order: number; orders: number; images: AdminImage[]; variants: AdminVariant[];
};
export type ProductsResponse = { products: AdminProduct[]; colors: AdminColor[] };
export type OrderShipping = {
  name?: string; email?: string; phone?: string; address?: string; city?: string; region?: string; postalCode?: string; country?: string;
};
export type AdminOrder = {
  reference: string; razorpay_order_id: string; razorpay_payment_id: string | null; product_id: string; size: string;
  color: string; amount: number; currency: string; placed_at: number; paid_at: number | null; fulfillment: string;
  tracking: string; admin_note: string; user_id: number | null; sku: string | null; product_name: string | null;
  account_email: string | null; coupon_code: string | null; discount_cents: number; paid: boolean; paymentState: string; shipping: OrderShipping;
  mcf_status: string; mcf_mode: string; mcf_error: string; mcf_submitted_at: number | null;
  items: { line: number; name: string | null; size: string; color: string; quantity: number; sku: string | null }[];
};
export const mcfLabels: Record<string, string> = {
  pending: "Queued for Amazon", submitted: "With Amazon", shipped: "Shipped by Amazon", failed: "Amazon failed", cancelled: "Amazon cancelled",
};
export const fulfillmentLabels: Record<string, string> = {
  new: "New", processing: "Processing", shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled", refunded: "Refunded",
};
