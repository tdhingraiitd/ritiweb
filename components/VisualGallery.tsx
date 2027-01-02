"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { brandOf, type VisualCategoryId, type VisualWork } from "@/lib/visual-work";

type Cat = { id: VisualCategoryId; name: string; blurb: string };

/** Muted looping preview that only plays while on screen */
function Preview({ w }: { w: VisualWork }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} src={w.src} poster={w.poster} muted loop playsInline preload="none" width={w.w} height={w.h} aria-hidden="true" />
  );
}

export default function VisualGallery({ cats, work }: { cats: Cat[]; work: VisualWork[] }) {
  const [cat, setCat] = useState<VisualCategoryId | "all">("all");
  const [brand, setBrand] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const inCat = cat === "all" ? work : work.filter((w) => w.cat === cat);
  const brands = [...new Set(inCat.map(brandOf).filter(Boolean))] as string[];
  const shown = brand ? inCat.filter((w) => brandOf(w) === brand) : inCat;

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("cat");
    if (q && cats.some((c) => c.id === q)) setCat(q as VisualCategoryId);
  }, [cats]);

  const choose = (id: VisualCategoryId | "all") => {
    setCat(id);
    setBrand(null);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("cat");
    else url.searchParams.set("cat", id);
    window.history.replaceState(null, "", url);
  };

  const step = useCallback(
    (d: number) => {
      setSlide(0);
      setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length));
    },
    [shown.length]
  );
  const item = open !== null ? shown[open] : null;
  const slides = item?.slides ?? [];
  const slideStep = (d: number) => setSlide((n) => (n + d + slides.length) % slides.length);
  const show = (i: number) => {
    setSlide(0);
    setOpen(i);
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      // Arrow keys page through a carousel's slides first, then move to the next piece
      const n = slides.length;
      if (e.key === "ArrowRight") n > 1 && slide < n - 1 ? setSlide(slide + 1) : step(1);
      if (e.key === "ArrowLeft") n > 1 && slide > 0 ? setSlide(slide - 1) : step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step, slide, slides.length]);

  const label = (w: VisualWork) => (w.client ? `${w.client} — ${w.title}` : w.title);

  return (
    <>
      {cats.length > 1 && (
        <div className="vw-tabs" role="tablist" aria-label="Type of work">
          <button role="tab" aria-selected={cat === "all"} className={`filter${cat === "all" ? " active" : ""}`} onClick={() => choose("all")}>
            All <span className="vw-count">{work.length}</span>
          </button>
          {cats.map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={`filter${cat === c.id ? " active" : ""}`} onClick={() => choose(c.id)}>
              {c.name} <span className="vw-count">{work.filter((w) => w.cat === c.id).length}</span>
            </button>
          ))}
        </div>
      )}
      {cat !== "all" && <p className="vw-blurb muted">{cats.find((c) => c.id === cat)?.blurb}</p>}
      {cat !== "all" && brands.length > 2 && brands.some((b) => inCat.filter((w) => brandOf(w) === b).length > 1) && (
        <div className="vw-brands" aria-label="Filter by brand">
          <button className={brand === null ? "is-on" : ""} onClick={() => setBrand(null)}>All brands</button>
          {brands.map((b) => (
            <button key={b} className={brand === b ? "is-on" : ""} onClick={() => setBrand(b)}>
              {b}
            </button>
          ))}
        </div>
      )}

      <div className="vw-grid">
        {shown.map((w, i) => (
          <figure key={w.id} className={`vw-item vw-${w.w > w.h * 1.2 ? "wide" : w.h > w.w * 1.2 ? "tall" : "square"}`}>
            {w.href ? (
              <a className="vw-media is-link" href={w.href} aria-label={`${label(w)} — see how it was built`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.src} width={w.w} height={w.h} alt={label(w)} loading="lazy" />
                <span className="vw-badges" aria-hidden="true"><span>Case study</span></span>
              </a>
            ) : (
            <button className={`vw-media${w.slides && w.slides.length > 1 ? " is-stack" : ""}`} onClick={() => show(i)} aria-label={`Open ${label(w)}`}>
              {w.kind === "video" ? (
                <Preview w={w} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={w.src} width={w.w} height={w.h} alt={label(w)} loading="lazy" />
              )}
              {((w.slides && w.slides.length > 1) || w.ai || w.scroll) && (
                <span className="vw-badges" aria-hidden="true">
                  {w.slides && w.slides.length > 1 && <span>1/{w.slides.length}</span>}
                  {w.scroll && <span>Full page</span>}
                  {w.ai && <span>AI</span>}
                </span>
              )}
              {(w.kind === "video" || w.embed) && (
                <span className="vw-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                </span>
              )}
            </button>
            )}
            <figcaption>
              <strong>{w.title}</strong>
              <span>{[w.client, w.format].filter(Boolean).join(" · ")}</span>
              {w.href && (
                <a className="vw-more" href={w.href}>
                  See how the logo was built <span className="arr">→</span>
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {item && (
        <div className="vw-lightbox" role="dialog" aria-modal="true" aria-label={label(item)} onClick={() => setOpen(null)}>
          <div className="vw-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            {item.embed ? (
              <iframe key={item.id} className="vw-embed" src={item.embed} title={label(item)} allow="autoplay; fullscreen" allowFullScreen />
            ) : item.kind === "video" ? (
              <video key={item.id} src={item.src} poster={item.poster} controls autoPlay playsInline loop />
            ) : (
              <div className={`vw-lb-slide${item.scroll ? " is-scroll" : ""}`}>
                {(slides[slide] ?? item.src).endsWith(".mp4") ? (
                  <video key={item.id + slide} src={slides[slide]} autoPlay muted loop playsInline />
                ) : item.scroll ? (
                  <div className="vw-scroll" key={item.id + slide}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={slides[slide] ?? item.src} alt={label(item)} />
                  </div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={item.id + slide} src={slides[slide] ?? item.src} alt={slides.length ? `${label(item)} — slide ${slide + 1} of ${slides.length}` : label(item)} />
                )}
                {slides.length > 1 && (
                  <>
                    <button className="vw-slide-btn is-prev" onClick={() => slideStep(-1)} aria-label="Previous slide">‹</button>
                    <button className="vw-slide-btn is-next" onClick={() => slideStep(1)} aria-label="Next slide">›</button>
                    <span className="vw-dots">
                      {slides.map((_, n) => (
                        <button key={n} className={n === slide ? "is-on" : ""} onClick={() => setSlide(n)} aria-label={`Slide ${n + 1}`} />
                      ))}
                    </span>
                  </>
                )}
              </div>
            )}
            <div className="vw-lightbox-cap">
              <strong>{item.title}</strong>
              <span>{[item.client, item.format].filter(Boolean).join(" · ")}</span>
              {item.note && <p className="vw-note">{item.note}</p>}
              {item.link && (
                <a className="vw-lb-link" href={item.link} target="_blank" rel="noopener">
                  {item.link.includes("behance.net") ? "View on Behance" : "View original"} <span className="arr">↗</span>
                </a>
              )}
            </div>
          </div>
          <button className="vw-lb-btn vw-lb-close" onClick={() => setOpen(null)} aria-label="Close">×</button>
          {shown.length > 1 && (
            <>
              <button className="vw-lb-btn vw-lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous">←</button>
              <button className="vw-lb-btn vw-lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next">→</button>
            </>
          )}
        </div>
      )}
    </>
  );
}
