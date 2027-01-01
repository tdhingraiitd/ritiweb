"use client";

import { useEffect, useState } from "react";

export default function ThankYou() {
  const [info, setInfo] = useState<{ paymentId?: string; wa?: string } | null>(null);
  useEffect(() => {
    try {
      setInfo(JSON.parse(sessionStorage.getItem("rd-last-order") || "null"));
    } catch {}
  }, []);
  return (
    <>
      <span className="eyebrow">Order received</span>
      <h1 className="display" style={{ margin: "1rem 0 1.3rem" }}>
        Thank you — it&apos;s <em className="serif" style={{ color: "var(--accent)" }}>on its way.</em>
      </h1>
      <p className="lead">
        Your payment went through{info?.paymentId ? ` (reference ${info.paymentId})` : ""}. Ritika will email or
        message you within a day to confirm dispatch and share tracking.
      </p>
      <div className="btn-row" style={{ marginTop: "2rem" }}>
        {info?.wa && (
          <a className="btn btn--accent" href={info.wa} target="_blank" rel="noopener">
            Send order details on WhatsApp
          </a>
        )}
        <a className="btn btn--ghost" href="/shop">
          Back to the shop
        </a>
      </div>
    </>
  );
}
