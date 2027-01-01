"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "@/lib/products";
import type { LineInput, ShipTo } from "@/lib/shop-config";

type Cart = {
  lines: LineInput[];
  shipTo: ShipTo;
  ready: boolean;
  count: number;
  add: (id: string, variant: string, qty?: number) => void;
  setQty: (id: string, variant: string, qty: number) => void;
  remove: (id: string, variant: string) => void;
  clear: () => void;
  setShipTo: (s: ShipTo) => void;
  /** Last added line, for the "added to cart" toast. */
  lastAdded: { id: string; variant: string; at: number } | null;
};

const CartContext = createContext<Cart | null>(null);
const KEY = "rd-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<LineInput[]>([]);
  const [shipTo, setShipTo] = useState<ShipTo>("IN");
  const [ready, setReady] = useState(false);
  const [lastAdded, setLastAdded] = useState<Cart["lastAdded"]>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && Array.isArray(saved.lines)) {
        setLines(saved.lines.filter((l: LineInput) => getProductById(l.id)));
        if (saved.shipTo === "INTL" || saved.shipTo === "IN") setShipTo(saved.shipTo);
      } else if (!navigator.language.toLowerCase().endsWith("-in") && !navigator.language.startsWith("hi")) {
        // A reasonable first guess; shoppers can change it at checkout.
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        if (tz && tz !== "Asia/Calcutta" && tz !== "Asia/Kolkata") setShipTo("INTL");
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ lines, shipTo }));
    } catch {}
  }, [lines, shipTo, ready]);

  const add = useCallback((id: string, variant: string, qty = 1) => {
    const max = getProductById(id)?.maxQty ?? 20;
    setLines((ls) => {
      const found = ls.find((l) => l.id === id && l.variant === variant);
      if (found) return ls.map((l) => (l === found ? { ...l, qty: Math.min(max, l.qty + qty) } : l));
      return [...ls, { id, variant, qty: Math.min(max, qty) }];
    });
    setLastAdded({ id, variant, at: Date.now() });
  }, []);

  const setQty = useCallback((id: string, variant: string, qty: number) => {
    const max = getProductById(id)?.maxQty ?? 20;
    setLines((ls) =>
      ls.map((l) => (l.id === id && l.variant === variant ? { ...l, qty: Math.max(1, Math.min(max, qty)) } : l)),
    );
  }, []);

  const remove = useCallback(
    (id: string, variant: string) => setLines((ls) => ls.filter((l) => !(l.id === id && l.variant === variant))),
    [],
  );
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<Cart>(
    () => ({
      lines,
      shipTo,
      ready,
      count: lines.reduce((s, l) => s + l.qty, 0),
      add,
      setQty,
      remove,
      clear,
      setShipTo,
      lastAdded,
    }),
    [lines, shipTo, ready, add, setQty, remove, clear, lastAdded],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
