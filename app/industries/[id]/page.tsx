import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseCard from "@/components/CaseCard";
import NavIcon from "@/components/NavIcon";
import { CASE_STUDIES, INDUSTRIES } from "@/lib/case-studies";
import { INDUSTRY_PAGES, getIndustryPage } from "@/lib/industries";
import { AUTHOR, SERVICES } from "@/lib/services";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return INDUSTRY_PAGES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getIndustryPage((await params).id);
  const ind = INDUSTRIES.find((i) => i.id === p?.id);
  if (!p || !ind) return {};
  return {
    title: `${ind.name} Product Design — Ritika Dhingra`,
    description: p.intro.slice(0, 160),
    openGraph: { title: `${ind.name} product design — Ritika Dhingra`, description: p.intro, type: "website" },
  };
}

export default async function IndustryPage({ params }: Params) {
  const p = getIndustryPage((await params).id);
  const ind = INDUSTRIES.find((i) => i.id === p?.id);
  if (!p || !ind) notFound();

  const cases = CASE_STUDIES.filter((c) => c.industries.includes(p.id));
  const first = cases[0];
  // Stats: only real results from this industry's case studies, labelled with the project.
  const stats: { n: string; t: string }[] = cases.flatMap((c) => c.results.map((r) => ({ n: r.n, t: `${r.t} · ${c.name}` })));
  stats.unshift({ n: String(cases.length), t: cases.length === 1 ? "Project designed in this sector" : "Projects designed in this sector" });
  // Few measured results? Fill with the projects' real facts (scope, platform…).
  for (const c of cases) for (const f of c.facts) if (stats.length < 3 && f.label !== "Role") stats.push({ n: f.value, t: `${f.label} · ${c.name}` });
  const services = p.services.map((s) => SERVICES.find((x) => x.slug === s)!).filter(Boolean);
  const others = INDUSTRIES.filter((i) => i.id !== p.id);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="svc-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b2" data-parallax="0.14"></span>
        </div>
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> <a href="/industries">Industries</a> <span>/</span> {ind.name}
          </div>
          <span className="eyebrow reveal">{p.eyebrow}</span>
          <h1 className="display reveal d1">{p.h1}</h1>
          <p className="lead reveal d2">{p.intro}</p>
          <div className="btn-row reveal d3">
            <a className="btn btn--accent" href="/contact">
              Book a call <span className="arr">→</span>
            </a>
            {first && (
              <a className="btn btn--ghost" href={`/work/${first.slug}`}>
                See the {p.short} case study
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="ind-stats-wrap">
        <div className="wrap">
          <div className="ind-stats">
            {stats.slice(0, 4).map((s) => (
              <div key={s.t}>
                <strong className={s.n.length > 7 ? "is-word" : undefined}>{s.n}</strong>
                <span>{s.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="svc-section">
        <div className="wrap">
          <span className="eyebrow">{ind.name} capabilities</span>
          <h2 className="h-lg svc-h2">Design built for {p.short}.</h2>
          <div className="ind-caps">
            {p.capabilities.map((c, i) => (
              <div key={c.title}>
                <span className="svc-step-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* We also design it */}
      <section className="svc-section alt">
        <div className="wrap ind-build">
          <div>
            <span className="eyebrow">Design it with me</span>
            <h2 className="h-lg svc-h2">Need it designed, not just reviewed?</h2>
            <p className="lead">{p.buildPitch}</p>
            <div className="btn-row" style={{ marginTop: "1.6rem" }}>
              <a className="btn btn--solid" href="/contact">
                Scope your {p.short} project <span className="arr">→</span>
              </a>
              <a className="btn btn--ghost" href={`/services/${services[0].slug}`}>
                {services[0].name}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="svc-section" id="work">
        <div className="wrap">
          <span className="eyebrow">{ind.name} case studies</span>
          <h2 className="h-lg svc-h2">{ind.name} work.</h2>
          {cases.length === 1 ? (
            <a className="svc-featured" href={`/work/${cases[0].slug}`}>
              <div className={`svc-featured-img${cases[0].fit === "contain" ? " is-contain" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cases[0].image} alt={`${cases[0].name} — project cover`} loading="lazy" />
              </div>
              <div className="svc-featured-text">
                <span className="case-card-tags">{cases[0].tags}</span>
                <h3>{cases[0].name}</h3>
                <p>{cases[0].summary}</p>
                {cases[0].results.length > 0 && (
                  <div className="case-results">
                    {cases[0].results.map((r) => (
                      <div key={r.t}>
                        <strong>{r.n}</strong>
                        <span>{r.t}</span>
                      </div>
                    ))}
                  </div>
                )}
                <span className="case-card-link">Read the case study →</span>
              </div>
            </a>
          ) : (
            <div className="industry-work">
              {cases.map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related services */}
      <section className="svc-section alt">
        <div className="wrap">
          <span className="eyebrow">Explore</span>
          <h2 className="h-lg svc-h2">Related services.</h2>
          <div className="svc-related">
            {services.map((r) => (
              <a key={r.slug} href={`/services/${r.slug}`}>
                <span className="nav-card-icon">
                  <NavIcon name={r.icon} />
                </span>
                <span>
                  <strong>{r.name}</strong>
                  <small>{r.menuNote}</small>
                </span>
              </a>
            ))}
          </div>
          <p className="svc-note">
            Other industries:{" "}
            {others.map((o, i) => (
              <span key={o.id}>
                <a href={`/industries/${o.id}`}>{o.name}</a>
                {i < others.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="svc-section" id="faq">
        <div className="wrap svc-faq-wrap">
          <span className="eyebrow">FAQ</span>
          <h2 className="h-lg svc-h2">Questions about {ind.name} design.</h2>
          <div className="svc-faq">
            {p.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Who leads this work */}
      <section className="svc-section alt">
        <div className="wrap svc-author">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={AUTHOR.photo} alt={AUTHOR.name} loading="lazy" />
          <div>
            <span className="eyebrow">Who leads this work</span>
            <h2 className="h-md">{AUTHOR.name}</h2>
            <p className="muted">{AUTHOR.role}</p>
            <p>{AUTHOR.bio}</p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="end-cta" style={{ paddingTop: "clamp(48px, 6vw, 80px)" }}>
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Building in {p.short}? Let&apos;s talk.</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Book a call <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/industries">All industries</a>
          </div>
        </div>
      </section>
    </>
  );
}
