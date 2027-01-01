import type { Metadata } from "next";
import CaseCard from "@/components/CaseCard";
import { CASE_STUDIES, INDUSTRIES } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Results — Product Design Case Studies by Ritika Dhingra",
  description:
    "Product design case studies by Ritika Dhingra: SaaS admin and analytics, healthcare dashboards, a home-renovation marketplace, travel management, e-commerce brand and website, and GST invoicing — with the results each achieved.",
};

export default function ResultsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b2" data-parallax="0.14"></span>
        </div>
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> Results
          </div>
          <span className="eyebrow reveal">Results</span>
          <h1 className="display reveal d1" style={{ marginTop: "1rem" }}>
            Design that <em className="serif" style={{ color: "var(--accent)" }}>moves the numbers.</em>
          </h1>
          <p className="lead reveal d2">
            Six projects, the problems behind them, and what changed once they shipped.
          </p>
          <div className="chip-row reveal d3">
            {INDUSTRIES.map((i) => (
              <a key={i.id} className="filter" href={`/industries/${i.id}`}>
                {i.name}
              </a>
            ))}
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap case-grid">
          {CASE_STUDIES.map((c) => (
            <CaseCard key={c.slug} c={c} />
          ))}
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <a className="vw-band" href="/visual-design">
            <span>
              <span className="eyebrow">Also</span>
              <strong>Visual &amp; motion design</strong>
              <span className="muted">Brand identities, packaging, reels and social content for consumer brands.</span>
            </span>
            <span className="arr">→</span>
          </a>
        </div>
      </section>
      <section className="end-cta">
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Want results like these?</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Work with me <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/compare">Compare your options</a>
          </div>
        </div>
      </section>
    </>
  );
}
