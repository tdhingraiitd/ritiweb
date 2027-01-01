import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare — Independent Designer vs Agency vs Freelancer vs In-house | Ritika Dhingra",
  description:
    "An honest comparison of working with an independent senior product designer, a design agency, a freelance marketplace or an in-house hire — who does the work, speed, cost structure and when each is the right choice.",
};

const COLS = ["Working with Ritika", "Design agency", "Freelance marketplace", "In-house hire"];

const ROWS: { label: string; cells: string[] }[] = [
  {
    label: "Who does the work",
    cells: [
      "Ritika, directly — the person you speak to is the person designing",
      "A team; senior people often pitch, juniors often deliver",
      "Whoever you pick; quality varies widely",
      "One employee, plus whoever you hire around them",
    ],
  },
  {
    label: "Experience level",
    cells: [
      "Senior: 10+ years across product, brand and teaching",
      "Mixed, depends on the team assigned",
      "Anywhere from beginner to expert",
      "Depends on who you can attract and afford",
    ],
  },
  {
    label: "Time to get started",
    cells: [
      "Quick — a discovery call, then a scoped proposal",
      "Slower — pitches, contracts and team scheduling",
      "Quick to hire, slower to find the right fit",
      "Slowest — months of recruiting and onboarding",
    ],
  },
  {
    label: "How you pay",
    cells: [
      "Fixed-scope projects or a monthly retainer",
      "Project fees with agency overheads built in",
      "Hourly or per-task, often lowest upfront",
      "Salary, benefits, equipment and management time",
    ],
  },
  {
    label: "Strategy as well as craft",
    cells: [
      "Yes — research, product thinking and polished UI together",
      "Usually, at a premium",
      "Usually execution only",
      "Depends on the person and their seniority",
    ],
  },
  {
    label: "Flexibility",
    cells: [
      "Scale up or pause between phases",
      "Change requests go through account management",
      "Very flexible, but less continuity",
      "Fixed capacity; hard to scale down",
    ],
  },
  {
    label: "What you keep",
    cells: [
      "Files, design system and documentation your team can run with",
      "Deliverables; the know-how often leaves with the agency",
      "Whatever was agreed, documentation varies",
      "Knowledge stays in the company — while the person stays",
    ],
  },
];

const WHEN: { title: string; text: string }[] = [
  {
    title: "Choose an independent designer when…",
    text: "you want senior thinking and hands-on craft from one accountable person, on a defined product or a focused phase of work, without agency overheads or a long hiring process.",
  },
  {
    title: "Choose an agency when…",
    text: "you need many disciplines at once — say branding, engineering and marketing together — or more capacity than one person can give.",
  },
  {
    title: "Choose a freelance marketplace when…",
    text: "the task is small and clearly defined, budget is the main constraint, and you have time to review and manage the work yourself.",
  },
  {
    title: "Choose an in-house hire when…",
    text: "design is a permanent, full-time need and you're ready to invest in recruiting, onboarding and growing someone over years.",
  },
];

export default function ComparePage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b2" data-parallax="0.14"></span>
        </div>
        <div className="wrap">
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span> Compare
          </div>
          <span className="eyebrow reveal">Compare</span>
          <h1 className="display reveal d1" style={{ marginTop: "1rem" }}>
            Find the right way to get <em className="serif" style={{ color: "var(--accent)" }}>design done.</em>
          </h1>
          <p className="lead reveal d2">
            An honest look at the four common options — including when working with me isn&apos;t the best fit.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="compare-scroll" role="region" aria-label="Comparison table" tabIndex={0}>
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Criteria</span>
                  </th>
                  {COLS.map((c, i) => (
                    <th key={c} scope="col" className={i === 0 ? "me" : ""}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.cells.map((c, i) => (
                      <td key={i} className={i === 0 ? "me" : ""}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted compare-hint">Scroll sideways to see every option.</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="h-lg" style={{ marginBottom: "2rem" }}>Which one fits you?</h2>
          <div className="when-grid">
            {WHEN.map((w, i) => (
              <div key={w.title} className={`when${i === 0 ? " when--me" : ""}`}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="end-cta">
        <div className="wrap end-cta-inner">
          <h2 className="h-lg">Not sure yet? Let&apos;s talk it through.</h2>
          <div className="btn-row">
            <a className="btn btn--solid" href="/contact">
              Book a call <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/results">See the results</a>
          </div>
        </div>
      </section>
    </>
  );
}
