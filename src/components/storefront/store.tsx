import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import {
  addToCart,
  cartCount,
  cartTotal,
  CURRENCIES,
  PRODUCTS,
  setQuantity,
  type CartLines,
  type Currency,
  type ProductId,
} from "@/lib/catalog";

const STORAGE_KEY = "talkfirst.store.v1";

interface StoreValue {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  lines: CartLines;
  count: number;
  total: number;
  add: (id: ProductId) => void;
  setLineQuantity: (id: ProductId, quantity: number) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function readSaved(): { currency: Currency; lines: CartLines } | null {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    if (typeof saved !== "object" || saved === null) return null;
    const record = saved as Record<string, unknown>;
    const currency = CURRENCIES.find((item) => item === record["currency"]) ?? "USD";
    let lines: CartLines = {};
    const savedLines = record["lines"];
    if (typeof savedLines === "object" && savedLines !== null) {
      for (const product of PRODUCTS) {
        const quantity = (savedLines as Record<string, unknown>)[product.id];
        if (typeof quantity === "number") lines = setQuantity(lines, product.id, quantity);
      }
    }
    return { currency, lines };
  } catch {
    return null;
  }
}

/** Currency choice and cart for the storefront, remembered on this device. */
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [lines, setLines] = useState<CartLines>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    const saved = readSaved();
    if (saved) {
      setCurrency(saved.currency);
      setLines(saved.lines);
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ currency, lines }));
    } catch {
      // Private browsing can block storage; the cart still works for this visit.
    }
  }, [currency, lines, restored]);

  const add = useCallback((id: ProductId) => {
    setLines((current) => addToCart(current, id));
    setCartOpen(true);
  }, []);

  const setLineQuantity = useCallback((id: ProductId, quantity: number) => {
    setLines((current) => setQuantity(current, id, quantity));
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      currency,
      setCurrency,
      lines,
      count: cartCount(lines),
      total: cartTotal(lines, currency),
      add,
      setLineQuantity,
      cartOpen,
      setCartOpen,
    }),
    [currency, lines, add, setLineQuantity, cartOpen],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
