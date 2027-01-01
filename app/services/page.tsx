import type { Metadata } from "next";
import CaseCard from "@/components/CaseCard";
import NavIcon from "@/components/NavIcon";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — Product Design, UX & Design Consulting | Ritika Dhingra",
  description:
    "Product design, product strategy, UX audits, UI modernization, design systems, product workshops, teaching and corporate design training by Ritika Dhingra.",
};

export default function ServicesPage() {
  const groups = [
    { id: "design", title: "Design & consulting", blurb: "For startups and product teams building or improving digital products." },
    { id: "teaching", title: "Teaching & training", blurb: "For design schools, students and in-house teams." },
  ] as const;
  return (
    <>
      <section className="svc-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b2" data-parallax="0.14"></span>
        </div>
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> Services
          </div>
          <span className="eyebrow reveal">Services</span>
          <h1 className="display reveal d1">
            Design help for every stage of <em className="serif" style={{ color: "var(--accent)" }}>your product.</em>
          </h1>
          <p className="lead reveal d2">
            From deciding what to build, to designing it, to teaching your team to carry it forward. Every engagement is
            led by Ritika directly.
          </p>
          <div className="btn-row reveal d3">
            <a className="btn btn--accent" href="/contact">
              Book a call <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/results">See the work</a>
          </div>
        </div>
      </section>
      {groups.map((g) => (
        <section key={g.id} className="svc-section" style={{ paddingTop: g.id === "design" ? 0 : undefined }}>
          <div className="wrap">
            <span className="eyebrow">{g.title}</span>
            <p className="muted" style={{ margin: ".6rem 0 1.6rem" }}>{g.blurb}</p>
            <div className="svc-index">
              {SERVICES.filter((s) => s.group === g.id).map((s) => (
                <a key={s.slug} href={`/services/${s.slug}`} className="svc-index-card">
                  <span className="nav-card-icon">
                    <NavIcon name={s.icon} />
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.intro}</p>
                  <span className="svc-index-offers">{s.offers.map((o) => o.name).join(" · ")}</span>
                  <span className="case-card-link">Explore {s.name} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="svc-section alt">
        <div className="wrap">
          <span className="eyebrow">Proof</span>
          <h2 className="h-lg svc-h2">Recent work.</h2>
          <div className="industry-work">
            {CASE_STUDIES.slice(0, 3).map((c) => (
              <CaseCard key={c.slug} c={c} compact />
            ))}
          </div>
        </div>
      </section>
      <section className="end-cta" style={{ paddingTop: "clamp(48px, 6vw, 80px)" }}>
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Not sure which service fits?</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Book a call <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/compare">Compare your options</a>
          </div>
        </div>
      </section>
    </>
  );
}
