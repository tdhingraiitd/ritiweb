import { NextResponse } from "next/server";
import { quote } from "@/lib/pricing";
import type { LineInput, ShipTo } from "@/lib/shop-config";

/**
 * Creates a Razorpay order for the cart. The amount is worked out here from the
 * catalogue, never taken from the browser.
 *
 * Needs two environment variables in Vercel (Project → Settings → Environment Variables):
 *   RAZORPAY_KEY_ID      e.g. rzp_live_xxxxxxxx (or rzp_test_… while testing)
 *   RAZORPAY_KEY_SECRET  the matching secret
 * Without them this returns 503 and the checkout falls back to WhatsApp.
 */

export const dynamic = "force-dynamic";

const clip = (s: unknown, n = 250) => String(s ?? "").slice(0, n);

export async function GET() {
  return NextResponse.json({ enabled: Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) });
}

export async function POST(req: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  let body: { lines?: LineInput[]; shipTo?: ShipTo; customer?: Record<string, string> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const shipTo: ShipTo = body.shipTo === "INTL" ? "INTL" : "IN";
  const q = quote(Array.isArray(body.lines) ? body.lines.slice(0, 50) : [], shipTo);
  if (!q.lines.length) return NextResponse.json({ error: "empty_cart" }, { status: 400 });
  if (!q.payOnline) return NextResponse.json({ error: "confirm_on_whatsapp", note: q.note }, { status: 409 });

  const c = body.customer || {};
  const items = q.lines.map((l) => `${l.qty}× ${l.product.title} (${l.variant.label})`).join("; ");
  const notes = {
    name: clip(c.name),
    email: clip(c.email),
    phone: clip(c.phone),
    address: clip([c.address, c.city, c.postcode, c.country].filter(Boolean).join(", ")),
    ship_to: shipTo === "IN" ? "India" : "International",
    items: clip(items),
    items_2: clip(items.slice(250), 250),
  };

  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Basic " + Buffer.from(`${keyId}:${secret}`).toString("base64"),
    },
    body: JSON.stringify({
      amount: q.total * 100, // paise
      currency: "INR",
      receipt: `rd-${Date.now()}`,
      notes,
    }),
  });

  if (!res.ok) {
    console.error("Razorpay order failed", res.status, await res.text());
    return NextResponse.json({ error: "payment_provider_error" }, { status: 502 });
  }
  const order = await res.json();
  return NextResponse.json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId });
}
