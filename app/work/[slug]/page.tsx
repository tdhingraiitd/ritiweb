import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseCard from "@/components/CaseCard";
import { CASE_STUDIES, getCase } from "@/lib/case-studies";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  return {
    title: `${c.name} — Case Study | Ritika Dhingra`,
    description: c.summary.slice(0, 160),
    openGraph: { title: `${c.name} — Ritika Dhingra`, description: c.summary, images: [c.image], type: "article" },
  };
}

export default async function WorkPage({ params }: Params) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  const i = CASE_STUDIES.indexOf(c);
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
  const more = CASE_STUDIES.filter((x) => x.slug !== c.slug && x.slug !== next.slug).slice(0, 2);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.name,
    headline: c.title,
    description: c.summary,
    image: c.image,
    creator: { "@type": "Person", name: "Ritika Dhingra" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="work-hero">
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> <a href="/results">Work</a> <span>/</span> {c.name}
          </div>
          <span className="eyebrow reveal">{c.tags}</span>
          <h1 className="display reveal d1">{c.name}</h1>
          <p className="lead reveal d2">{c.title}</p>
          <dl className="work-facts reveal d3">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="work-cover-wrap">
        <div className="wrap">
          <div className={`work-cover${c.fit === "contain" ? " is-contain" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt={`${c.name} — project cover`} />
          </div>
        </div>
      </section>

      <section className="work-body">
        <div className="wrap work-grid-2">
          <div className="work-overview">
            <span className="eyebrow">Overview</span>
            {c.overview.map((p, n) => (
              <p key={n} className={n === 0 ? "lead" : undefined}>
                {p}
              </p>
            ))}
            {c.figma && (
              <div className="btn-row" style={{ marginTop: "1.8rem" }}>
                <a className="btn btn--solid" href={c.figma} target="_blank" rel="noopener">
                  View the full design in Figma <span className="arr">↗</span>
                </a>
              </div>
            )}
          </div>
          {c.results.length > 0 && (
            <aside className="work-results">
              <span className="eyebrow">Results</span>
              {c.results.map((r) => (
                <div key={r.t}>
                  <strong>{r.n}</strong>
                  <span>{r.t}</span>
                </div>
              ))}
            </aside>
          )}
        </div>
      </section>

      <section className="work-next">
        <div className="wrap">
          <a className="work-next-link" href={`/work/${next.slug}`}>
            <span className="eyebrow">Next project</span>
            <span className="work-next-title">
              {next.name} <span className="arr">→</span>
            </span>
          </a>
          <div className="industry-work" style={{ marginTop: "2.4rem" }}>
            {more.map((m) => (
              <CaseCard key={m.slug} c={m} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="end-cta">
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Have a product that needs this kind of care?</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Work with me <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/results">See all work</a>
          </div>
        </div>
      </section>
    </>
  );
}
