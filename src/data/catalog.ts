import { useEffect, useState } from "react";
import { products as staticProducts, colorWays as staticColorWays } from "./index";

export type Variant = {
  sku?: string;
  size: string;
  color: string;
  details: string;
  /** Undefined when the price could not be loaded; the product then cannot be bought. */
  priceCents?: number;
  inStock: boolean | null;
  asin?: string;
  pack?: number;
  amazonAvailable?: boolean;
  images?: ProductImage[];
  bullets?: string[];
};
export type ProductImage = { url: string; alt: string; color: string | null; illustrated?: boolean };
export type Product = {
  id: string;
  name: string;
  tagline: string;
  category?: string;
  source?: "amazon";
  description: string;
  highlights: string[];
  features: string[];
  sizes: string[];
  colors: string[];
  image: string;
  images: ProductImage[];
  variants: Variant[];
};
export type ColorWay = { name: string; hex: string; preview: string; description: string };
export type Catalog = { products: Product[]; colorWays: ColorWay[]; ready: boolean };

// The live catalog is managed in the admin portal. This bundled copy keeps browsing
// working if the API is unreachable, but carries no prices so nothing can be bought from it.
const fallback: Catalog = {
  ready: false,
  colorWays: staticColorWays,
  products: staticProducts.map((p) => ({
    ...p,
    images: [{ url: p.image, alt: p.name, color: null }],
    variants: p.variants.map((v) => ({ ...v, inStock: true })),
  })),
};

let cached: Catalog | undefined;
let loading: Promise<Catalog> | undefined;

async function load(): Promise<Catalog> {
  try {
    const response = await fetch("/api/catalog");
    if (!response.ok) throw new Error("catalog unavailable");
    const data = (await response.json()) as Pick<Catalog, "products" | "colorWays">;
    cached = { products: data.products, colorWays: data.colorWays, ready: true };
  } catch {
    cached ??= { ...fallback, ready: true };
  }
  return cached;
}

/** Products and colours from the admin-managed catalog. `ready` is false until the first response arrives. */
export function useCatalog(): Catalog {
  const [catalog, setCatalog] = useState<Catalog>(cached ?? fallback);
  useEffect(() => {
    let live = true;
    loading ??= load().finally(() => { loading = undefined; });
    void loading.then((next) => live && setCatalog(next));
    return () => {
      live = false;
    };
  }, []);
  return catalog;
}

export const formatPrice = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function startingPriceLabel(product: Product): string {
  const available = product.variants.filter((variant) => variant.inStock || variant.amazonAvailable);
  const prices = available.flatMap((variant) =>
    variant.priceCents === undefined ? [] : [variant.priceCents],
  );
  if (prices.length > 0) return `From ${formatPrice.format(Math.min(...prices) / 100)}`;
  if (product.source === "amazon" && available.length === 0) return "Currently unavailable";
  return "View options";
}

export type Availability = "in-stock" | "amazon" | "sold-out" | "updating";

/** in-stock: buyable here. amazon: buyable only on Amazon. sold-out: unavailable everywhere. */
export function availabilityOf(variant: Variant): Availability {
  if (variant.inStock) return "in-stock";
  if (variant.amazonAvailable) return "amazon";
  return variant.inStock === null ? "updating" : "sold-out";
}

/** False only when every variant is sold out; such products are kept off the shop pages. */
export const isProductAvailable = (product: Product): boolean =>
  product.variants.some((variant) => availabilityOf(variant) !== "sold-out");

export function shopCategory(product: Product): string {
  if (product.category) return product.category;
  if (product.id === "sheet-set") return "Sheet sets";
  if (product.id === "fitted-sheet") return "Fitted sheets";
  if (product.id === "pillowcase-set") return "Pillowcases";
  return "Bedding";
}

const editorialPhotos: Record<string, [string, string]> = {
  "sheet-set": ["econest-editorial-sheet-set.webp", "Ivory cotton sheet set styled on an oak bed"],
  "sheet-set-600": ["econest-editorial-sheet-set-600.webp", "Sage cotton sheet set with softly folded linens"],
  "fitted-sheet": ["econest-editorial-fitted-sheet.webp", "Warm white fitted sheet wrapped around a mattress corner"],
  "fitted-sheet-800": ["econest-editorial-fitted-sheet-800.webp", "Taupe fitted sheet styled on a low timber bed"],
  "pillowcase-set": ["econest-editorial-pillowcase-set.webp", "Two taupe cotton pillowcases in soft side light"],
  "pillowcase-set-600": ["econest-editorial-pillowcase-set-600.webp", "Cream cotton pillowcases in warm afternoon light"],
};

export function editorialPhoto(product: Product): ProductImage | undefined {
  const photo = editorialPhotos[product.id];
  if (!photo) return undefined;
  return { url: "/images/" + photo[0], alt: photo[1], color: null, illustrated: true };
}

const extraSwatches: Record<string, string> = {
  Beige: "#cab7a1", Black: "#262626", Blush: "#ddafb4", "Blush Pink": "#ddafb4",
  "Bright White": "#fff", Burgundy: "#6a283b", Charcoal: "#424347", "Dark Gray": "#59595b",
  Gray: "#818286", "Indigo Blue": "#394779", "Navy Blue": "#313e58", "Olive Green": "#73785d",
  "Sage Green": "#9fa991", "Silver Gray": "#c0c0bf", Taupe: "#a89a8d", Teal: "#367e82",
  "Warm Gray": "#9f9890",
};

export function swatchColor(name: string, colorWays: ColorWay[]): string | undefined {
  const color = name.replace(/ Stripe$/, "");
  return colorWays.find((item) => item.name === color)?.hex ?? extraSwatches[color];
}
