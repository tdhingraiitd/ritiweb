import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseCard from "@/components/CaseCard";
import NavIcon from "@/components/NavIcon";
import { CASE_STUDIES } from "@/lib/case-studies";
import { AUTHOR, SERVICES, getService } from "@/lib/services";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: `${s.name} — Ritika Dhingra, Product Designer`,
    description: s.intro.slice(0, 160),
    openGraph: { title: `${s.name} — Ritika Dhingra`, description: s.intro, type: "website" },
  };
}

const COMPARE_ROWS = [
  ["Who does the work", "A team; seniors pitch, juniors often deliver", "Varies widely", "Ritika, directly"],
  ["Strategy and craft together", "Usually, at a premium", "Usually craft only", "Yes — thinking and polished UI"],
  ["Design system and handover", "Often extra", "Rarely included", "Included, developer-ready"],
  ["After handover", "New contract", "Moves on", "Design QA and support available"],
];

export default async function ServicePage({ params }: Params) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const cases = s.cases.map((c) => CASE_STUDIES.find((x) => x.slug === c)!).filter(Boolean);
  const featured = s.featured ? CASE_STUDIES.find((x) => x.slug === s.featured) : undefined;
  const rest = cases.filter((c) => c.slug !== featured?.slug);
  const related = s.related.map((r) => SERVICES.find((x) => x.slug === r)!).filter(Boolean);
  const isDesign = s.group === "design";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.intro,
    provider: { "@type": "Person", name: AUTHOR.name, jobTitle: AUTHOR.role },
    areaServed: "Worldwide",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, faqSchema]) }} />

      {/* 1. Hero */}
      <section className="svc-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b2" data-parallax="0.14"></span>
        </div>
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> <a href="/services">Services</a> <span>/</span> {s.name}
          </div>
          <span className="eyebrow reveal">{s.eyebrow}</span>
          <h1 className="display reveal d1">{s.h1}</h1>
          <p className="lead reveal d2">{s.intro}</p>
          <div className="btn-row reveal d3">
            <a className="btn btn--accent" href="/contact">
              Book a call <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="#engage">Ways to work together</a>
            {cases.length > 0 && (
              <a className="svc-link" href="#work">
                See the case studies →
              </a>
            )}
          </div>
        </div>
      </section>

      {/* 2. Summary + 3. Who leads it */}
      <section className="svc-summary">
        <div className="wrap svc-summary-grid">
          <div className="svc-summary-text">
            {s.summary.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <aside className="svc-person">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={AUTHOR.photo} alt={AUTHOR.name} loading="lazy" />
            <div>
              <strong>{AUTHOR.name}</strong>
              <span>{AUTHOR.role}</span>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. Ways to engage */}
      <section className="svc-section" id="engage">
        <div className="wrap">
          <span className="eyebrow">Ways to engage</span>
          <h2 className="h-lg svc-h2">
            {s.offers.length === 2 ? "Two ways to work together." : "Ways to work together."}
          </h2>
          <div className="svc-offers">
            {s.offers.map((o) => (
              <a key={o.id} className="svc-offer" href={`#${o.id}`}>
                <span className="svc-offer-label">{o.label}</span>
                <h3>{o.name}</h3>
                <p>{o.pitch}</p>
                <ul>
                  {o.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <span className="svc-offer-more">How it works →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Each offer in detail */}
      {s.offers.map((o, oi) => (
        <section key={o.id} className={`svc-section svc-detail${oi % 2 ? "" : " alt"}`} id={o.id}>
          <div className="wrap">
            <span className="eyebrow">
              {o.name} · {o.label}
            </span>
            <h2 className="h-lg svc-h2">{o.pitch}</h2>
            <ol className="svc-timeline" aria-label={`${o.name} stages`}>
              {o.steps.map((st, i) => (
                <li key={st.title}>
                  <span className="svc-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="svc-step-t">{st.title}</span>
                </li>
              ))}
            </ol>
            <div className="svc-steps">
              {o.steps.map((st, i) => (
                <div key={st.title} className="svc-step">
                  <span className="svc-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                  <p className="svc-deliv">
                    <strong>Deliverable:</strong> {st.deliverable}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* 6. Who it's for */}
      <section className="svc-section" id="fit">
        <div className="wrap svc-two">
          <div>
            <span className="eyebrow">Who it&apos;s for</span>
            <h2 className="h-lg svc-h2">A good fit if…</h2>
            <ul className="svc-list svc-list--yes">
              {s.fit.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="svc-h3">Not a fit</h3>
            <ul className="svc-list svc-list--no">
              {s.notFit.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Included / out of scope */}
      <section className="svc-section alt" id="included">
        <div className="wrap svc-two">
          <div>
            <span className="eyebrow">What&apos;s included</span>
            <h2 className="h-lg svc-h2">What you get.</h2>
            <ul className="svc-list svc-list--yes svc-cols">
              {s.included.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="svc-h3">Out of scope</h3>
            <ul className="svc-list svc-list--no">
              {s.outOfScope.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Teaching topics */}
      {s.topics && (
        <section className="svc-section" id="topics">
          <div className="wrap">
            <span className="eyebrow">Topics</span>
            <h2 className="h-lg svc-h2">What sessions cover.</h2>
            <div className="svc-topics">
              {s.topics.map((t, i) => (
                <div key={t.title}>
                  <span className="svc-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Case studies */}
      {cases.length > 0 && (
        <section className="svc-section" id="work">
          <div className="wrap">
            <span className="eyebrow">Case studies</span>
            <h2 className="h-lg svc-h2">{s.name} work I&apos;ve led.</h2>
            {featured && (
              <a className="svc-featured" href={`/work/${featured.slug}`}>
                <div className={`svc-featured-img${featured.fit === "contain" ? " is-contain" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={featured.image} alt={`${featured.name} — project cover`} loading="lazy" />
                </div>
                <div className="svc-featured-text">
                  <span className="case-card-tags">Featured · {featured.tags}</span>
                  <h3>{featured.name}</h3>
                  <p>{featured.summary}</p>
                  {featured.results.length > 0 && (
                    <div className="case-results">
                      {featured.results.map((r) => (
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
            )}
            {rest.length > 0 && (
              <div className="industry-work" style={{ marginTop: "2rem" }}>
                {rest.map((c) => (
                  <CaseCard key={c.slug} c={c} compact />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9. Comparison */}
      {isDesign && (
        <section className="svc-section alt">
          <div className="wrap">
            <span className="eyebrow">Compare</span>
            <h2 className="h-lg svc-h2">An agency, a freelancer, or working with me.</h2>
            <div className="compare-scroll" role="region" aria-label="Comparison" tabIndex={0}>
              <table className="compare">
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Criteria</span>
                    </th>
                    <th scope="col">Design agency</th>
                    <th scope="col">Freelance marketplace</th>
                    <th scope="col" className="me">
                      Working with Ritika
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((c, i) => (
                        <td key={i} className={i === 2 ? "me" : ""}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="svc-note">
              <a href="/compare">See the full comparison, including in-house hires →</a>
            </p>
          </div>
        </section>
      )}

      {/* 10. Pricing */}
      <section className="svc-section" id="pricing">
        <div className="wrap">
          <span className="eyebrow">Pricing</span>
          <h2 className="h-lg svc-h2">No price list. Scoped and quoted on a call.</h2>
          <div className="svc-pricing">
            {s.offers.map((o) => (
              <div key={o.id}>
                <span className="svc-offer-label">{o.label}</span>
                <h3>{o.name}</h3>
                <p>{o.pitch}</p>
                <a href="/contact">Get a quote →</a>
              </div>
            ))}
            <div>
              <span className="svc-offer-label">After handover</span>
              <h3>Ongoing support</h3>
              <p>Design QA, iterations and new features as your product grows — monthly, scoped on a call.</p>
              <a href="/contact">Ask about support →</a>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Related services */}
      <section className="svc-section alt">
        <div className="wrap">
          <span className="eyebrow">Related services</span>
          <h2 className="h-lg svc-h2">Often paired with…</h2>
          <div className="svc-related">
            {related.map((r) => (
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
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="svc-section" id="faq">
        <div className="wrap svc-faq-wrap">
          <span className="eyebrow">FAQ</span>
          <h2 className="h-lg svc-h2">Questions about {s.name}.</h2>
          <div className="svc-faq">
            {s.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Who leads this work */}
      <section className="svc-section alt">
        <div className="wrap svc-author">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={AUTHOR.photo} alt={AUTHOR.name} loading="lazy" />
          <div>
            <span className="eyebrow">Who leads this work</span>
            <h2 className="h-md">{AUTHOR.name}</h2>
            <p className="muted">{AUTHOR.role}</p>
            <p>{AUTHOR.bio}</p>
            <p className="svc-updated">Last updated {AUTHOR.updated}</p>
          </div>
        </div>
      </section>

      {/* 14. Closing CTA */}
      <section className="end-cta" style={{ paddingTop: "clamp(48px, 6vw, 80px)" }}>
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Ready to talk about {s.name}?</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Book a call <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/services">All services</a>
          </div>
        </div>
      </section>
    </>
  );
}
