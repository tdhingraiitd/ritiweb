"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV, isCurrent } from "@/lib/nav";
import CartLink from "@/components/shop/CartLink";
import NavIcon from "@/components/NavIcon";

export default function Header() {
  const path = usePathname();
  const overHero = path === "/";
  const [open, setOpen] = useState<string | null>(null);
  const [shift, setShift] = useState<Record<string, number>>({});
  const panels = useRef<Record<string, HTMLDivElement | null>>({});
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  // A short delay so moving the mouse diagonally into a wide panel doesn't close it.
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  // Keep a wide panel inside the window: nudge it left or right if it would overflow.
  useLayoutEffect(() => {
    if (!open) return;
    const el = panels.current[open];
    if (!el) return;
    const prev = shift[open] ?? 0;
    const r = el.getBoundingClientRect();
    const left = r.left - prev;
    const right = r.right - prev;
    const pad = 16;
    let s = 0;
    if (right > innerWidth - pad) s = innerWidth - pad - right;
    if (left + s < pad) s = pad - left;
    if (s !== prev) setShift((m) => ({ ...m, [open]: Math.round(s) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  return (
    <header className={overHero ? "nav nav--over-hero" : "nav"}>
      {" "}
      <div className="wrap">
        {" "}
        <a className="brand" href="/">
          <span className="dot"></span>Ritika Dhingra
        </a>{" "}
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((item) =>
            item.groups ? (
              <div
                key={item.label}
                className={`nav-item has-menu${isCurrent(item, path) ? " is-current" : ""}${open === item.label ? " open" : ""}`}
                onMouseEnter={() => show(item.label)}
                onMouseLeave={hide}
                onFocus={() => show(item.label)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(null)}
                onKeyDown={(e) => e.key === "Escape" && (setOpen(null), (e.target as HTMLElement).blur())}
              >
                <a className="nav-top" href={item.href} aria-haspopup="true" aria-expanded={open === item.label}>
                  {item.label}
                  <svg className="chev" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </a>
                <div
                  className={`nav-menu nav-menu--${item.layout}`}
                  ref={(el) => void (panels.current[item.label] = el)}
                  style={{ "--shift": `${shift[item.label] ?? 0}px` } as React.CSSProperties}
                >
                  <div className="nav-menu-body">
                    {item.groups.map((g, gi) => (
                      <div className="nav-group" key={g.heading ?? gi}>
                        {g.heading && <span className="nav-group-head">{g.heading}</span>}
                        {g.links.map((c) => (
                          <a key={c.label} href={c.href} className={c.icon ? "nav-card" : undefined}>
                            {c.icon && (
                              <span className="nav-card-icon">
                                <NavIcon name={c.icon} />
                              </span>
                            )}
                            <span className="nav-link-text">
                              <span className="nav-link-label">{c.label}</span>
                              {c.note && <small>{c.note}</small>}
                            </span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                  {item.footer && (
                    <a className="nav-menu-foot" href={item.footer.href}>
                      {item.footer.label} <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <a
                key={item.label}
                className={`nav-top${isCurrent(item, path) ? " is-current" : ""}`}
                href={item.href}
              >
                {item.label}
              </a>
            ),
          )}
        </nav>{" "}
        <div className="nav-right">
          {" "}
          <button className="theme-toggle" data-theme-toggle="" aria-label="Toggle dark mode">
            <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>{" "}
          <CartLink />
          <a className="btn btn--solid nav-cta" href="/contact">
            Work With Me
          </a>{" "}
          <button className="burger" aria-label="Open menu">
            <span></span>
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </header>
  );
}
