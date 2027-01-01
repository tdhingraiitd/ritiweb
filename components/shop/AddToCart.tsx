"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { formatINR, type Product } from "@/lib/products";
import { waLink } from "@/lib/whatsapp";

export default function AddToCart({ p, compact = false }: { p: Product; compact?: boolean }) {
  const { add, lines } = useCart();
  const [variant, setVariant] = useState(p.variants[0].id);
  const [qty, setQty] = useState(1);
  const v = p.variants.find((x) => x.id === variant)!;
  const max = p.maxQty ?? 20;
  const inBag = lines.find((l) => l.id === p.id && l.variant === variant)?.qty ?? 0;
  const atMax = inBag >= max;

  if (p.sold) {
    return (
      <div className="shop-buy">
        <div className="shop-buy-price">Sold</div>
        <p className="muted">
          This piece has found its home. Ritika takes a small number of commissions each year.
        </p>
        <div className="btn-row">
          <a
            className="btn btn--accent"
            href={waLink(`Hi Ritika, I love "${p.title}" (now sold) — I'd like to commission a similar piece. Can we discuss?`)}
            target="_blank"
            rel="noopener"
          >
            Commission something similar
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`shop-buy${compact ? " shop-buy--compact" : ""}`}>
      <div className="shop-buy-price">{formatINR(v.price * qty)}</div>
      {p.variants.length > 1 && (
        <fieldset className="shop-variants">
          <legend>{p.category === "print" ? "Size" : "Option"}</legend>
          {p.variants.map((x) => (
            <label key={x.id} className={x.id === variant ? "on" : ""}>
              <input
                type="radio"
                name={`v-${p.id}`}
                value={x.id}
                checked={x.id === variant}
                onChange={() => setVariant(x.id)}
              />
              <span>{x.label}</span>
              <em>{formatINR(x.price)}</em>
            </label>
          ))}
        </fieldset>
      )}
      <div className="shop-buy-row">
        {max > 1 && (
          <div className="shop-qty" aria-label="Quantity">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              −
            </button>
            <span>{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(max - inBag, q + 1))}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        )}
        <button
          type="button"
          className="btn btn--solid shop-add"
          disabled={atMax}
          onClick={() => {
            add(p.id, variant, qty);
            setQty(1);
          }}
        >
          {atMax ? (max === 1 ? "In your bag" : "Maximum in bag") : "Add to bag"}
        </button>
      </div>
      {!compact && (
        <a
          className="shop-wa-link"
          href={waLink(
            `Hi Ritika, I'm interested in "${p.title}" (${v.label}, ${formatINR(v.price)}). Could you share more details?`,
          )}
          target="_blank"
          rel="noopener"
        >
          Questions? Ask on WhatsApp →
        </a>
      )}
    </div>
  );
}
