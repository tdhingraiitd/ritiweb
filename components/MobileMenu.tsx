import { NAV } from "@/lib/nav";

export default function MobileMenu() {
  return (
    <div className="mobile-menu">
      <div className="mm-inner">
        <a className="mm-home" href="/">Home</a>
        {NAV.map((item) =>
          item.children ? (
            <div className="mm-group" key={item.label}>
              <span className="mm-head">{item.label}</span>
              {item.children.map((c) => (
                <a key={c.href} href={c.href}>{c.label}</a>
              ))}
            </div>
          ) : (
            <a key={item.label} className="mm-solo" href={item.href}>{item.label}</a>
          ),
        )}
        <a className="btn btn--solid mm-cta" href="/contact">Work With Me</a>
      </div>
    </div>
  );
}
