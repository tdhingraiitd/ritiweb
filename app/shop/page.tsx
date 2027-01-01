import type { Metadata } from "next";
import ShopGrid from "@/components/shop/ShopGrid";
import FallbackImg from "@/components/FallbackImg";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop — Original Art, Prints & Stickers by Ritika Dhingra",
  description:
    "Buy original paintings, archival art prints and stickers by artist and designer Ritika Dhingra. Walk the virtual gallery, then order with secure online payment or on WhatsApp. Shipping across India and worldwide.",
  openGraph: {
    title: "Shop — Ritika Dhingra",
    description: "Original paintings, art prints and stickers. Walk the virtual gallery and take a piece home.",
    type: "website",
  },
};

export default function ShopPage() {
  const gallery = PRODUCTS.filter((p) => p.category === "original").slice(0, 3);
  return (
    <>
      <section className="page-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b2" data-parallax="0.14"></span>
        </div>
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> Shop
          </div>
          <span className="eyebrow reveal">The Studio Shop</span>
          <h1 className="display reveal d1" style={{ marginTop: "1rem" }}>
            Take a piece of the studio <em className="serif" style={{ color: "var(--accent)" }}>home.</em>
          </h1>
          <p className="lead reveal d2">
            Original paintings, archival prints and small things for sketchbooks and laptops — each one made, signed
            and packed by hand.
          </p>
        </div>
      </section>

      <section className="shop-gallery-cta-wrap">
        <div className="wrap">
          <a className="shop-gallery-cta reveal" href="/shop/gallery">
            <div className="shop-gallery-cta-art" aria-hidden="true">
              {gallery.map((p, i) => (
                <span key={p.id} className={`f f${i + 1}`}>
                  <FallbackImg src={p.image} fallback={p.fallback!} alt="" loading="lazy" />
                </span>
              ))}
            </div>
            <div className="shop-gallery-cta-text">
              <span className="eyebrow">New · Virtual gallery</span>
              <h2 className="h-lg">Walk the gallery</h2>
              <p>
                See every original hung at true scale under gallery lights, step up close to the brushwork, and
                preview a painting on a wall at home before you buy.
              </p>
              <span className="btn btn--accent">
                Enter the gallery <span className="arr">→</span>
              </span>
            </div>
          </a>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ShopGrid products={PRODUCTS} />
        </div>
      </section>

      <section className="shop-promise">
        <div className="wrap shop-promise-grid">
          <div>
            <h3>Made &amp; packed by hand</h3>
            <p>Originals come signed with a certificate of authenticity. Prints are signed on the back.</p>
          </div>
          <div>
            <h3>Ships in India &amp; worldwide</h3>
            <p>Insured courier for originals. Prints travel rolled in a tube; stickers in a stiff envelope.</p>
          </div>
          <div>
            <h3>Pay your way</h3>
            <p>Secure online payment with cards and UPI, or place your order on WhatsApp and pay once we confirm.</p>
          </div>
        </div>
      </section>
    </>
  );
}
