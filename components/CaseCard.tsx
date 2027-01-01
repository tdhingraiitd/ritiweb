import type { CaseStudy } from "@/lib/case-studies";

export default function CaseCard({ c, compact = false }: { c: CaseStudy; compact?: boolean }) {
  return (
    <a className={`case-card${compact ? " case-card--compact" : ""}`} href={`/work/${c.slug}`}>
      <div className={`case-card-img${c.fit === "contain" ? " is-contain" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.image} alt={`${c.name} — project cover`} loading="lazy" />
      </div>
      <div className="case-card-body">
        <span className="case-card-tags">{c.tags}</span>
        <h3>{c.name}</h3>
        <p>{compact ? c.title : c.summary}</p>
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
        <span className="case-card-link">View the case study →</span>
      </div>
    </a>
  );
}
