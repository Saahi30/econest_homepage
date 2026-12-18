import type { Product } from "@/data/catalog";
import type { CartLine } from "./CartContext";

/** Matches cart lines to the live catalogue. Prices and stock always come from there, never from the saved line. */
export function resolveLines(lines: CartLine[], products: Product[]) {
  return lines.map((line) => {
    const product = products.find((item) => item.id === line.productId);
    const variant = product?.variants.find((item) => item.sku === line.sku && item.size === line.size && item.color === line.color);
    const unit = variant?.inStock ? variant.priceCents : undefined;
    const image = variant?.images?.[0]?.url ?? product?.image ?? line.image;
    return { line, product, variant, unit, image, available: unit !== undefined };
  });
}
