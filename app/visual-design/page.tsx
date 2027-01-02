import type { Metadata } from "next";
import VisualGallery from "@/components/VisualGallery";
import { VISUAL_WORK, activeVisualCategories, visualClients } from "@/lib/visual-work";

export const metadata: Metadata = {
  title: "Visual & Motion Design — Social, Video and Brand Work | Ritika Dhingra",
  description:
    "Brand identities, packaging, reels and social media design by Ritika Dhingra — including brand guidelines for Love Herbz and Aureole Farm, packaging for Tacious and Cravino, and content for POPxo and The Moms Co.",
  openGraph: { images: ["/assets/visual/branding/love-herbz-02.jpg"] },
};

export default function VisualDesignPage() {
  const cats = activeVisualCategories();
  const clients = visualClients();
  return (
    <>
      <section className="page-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b2" data-parallax="0.14"></span>
        </div>
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> <a href="/results">Work</a> <span>/</span> Visual &amp; motion design
          </div>
          <span className="eyebrow reveal">Visual &amp; motion design</span>
          <h1 className="display reveal d1" style={{ marginTop: "1rem" }}>
            Made to <em className="serif" style={{ color: "var(--accent)" }}>stop the scroll.</em>
          </h1>
          <p className="lead reveal d2">
            Brand identities, packaging, reels and social content for consumer brands — the same eye for type,
            colour and motion that shapes my product work.
          </p>
          {clients.length > 0 && (
            <p className="vw-clients reveal d3">
              <span>Brands</span> {clients.join(" · ")}
            </p>
          )}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <VisualGallery cats={cats} work={VISUAL_WORK} />
        </div>
      </section>

      <section className="end-cta">
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Need content or motion for your brand?</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Work with me <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="https://www.instagram.com/ritika.dhingra1/" target="_blank" rel="noopener">
              Follow on Instagram <span className="arr">↗</span>
            </a>
            <a className="btn btn--ghost" href="https://www.behance.net/dhingrarit64fb" target="_blank" rel="noopener">
              Behance <span className="arr">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
