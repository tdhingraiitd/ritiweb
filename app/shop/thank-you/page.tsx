import type { Metadata } from "next";
import ThankYou from "@/components/shop/ThankYou";

export const metadata: Metadata = { title: "Thank you — Ritika Dhingra Shop", robots: { index: false } };

export default function ThankYouPage() {
  return (
    <section className="page-hero">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <ThankYou />
      </div>
    </section>
  );
}
