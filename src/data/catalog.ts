import { useEffect, useState } from "react";
import { products as staticProducts, colorWays as staticColorWays } from "./index";

export type Variant = {
  sku?: string;
  size: string;
  color: string;
  details: string;
  /** Undefined when the price could not be loaded; the product then cannot be bought. */
  priceCents?: number;
  inStock: boolean;
};
export type ProductImage = { url: string; alt: string; color: string | null };
export type Product = {
  id: string;
  name: string;
  tagline: string;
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
    void load().then((next) => live && setCatalog(next));
    return () => {
      live = false;
    };
  }, []);
  return catalog;
}
