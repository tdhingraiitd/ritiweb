import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VisualGallery from "@/components/VisualGallery";
import { BRAND_STUDIES, getBrandStudy } from "@/lib/brand-studies";
import { VISUAL_WORK } from "@/lib/visual-work";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return BRAND_STUDIES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const b = getBrandStudy((await params).slug);
  if (!b) return {};
  return {
    title: `${b.name} — Logo & Brand Identity Case Study | Ritika Dhingra`,
    description: `How the ${b.name} logo and brand identity were built, step by step: ${b.steps.map((s) => s.title.toLowerCase()).slice(0, 5).join(", ")} and more.`,
    openGraph: { images: [b.cover], type: "article" },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function BrandStudyPage({ params }: Params) {
  const b = getBrandStudy((await params).slug);
  if (!b) notFound();
  const i = BRAND_STUDIES.indexOf(b);
  const next = BRAND_STUDIES[(i + 1) % BRAND_STUDIES.length];
  const book = VISUAL_WORK.filter((w) => w.brandStudy === b.slug).map((w) => ({ ...w, href: undefined }));
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How the ${b.name} brand identity was built`,
    image: b.cover,
    step: b.steps.map((s, n) => ({ "@type": "HowToStep", position: n + 1, name: s.title, text: s.body.join(" ") })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="work-hero">
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> <a href="/visual-design?cat=branding">Branding &amp; packaging</a> <span>/</span> {b.name}
          </div>
          <span className="eyebrow reveal">Brand identity · {b.year}</span>
          <h1 className="display reveal d1">{b.name}</h1>
          <p className="lead reveal d2">{b.title}</p>
          <dl className="work-facts reveal d3">
            {b.facts.map((f) => (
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
          <figure className="work-cover work-cover--screen">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.cover} alt={`${b.name} logo`} />
          </figure>
        </div>
      </section>

      <section className="work-body">
        <div className="wrap work-grid-2">
          <div className="work-overview">
            <span className="eyebrow">The idea</span>
            {b.intro.map((p, n) => (
              <p key={n} className={n === 0 ? "lead" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <aside className="bs-index">
            <span className="eyebrow">How it was built</span>
            <ol>
              {b.steps.map((s, n) => (
                <li key={s.title}>
                  <a href={`#step-${n + 1}`}>
                    <span>{pad(n + 1)}</span> {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="bs-steps">
        <div className="wrap">
          <div className="bs-steps-head">
            <span className="eyebrow">Step by step</span>
            <h2 className="h-lg">From a name to a brand system</h2>
          </div>
          {b.steps.map((s, n) => (
            <article key={s.title} id={`step-${n + 1}`} className={`bs-step reveal${n % 2 ? " is-flip" : ""}`}>
              <div className="bs-step-text">
                <span className="bs-step-no">{pad(n + 1)}</span>
                <h3>{s.title}</h3>
                {s.body.map((p, k) => (
                  <p key={k}>{p}</p>
                ))}
                {s.chips && (
                  <div className="bs-chips">
                    {s.chips.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className={`bs-step-media${s.images.length > 1 ? " is-multi" : ""}`}>
                {s.images.map((im) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={im.src} src={im.src} alt={im.alt} loading="lazy" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bs-system">
        <div className="wrap bs-system-grid">
          <div>
            <span className="eyebrow">Colour</span>
            {b.palette.map((g) => (
              <div key={g.group} className="bs-palette">
                <h3>{g.group}</h3>
                <div className="bs-swatches">
                  {g.colors.map((c) => (
                    <div key={c} className="bs-swatch">
                      <span style={{ background: c }} />
                      <code>{c}</code>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div>
            <span className="eyebrow">Typeface</span>
            <div className="bs-type">
              <strong>{b.type.sample}</strong>
              <h3>{b.type.name}</h3>
              <p className="muted">{b.type.note}</p>
            </div>
          </div>
        </div>
      </section>

      {book.length > 0 && (
        <section className="bs-book">
          <div className="wrap">
            <span className="eyebrow">The guidelines</span>
            <h2 className="h-lg" style={{ margin: ".8rem 0 1.6rem" }}>Page through the brand book</h2>
            <div className="bs-book-tile">
              <VisualGallery cats={[]} work={book} />
            </div>
          </div>
        </section>
      )}

      <section className="work-next">
        <div className="wrap">
          <a className="work-next-link" href={`/visual-design/${next.slug}`}>
            <span className="eyebrow">Next brand</span>
            <span className="work-next-title">
              {next.name} <span className="arr">→</span>
            </span>
          </a>
        </div>
      </section>

      <section className="end-cta">
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Need a brand that tells its own story?</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Work with me <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/visual-design?cat=branding">More branding work</a>
          </div>
        </div>
      </section>
    </>
  );
}
