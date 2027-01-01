import { CASE_STUDIES } from "@/lib/case-studies";

/** Home page "Recent projects": the first three case studies, image and text alternating. */
export default function WorkShowcase() {
  return (
    <div className="real-showcase">
      {CASE_STUDIES.slice(0, 3).map((c, i) => (
        <article key={c.slug} className={`real-row reveal${i % 2 ? " flip" : ""}`}>
          <a className={`real-row-img${c.fit === "contain" ? " is-contain" : ""}`} href={`/work/${c.slug}`} tabIndex={-1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt={`${c.name} — project cover`} loading="lazy" />
          </a>
          <div className="real-row-text">
            <span className="case-card-tags">{c.tags}</span>
            <h3>{c.title}</h3>
            <p>{c.summary}</p>
            {c.results.length > 0 && (
              <div className="case-results">
                {c.results.map((r) => (
                  <div key={r.t}>
                    <strong>{r.n}</strong>
                    <span>{r.t}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="btn-row">
              <a className="btn btn--dark" href={`/work/${c.slug}`}>
                View Case Study →
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
