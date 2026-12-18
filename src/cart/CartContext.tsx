import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/** One product option in the cart. Prices are never stored: the cart page looks them up live. */
export type CartLine = {
  productId: string;
  sku: string;
  size: string;
  color: string;
  pack?: number;
  quantity: number;
  /** Shown only until the catalogue has loaded. */
  name: string;
  image?: string;
};

export const maxQuantity = 10;
export const maxLines = 10;
const storageKey = "econest-cart-v1";

export const lineKey = (line: Pick<CartLine, "productId" | "sku" | "size" | "color">) =>
  [line.productId, line.sku, line.size, line.color].join("|");

function read(): CartLine[] {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((line): line is CartLine =>
        line && [line.productId, line.sku, line.size, line.color, line.name].every((v) => typeof v === "string" && v)
        && Number.isInteger(line.quantity) && line.quantity >= 1)
      .map((line) => ({ ...line, quantity: Math.min(line.quantity, maxQuantity) }))
      .slice(0, maxLines);
  } catch {
    return [];
  }
}

type Cart = {
  lines: CartLine[];
  /** Total units across all lines. */
  count: number;
  /** Returns false if the cart is already full of other items. */
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => boolean;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(read);

  // Keep the cart in step with other tabs.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setLines(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const commit = useCallback((next: CartLine[]) => {
    setLines(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Private browsing or a full disk: the cart still works for this visit.
    }
  }, []);

  const add = useCallback<Cart["add"]>((line, quantity = 1) => {
    const current = read();
    const key = lineKey(line);
    const existing = current.find((item) => lineKey(item) === key);
    if (!existing && current.length >= maxLines) return false;
    commit(existing
      ? current.map((item) => item === existing ? { ...item, quantity: Math.min(item.quantity + quantity, maxQuantity) } : item)
      : [...current, { ...line, quantity: Math.min(quantity, maxQuantity) }]);
    return true;
  }, [commit]);

  const setQuantity = useCallback((key: string, quantity: number) => {
    commit(read().flatMap((item) => {
      if (lineKey(item) !== key) return [item];
      return quantity < 1 ? [] : [{ ...item, quantity: Math.min(Math.floor(quantity), maxQuantity) }];
    }));
  }, [commit]);

  const remove = useCallback((key: string) => commit(read().filter((item) => lineKey(item) !== key)), [commit]);
  const clear = useCallback(() => commit([]), [commit]);

  const value = useMemo<Cart>(() => ({
    lines, count: lines.reduce((sum, line) => sum + line.quantity, 0), add, setQuantity, remove, clear,
  }), [lines, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): Cart {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
