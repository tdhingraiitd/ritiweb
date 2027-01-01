"use client";

import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { getProductById } from "@/lib/products";

/** Bag icon with item count for the header, plus the "added to bag" toast. */
export default function CartLink() {
  const { count, ready, lastAdded } = useCart();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!lastAdded) return;
    const p = getProductById(lastAdded.id);
    setToast(p ? p.title : "Item");
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [lastAdded]);

  return (
    <>
      <a className="shop-bag" href="/shop/cart" aria-label={`Shopping bag, ${count} item${count === 1 ? "" : "s"}`}>
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 8h14l-1 12H6L5 8z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
        {ready && count > 0 && <span className="shop-bag-count">{count > 99 ? "99+" : count}</span>}
      </a>
      <div className={`shop-toast${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast && (
          <>
            <span>
              <strong>{toast}</strong> added to your bag
            </span>
            <a href="/shop/cart">View bag →</a>
          </>
        )}
      </div>
    </>
  );
}
