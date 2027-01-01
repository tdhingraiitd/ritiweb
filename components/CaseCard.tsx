import FallbackImg from "@/components/FallbackImg";
import type { CaseStudy } from "@/lib/case-studies";

export default function CaseCard({ c, compact = false }: { c: CaseStudy; compact?: boolean }) {
  return (
    <a className={`case-card${compact ? " case-card--compact" : ""}`} href={`/${c.slug}`}>
      <div className="case-card-img">
        <FallbackImg src={c.image} fallback={c.fallback} alt="" loading="lazy" />
      </div>
      <div className="case-card-body">
        <span className="case-card-tags">{c.tags}</span>
        <h3>
          {c.name} <span>— {c.title}</span>
        </h3>
        {!compact && <p>{c.summary}</p>}
        <div className="case-results">
          {c.results.map((r) => (
            <div key={r.t}>
              <strong>{r.n}</strong>
              <span>{r.t}</span>
            </div>
          ))}
        </div>
        <span className="case-card-link">Read the case study →</span>
      </div>
    </a>
  );
}
