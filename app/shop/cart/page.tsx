import type { Metadata } from "next";
import Checkout from "@/components/shop/Checkout";

export const metadata: Metadata = {
  title: "Your bag — Ritika Dhingra Shop",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <section className="shop-product">
      <div className="wrap">
        <div className="crumbs">
          <a href="/">Home</a> <span>/</span> <a href="/shop">Shop</a> <span>/</span> Bag
        </div>
        <h1 className="h-xl" style={{ marginBottom: "2rem" }}>Your bag</h1>
        <Checkout />
      </div>
    </section>
  );
}
