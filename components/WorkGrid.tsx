import { CASE_STUDIES } from "@/lib/case-studies";

/** Product Design page grid. data-cat / data-title drive the page's filter and search. */
export default function WorkGrid() {
  return (
    <div className="grid work-grid">
      {CASE_STUDIES.map((c, i) => (
        <a
          key={c.slug}
          className={`work-card reveal${i % 3 ? ` d${i % 3}` : ""}`}
          data-cat={c.cats.join(" ")}
          data-title={`${c.name} ${c.title}`}
          href={`/work/${c.slug}`}
        >
          <div className={`thumb reveal-img${c.fit === "contain" ? " is-contain" : ""}`}>
            <div className="canvas">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ph" src={c.image} alt={`${c.name} — project cover`} loading="lazy" />
            </div>
            <span className="badge">{c.tags}</span>
          </div>
          <div className="meta">
            <h3>{c.name}</h3>
          </div>
          <p className="excerpt">{c.summary}</p>
        </a>
      ))}
    </div>
  );
}
