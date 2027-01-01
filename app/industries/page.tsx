import type { Metadata } from "next";
import CaseCard from "@/components/CaseCard";
import { CASE_STUDIES, INDUSTRIES } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Industries — Ritika Dhingra, Product Designer",
  description:
    "Product design experience across SaaS and analytics, fintech, government and public services, commerce, health and wellness, and enterprise design systems.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b2" data-parallax="0.14"></span>
        </div>
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> Industries
          </div>
          <span className="eyebrow reveal">Industries</span>
          <h1 className="display reveal d1" style={{ marginTop: "1rem" }}>
            Different sectors, <em className="serif" style={{ color: "var(--accent)" }}>same care.</em>
          </h1>
          <p className="lead reveal d2">
            Every industry has its own users, rules and risks. Here&apos;s where I&apos;ve worked, and what came of it.
          </p>
          <nav className="chip-row reveal d3" aria-label="Jump to industry">
            {INDUSTRIES.map((i) => (
              <a key={i.id} className="filter" href={`/industries/${i.id}`}>
                {i.name}
              </a>
            ))}
          </nav>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          {INDUSTRIES.map((i) => {
            const work = CASE_STUDIES.filter((c) => c.industries.includes(i.id));
            return (
              <div className="industry" id={i.id} key={i.id}>
                <div className="industry-head">
                  <h2 className="h-md">
                    <a href={`/industries/${i.id}`}>{i.name}</a>
                  </h2>
                  <p className="muted">{i.blurb}</p>
                  <a className="case-card-link" href={`/industries/${i.id}`} style={{ display: "inline-block", marginTop: "1rem" }}>
                    Explore {i.name} →
                  </a>
                </div>
                <div className="industry-work">
                  {work.map((c) => (
                    <CaseCard key={c.slug} c={c} compact />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="end-cta">
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Working in another space?</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Tell me about it <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/results">See all results</a>
          </div>
        </div>
      </section>
    </>
  );
}
