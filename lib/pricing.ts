import { getProductById, type Product, type Variant } from "./products";
import { SHOP, type LineInput, type ShipTo } from "./shop-config";

export type PricedLine = {
  product: Product;
  variant: Variant;
  qty: number;
  lineTotal: number;
};

export type Quote = {
  lines: PricedLine[];
  subtotal: number;
  shipping: number;
  total: number;
  /** false when the order must be confirmed on WhatsApp instead of paid online. */
  payOnline: boolean;
  note?: string;
};

/**
 * Prices a cart from the catalogue. Used by the browser to show totals and by
 * the payment API to decide what to charge, so a shopper can't change prices.
 * Unknown, sold or malformed lines are dropped.
 */
export function quote(input: LineInput[], shipTo: ShipTo): Quote {
  const lines: PricedLine[] = [];
  for (const l of input) {
    const product = getProductById(l.id);
    const variant = product?.variants.find((v) => v.id === l.variant);
    if (!product || !variant || product.sold) continue;
    const max = product.maxQty ?? 20;
    const qty = Math.max(1, Math.min(max, Math.floor(Number(l.qty) || 1)));
    lines.push({ product, variant, qty, lineTotal: variant.price * qty });
  }

  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const hasOriginal = lines.some((l) => l.product.category === "original");
  const hasSmall = lines.some((l) => l.product.category !== "original");
  const s = SHOP.shipping;

  let shipping = 0;
  let payOnline = lines.length > 0;
  let note: string | undefined;

  if (shipTo === "IN") {
    const smallSubtotal = lines.filter((l) => l.product.category !== "original").reduce((a, l) => a + l.lineTotal, 0);
    if (hasSmall && smallSubtotal < s.indiaFreeAbove) shipping += s.indiaFlat;
    if (hasOriginal) shipping += s.originalsIndia;
  } else {
    if (hasSmall) shipping += s.international;
    if (hasOriginal) {
      payOnline = false;
      note =
        "Originals are crated and insured individually for international delivery, so we'll confirm the shipping cost with you on WhatsApp before you pay.";
    }
  }

  return { lines, subtotal, shipping, total: subtotal + shipping, payOnline, note };
}
