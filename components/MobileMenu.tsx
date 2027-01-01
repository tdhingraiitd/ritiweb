import { NAV } from "@/lib/nav";

export default function MobileMenu() {
  return (
    <div className="mobile-menu">
      <div className="mm-inner">
        <a className="mm-home" href="/">Home</a>
        {NAV.map((item) =>
          item.groups ? (
            <details className="mm-group" key={item.label}>
              <summary className="mm-head">{item.label}</summary>
              <div className="mm-links">
                {item.groups.map((g, gi) => (
                  <div key={g.heading ?? gi} className="mm-sub">
                    {g.heading && <span className="mm-sub-head">{g.heading}</span>}
                    {g.links.map((c) => (
                      <a key={c.label} href={c.href}>{c.label}</a>
                    ))}
                  </div>
                ))}
                {item.footer && (
                  <a className="mm-foot" href={item.footer.href}>{item.footer.label} →</a>
                )}
              </div>
            </details>
          ) : (
            <a key={item.label} className="mm-solo" href={item.href}>{item.label}</a>
          ),
        )}
        <a className="btn btn--accent mm-cta" href="/contact">Work With Me</a>
      </div>
    </div>
  );
}
