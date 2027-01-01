import { SHOP } from "./shop-config";
import { formatINR } from "./products";
import type { Quote } from "./pricing";

export const waLink = (text: string) => `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}`;

export type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
};

/** The order message sent to the studio on WhatsApp. */
export function orderMessage(q: Quote, c: Partial<Customer>, shipToIndia: boolean) {
  const rows = q.lines.map(
    (l) => `• ${l.qty} × ${l.product.title} — ${l.variant.label} — ${formatINR(l.lineTotal)}`,
  );
  const ship = shipToIndia
    ? `Shipping: ${q.shipping ? formatINR(q.shipping) : "Free"}`
    : q.payOnline
      ? `Shipping (international): ${formatINR(q.shipping)}`
      : "Shipping: please quote (international)";
  return [
    "Hi Ritika, I'd like to place an order from your shop:",
    "",
    ...rows,
    "",
    `Subtotal: ${formatINR(q.subtotal)}`,
    ship,
    `Total: ${formatINR(q.total)}${!shipToIndia && !q.payOnline ? " + shipping" : ""}`,
    "",
    `Name: ${c.name || ""}`,
    c.email ? `Email: ${c.email}` : null,
    c.phone ? `Phone: ${c.phone}` : null,
    `Deliver to: ${[c.address, c.city, c.postcode, c.country].filter(Boolean).join(", ")}`,
  ]
    .filter((x): x is string => x !== null)
    .join("\n")
    .replace(/\n+$/, "");
}
