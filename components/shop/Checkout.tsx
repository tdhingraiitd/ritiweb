"use client";

import { useEffect, useMemo, useState } from "react";
import FallbackImg from "@/components/FallbackImg";
import { useCart } from "./CartProvider";
import { formatINR } from "@/lib/products";
import { quote } from "@/lib/pricing";
import { orderMessage, waLink, type Customer } from "@/lib/whatsapp";

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void };
  }
}

const EMPTY: Customer = { name: "", email: "", phone: "", address: "", city: "", postcode: "", country: "India" };
const DRAFT_KEY = "rd-checkout-draft";

function loadRazorpay(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export default function Checkout() {
  const cart = useCart();
  const { lines, shipTo, setShipTo, setQty, remove, clear, ready } = cart;
  const q = useMemo(() => quote(lines, shipTo), [lines, shipTo]);
  const [c, setC] = useState<Customer>(EMPTY);
  const [online, setOnline] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    fetch("/api/razorpay/order")
      .then((r) => r.json())
      .then((d) => setOnline(Boolean(d.enabled)))
      .catch(() => setOnline(false));
    try {
      const d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
      if (d) setC({ ...EMPTY, ...d });
    } catch {}
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(c));
    } catch {}
  }, [c]);

  // Keep the country field in step with the India / international choice.
  useEffect(() => {
    setC((v) =>
      shipTo === "IN" ? { ...v, country: "India" } : v.country === "India" ? { ...v, country: "" } : v,
    );
  }, [shipTo]);

  const field = (k: keyof Customer) => ({
    value: c[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setC({ ...c, [k]: e.target.value }),
  });

  const missing = (["name", "phone", "address", "city", "postcode", "country"] as (keyof Customer)[]).filter(
    (k) => !c[k].trim(),
  );
  const emailOk = !c.email || /^\S+@\S+\.\S+$/.test(c.email);
  const formOk = missing.length === 0 && emailOk;

  if (!ready) return <p className="muted">Loading your bag…</p>;

  if (!q.lines.length) {
    return (
      <div className="shop-empty">
        <p className="lead">Your bag is empty.</p>
        <div className="btn-row">
          <a className="btn btn--solid" href="/shop">Browse the shop</a>
          <a className="btn btn--ghost" href="/shop/gallery">Walk the gallery</a>
        </div>
      </div>
    );
  }

  const wa = waLink(orderMessage(q, c, shipTo === "IN"));

  const orderOnWhatsApp = () => {
    setTouched(true);
    if (!formOk) return;
    window.open(wa, "_blank", "noopener");
  };

  const payOnline = async () => {
    setTouched(true);
    setError(null);
    if (!formOk) return;
    setBusy(true);
    try {
      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines, shipTo, customer: c }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.note || "We couldn't start the payment. Please try WhatsApp instead.");
      if (!(await loadRazorpay()) || !window.Razorpay) throw new Error("The payment window couldn't load. Please try again.");
      const rzp = new window.Razorpay({
        key: data.keyId,
        order_id: data.orderId,
        amount: data.amount,
        currency: data.currency,
        name: "Ritika Dhingra Studio",
        description: `${q.lines.length} item${q.lines.length > 1 ? "s" : ""} from the shop`,
        prefill: { name: c.name, email: c.email, contact: c.phone },
        theme: { color: "#b85c38" },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (r: Record<string, string>) => {
          const v = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          }).then((x) => x.json());
          if (!v.ok) {
            setBusy(false);
            setError("We couldn't confirm the payment. If money left your account, message us on WhatsApp.");
            return;
          }
          try {
            sessionStorage.setItem(
              "rd-last-order",
              JSON.stringify({
                paymentId: v.paymentId,
                wa: waLink(orderMessage(q, c, shipTo === "IN") + `\n\nPaid online — payment ID ${v.paymentId}`),
              }),
            );
            sessionStorage.removeItem(DRAFT_KEY);
          } catch {}
          clear();
          window.location.href = "/shop/thank-you";
        },
      });
      rzp.on("payment.failed", () => {
        setBusy(false);
        setError("The payment didn't go through. You can try again, or order on WhatsApp.");
      });
      rzp.open();
    } catch (e) {
      setBusy(false);
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
  };

  return (
    <div className="shop-checkout">
      <div className="shop-lines">
        {q.lines.map((l) => (
          <div className="shop-line" key={l.product.id + l.variant.id}>
            <a className="shop-line-img" href={`/shop/${l.product.slug}`}>
              {l.product.fallback ? (
                <FallbackImg src={l.product.image} fallback={l.product.fallback} alt="" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={l.product.image} alt="" />
              )}
            </a>
            <div className="shop-line-info">
              <a href={`/shop/${l.product.slug}`}>
                <strong>{l.product.title}</strong>
              </a>
              <span className="muted">{l.variant.label}</span>
              <div className="shop-line-actions">
                {(l.product.maxQty ?? 20) > 1 ? (
                  <div className="shop-qty shop-qty--sm">
                    <button onClick={() => setQty(l.product.id, l.variant.id, l.qty - 1)} aria-label="Decrease">−</button>
                    <span>{l.qty}</span>
                    <button onClick={() => setQty(l.product.id, l.variant.id, l.qty + 1)} aria-label="Increase">+</button>
                  </div>
                ) : (
                  <span className="muted">One of a kind</span>
                )}
                <button className="shop-remove" onClick={() => remove(l.product.id, l.variant.id)}>
                  Remove
                </button>
              </div>
            </div>
            <div className="shop-line-total">{formatINR(l.lineTotal)}</div>
          </div>
        ))}
      </div>

      <aside className="shop-summary">
        <fieldset className="shop-shipto">
          <legend>Shipping to</legend>
          <label className={shipTo === "IN" ? "on" : ""}>
            <input type="radio" name="shipTo" checked={shipTo === "IN"} onChange={() => setShipTo("IN")} /> India
          </label>
          <label className={shipTo === "INTL" ? "on" : ""}>
            <input type="radio" name="shipTo" checked={shipTo === "INTL"} onChange={() => setShipTo("INTL")} /> Outside
            India
          </label>
        </fieldset>

        <dl className="shop-totals">
          <div><dt>Subtotal</dt><dd>{formatINR(q.subtotal)}</dd></div>
          <div>
            <dt>Shipping</dt>
            <dd>{!q.payOnline && shipTo === "INTL" ? "Quoted on WhatsApp" : q.shipping ? formatINR(q.shipping) : "Free"}</dd>
          </div>
          <div className="grand"><dt>Total</dt><dd>{formatINR(q.total)}{!q.payOnline ? " + shipping" : ""}</dd></div>
        </dl>
        {shipTo === "INTL" && (
          <p className="shop-fine">Prices are in Indian rupees; your card converts them to your currency at checkout.</p>
        )}
        {q.note && <p className="shop-note">{q.note}</p>}

        <div className="shop-form">
          <h3>Delivery details</h3>
          <label>Full name<input autoComplete="name" {...field("name")} /></label>
          <div className="two">
            <label>Phone (with country code)<input type="tel" autoComplete="tel" {...field("phone")} /></label>
            <label>Email <span className="muted">(optional)</span><input type="email" autoComplete="email" {...field("email")} /></label>
          </div>
          <label>Address<textarea rows={2} autoComplete="street-address" {...field("address")} /></label>
          <div className="two">
            <label>City<input autoComplete="address-level2" {...field("city")} /></label>
            <label>{shipTo === "IN" ? "PIN code" : "Postcode"}<input autoComplete="postal-code" {...field("postcode")} /></label>
          </div>
          {shipTo === "INTL" && <label>Country<input autoComplete="country-name" {...field("country")} /></label>}
          {touched && !formOk && (
            <p className="shop-error">
              {missing.length ? "Please fill in your name, phone and full address." : "Please check your email address."}
            </p>
          )}
        </div>

        <div className="shop-pay">
          {q.payOnline && online && (
            <button className="btn btn--solid shop-pay-btn" onClick={payOnline} disabled={busy}>
              {busy ? "Opening secure payment…" : `Pay ${formatINR(q.total)} securely`}
            </button>
          )}
          <button className="btn btn--accent shop-pay-btn" onClick={orderOnWhatsApp}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2z" />
            </svg>
            Order on WhatsApp
          </button>
          {q.payOnline && online && <p className="shop-fine">Cards, UPI, netbanking and wallets via Razorpay. International cards accepted.</p>}
          {q.payOnline && online === false && (
            <p className="shop-fine">Send your order on WhatsApp and Ritika will reply with a secure payment link.</p>
          )}
          {error && <p className="shop-error">{error}</p>}
        </div>
      </aside>
    </div>
  );
}
