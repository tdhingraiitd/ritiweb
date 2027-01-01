import type { Metadata } from "next";
import Gallery from "@/components/shop/Gallery";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Virtual Gallery — Original Paintings by Ritika Dhingra",
  description:
    "Walk a virtual gallery of original paintings by Ritika Dhingra, hung at true scale. Look closely at the surface, preview a work on a wall, and buy directly from the artist.",
};

export default function GalleryPage() {
  const works = PRODUCTS.filter((p) => p.category === "original");
  return (
    <section className="gx-page">
      <div className="wrap gx-head">
        <div className="crumbs">
          <a href="/">Home</a> <span>/</span> <a href="/shop">Shop</a> <span>/</span> Gallery
        </div>
        <div className="gx-head-row">
          <h1 className="h-lg">
            The <em className="serif" style={{ color: "var(--accent)" }}>gallery</em>
          </h1>
          <p className="muted gx-head-tip">
            Use ← → or swipe to walk. Works are hung at true scale — the bench is 160 cm long. A red dot means sold.
          </p>
        </div>
      </div>
      <Gallery works={works} />
    </section>
  );
}
