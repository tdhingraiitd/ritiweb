import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

/** Confirms a Razorpay payment really came from Razorpay (signature check). */

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  let b: { razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string };
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: sig } = b;
  if (!o || !p || !sig) return NextResponse.json({ ok: false }, { status: 400 });

  const expected = createHmac("sha256", secret).update(`${o}|${p}`).digest("hex");
  const a = Buffer.from(expected);
  const given = Buffer.from(String(sig));
  const ok = a.length === given.length && timingSafeEqual(a, given);
  return NextResponse.json({ ok, paymentId: ok ? p : undefined }, { status: ok ? 200 : 400 });
}
