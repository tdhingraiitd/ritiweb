"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { formatINR, type Product } from "@/lib/products";
import { waLink } from "@/lib/whatsapp";

/* ---------- helpers ---------- */

/** "90 × 120 cm" → { w: 90, h: 120 } (width × height). */
function dims(p: Product) {
  const m = (p.size || "").match(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)/);
  return m ? { w: parseFloat(m[1]), h: parseFloat(m[2]) } : { w: 80, h: 100 };
}

/** Ask the image service for a crop in the painting's real proportions. */
function artSrc(url: string, w: number, h: number, long = 1400) {
  const W = Math.round(w >= h ? long : (long * w) / h);
  const H = Math.round(h >= w ? long : (long * h) / w);
  if (url.includes("images.unsplash.com"))
    return url.replace(/([?&])w=\d+/, `$1w=${W}`).replace(/([?&])h=\d+/, `$1h=${H}`);
  if (url.includes("picsum.photos")) return url.replace(/\/\d+\/\d+$/, `/${W}/${H}`);
  return url;
}

type Wall = "white" | "charcoal" | "sage";
type Frame = "none" | "black" | "oak";

const WALLS: Record<Wall, string> = { white: "Warm white", charcoal: "Charcoal", sage: "Sage" };
const FRAMES: Record<Frame, string> = { none: "Unframed", black: "Black frame", oak: "Oak frame" };

/* ---------- painting ---------- */

function Painting({
  p,
  cm,
  frame,
  onClick,
  sizes,
}: {
  p: Product;
  cm: number;
  frame: Frame;
  onClick?: () => void;
  sizes?: number;
}) {
  const d = dims(p);
  const [failed, setFailed] = useState(false);
  const src = failed && p.fallback ? artSrc(p.fallback, d.w, d.h, sizes) : artSrc(p.image, d.w, d.h, sizes);
  return (
    <button
      type="button"
      className={`gx-painting gx-frame-${frame}`}
      style={{ width: d.w * cm, height: d.h * cm }}
      onClick={onClick}
      aria-label={`Look closer at ${p.title}`}
      tabIndex={onClick ? 0 : -1}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={p.title} draggable={false} onError={() => !failed && setFailed(true)} />
    </button>
  );
}

/* ---------- up close (loupe) ---------- */

function UpClose({ p, onClose }: { p: Product; onClose: () => void }) {
  const d = dims(p);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [failed, setFailed] = useState(false);
  const src = artSrc(failed && p.fallback ? p.fallback : p.image, d.w, d.h, 2400);
  return (
    <div className="gx-overlay gx-closeup" role="dialog" aria-modal="true" aria-label={`${p.title}, up close`}>
      <button className="gx-x" onClick={onClose} aria-label="Close">×</button>
      <div
        className={`gx-closeup-stage${zoom ? " zoom" : ""}`}
        style={{ aspectRatio: `${d.w} / ${d.h}` }}
        onClick={() => setZoom((z) => !z)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={p.title}
          draggable={false}
          onError={() => !failed && setFailed(true)}
          style={{ transformOrigin: `${pos.x}% ${pos.y}%` }}
        />
      </div>
      <p className="gx-hint">{zoom ? "Move to explore the surface · tap to zoom out" : "Tap the painting to look closer"}</p>
    </div>
  );
}

/* ---------- view on a wall ---------- */

function RoomView({ p, frame, onClose }: { p: Product; frame: Frame; onClose: () => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const [wall, setWall] = useState<Wall | "photo">("white");
  const [photo, setPhoto] = useState<string | null>(null);
  const [W, setW] = useState(900);
  const [H, setH] = useState(506);
  // Own-photo mode: painting position (%) and width (% of photo width)
  const [pos, setPos] = useState({ x: 50, y: 38 });
  const [pw, setPw] = useState(28);
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const d = dims(p);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      setW(el.clientWidth);
      setH(el.clientHeight);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, []);

  useEffect(() => () => void (photo && URL.revokeObjectURL(photo)), [photo]);

  // Living-room scene, everything to true scale: fit 360 cm of wall across and
  // enough height for the floor, the sofa, a 25 cm gap and the painting.
  const floor = H * 0.12;
  const cm = Math.min(W / 360, (H - floor) / (86 + 25 + d.h + 30));

  return (
    <div className="gx-overlay gx-room" role="dialog" aria-modal="true" aria-label={`${p.title} on a wall`}>
      <button className="gx-x" onClick={onClose} aria-label="Close">×</button>
      <div className="gx-room-head">
        <div>
          <strong>{p.title}</strong> <span className="muted">· {p.size}, shown to scale</span>
        </div>
        <div className="gx-seg" role="group" aria-label="Wall">
          {(Object.keys(WALLS) as Wall[]).map((k) => (
            <button key={k} className={wall === k ? "on" : ""} onClick={() => setWall(k)}>
              {WALLS[k]}
            </button>
          ))}
          <label className={`gx-upload${wall === "photo" ? " on" : ""}`}>
            Your wall
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                setPhoto(URL.createObjectURL(f));
                setWall("photo");
              }}
            />
          </label>
        </div>
      </div>

      {wall !== "photo" || !photo ? (
        <div ref={stage} className={`gx-room-stage gx-wall-${wall === "photo" ? "white" : wall}`}>
          <div className="gx-room-art" style={{ bottom: floor + (86 + 25) * cm + "px" }}>
            <Painting p={p} cm={cm} frame={frame} sizes={1200} />
          </div>
          <svg className="gx-sofa" viewBox="0 0 220 90" style={{ width: 220 * cm, height: 90 * cm }} aria-hidden="true">
            <rect x="6" y="28" width="208" height="40" rx="10" className="s1" />
            <rect x="0" y="40" width="26" height="40" rx="9" className="s2" />
            <rect x="194" y="40" width="26" height="40" rx="9" className="s2" />
            <rect x="20" y="52" width="180" height="26" rx="6" className="s2" />
            <rect x="24" y="80" width="6" height="10" className="s3" />
            <rect x="190" y="80" width="6" height="10" className="s3" />
            <rect x="48" y="36" width="34" height="22" rx="6" className="s4" />
            <rect x="140" y="38" width="30" height="20" rx="6" className="s5" />
          </svg>
          <svg className="gx-plant" viewBox="0 0 60 150" style={{ width: 60 * cm, height: 150 * cm }} aria-hidden="true">
            <path d="M30 95C10 70 6 40 18 14c8 22 10 50 12 81zM30 95c20-28 26-54 14-84-8 26-12 56-14 84zM30 98C8 86-2 64 2 44c12 18 22 36 28 54zM30 98c22-10 30-32 28-52-14 16-22 34-28 52z" className="p1" />
            <path d="M14 104h32l-5 46H19z" className="p2" />
          </svg>
          <div className="gx-room-floor" />
          <p className="gx-room-scale">Sofa is 220 cm wide for scale</p>
        </div>
      ) : (
        <div
          ref={stage}
          className="gx-room-stage gx-room-photo"
          onPointerMove={(e) => {
            if (!drag.current) return;
            const r = e.currentTarget.getBoundingClientRect();
            setPos({
              x: Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100 - drag.current.dx)),
              y: Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100 - drag.current.dy)),
            });
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="gx-room-photo-bg" src={photo} alt="Your wall" draggable={false} />
          <div
            className="gx-room-drag"
            style={{ left: pos.x + "%", top: pos.y + "%", width: pw + "%" }}
            onPointerDown={(e) => {
              const r = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect();
              drag.current = {
                dx: ((e.clientX - r.left) / r.width) * 100 - pos.x,
                dy: ((e.clientY - r.top) / r.height) * 100 - pos.y,
              };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
          >
            <Painting p={p} cm={((pw / 100) * W) / d.w} frame={frame} sizes={1200} />
          </div>
          <div className="gx-room-photo-tools">
            <label>
              Size
              <input type="range" min={6} max={80} value={pw} onChange={(e) => setPw(Number(e.target.value))} />
            </label>
            <span className="muted">Drag the painting into place. Your photo stays on your device.</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- gallery ---------- */

export default function Gallery({ works }: { works: Product[] }) {
  const { add, lines } = useCart();
  const room = useRef<HTMLDivElement>(null);
  const [availableOnly, setAvailableOnly] = useState(false);
  const list = useMemo(() => (availableOnly ? works.filter((w) => !w.sold) : works), [works, availableOnly]);
  const [i, setI] = useState(0);
  const [size, setSize] = useState({ w: 1200, h: 700 });
  const [wall, setWall] = useState<Wall>("white");
  const [frame, setFrame] = useState<Frame>("black");
  const [closeup, setCloseup] = useState<Product | null>(null);
  const [roomView, setRoomView] = useState<Product | null>(null);
  const [drag, setDrag] = useState(0);
  const start = useRef<{ x: number; t: number } | null>(null);
  const wheelLock = useRef(0);

  // Start at ?art=<slug>, and on a dark wall if the site is in dark mode.
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("art");
    const at = works.findIndex((w) => w.slug === slug);
    if (at > 0) setI(at);
    if (document.documentElement.getAttribute("data-theme") === "dark") setWall("charcoal");
  }, [works]);

  useLayoutEffect(() => {
    const el = room.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => setI((x) => Math.min(x, Math.max(0, list.length - 1))), [list.length]);

  const go = useCallback((n: number) => setI(() => Math.max(0, Math.min(list.length - 1, n))), [list.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (closeup || roomView) {
        if (e.key === "Escape") {
          setCloseup(null);
          setRoomView(null);
        }
        return;
      }
      if ((e.target as HTMLElement)?.closest?.("input, select, textarea")) return;
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go, closeup, roomView]);

  useEffect(() => {
    document.body.style.overflow = closeup || roomView ? "hidden" : "";
    return () => void (document.body.style.overflow = "");
  }, [closeup, roomView]);

  const mobile = size.w < 760;
  // Each work gets a "bay" of wall; neighbours peek in at the sides on wider screens.
  const bay = mobile ? size.w : Math.min(940, size.w * 0.64);
  const wallH = size.h * (mobile ? 0.62 : 0.74);
  // Pixels per centimetre, the same for every work so sizes compare truthfully.
  // On phones the label sits under the painting, so the painting gets less height.
  const cm = Math.max(1, Math.min((wallH * (mobile ? 0.5 : 0.82)) / 125, (bay * (mobile ? 0.72 : 0.58)) / 125));
  const offset = (size.w - bay) / 2 - i * bay + drag;
  const cur = list[i];

  if (!cur) return <p className="muted wrap">No works to show.</p>;

  return (
    <div className={`gx gx-wall-${wall}`}>
      <div
        ref={room}
        className="gx-room-main"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button, a, input, label")) return;
          start.current = { x: e.clientX, t: Date.now() };
        }}
        onPointerMove={(e) => start.current && setDrag(e.clientX - start.current.x)}
        onPointerUp={(e) => {
          if (!start.current) return;
          const dx = e.clientX - start.current.x;
          start.current = null;
          setDrag(0);
          if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => {
          start.current = null;
          setDrag(0);
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.2 || Math.abs(e.deltaX) < 20) return;
          const now = Date.now();
          if (now - wheelLock.current < 450) return;
          wheelLock.current = now;
          go(i + (e.deltaX > 0 ? 1 : -1));
        }}
      >
        <div className="gx-ceiling" aria-hidden="true" />
        <div className="gx-floor" aria-hidden="true" />
        <div className="gx-bench" aria-hidden="true" style={{ width: 160 * cm, height: 45 * cm }} />

        <div
          className={`gx-track${drag ? " dragging" : ""}`}
          style={{ transform: `translate3d(${offset}px,0,0)` }}
          aria-live="polite"
        >
          {list.map((p, n) => {
            const active = n === i;
            const near = Math.abs(n - i) <= 2;
            return (
              <div
                key={p.id}
                className={`gx-bay${active ? " active" : ""}`}
                style={{ width: bay, height: wallH }}
                aria-hidden={!active}
              >
                <div className="gx-spot" aria-hidden="true" />
                <div className="gx-hang">
                  {near ? (
                    <Painting
                      p={p}
                      cm={cm}
                      frame={frame}
                      onClick={active ? () => setCloseup(p) : () => go(n)}
                    />
                  ) : (
                    <div style={{ width: dims(p).w * cm, height: dims(p).h * cm }} />
                  )}
                  <div className="gx-plaque">
                    <span className={`gx-dot${p.sold ? " sold" : ""}`} title={p.sold ? "Sold" : "Available"} />
                    <h2>{p.title}</h2>
                    <p>
                      Ritika Dhingra{p.year ? `, ${p.year}` : ""}
                      <br />
                      {p.medium}
                      <br />
                      {p.size}
                    </p>
                    <p className="gx-price">{p.sold ? "Sold" : formatINR(p.variants[0].price)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="gx-arrow prev" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous work">
          ←
        </button>
        <button
          className="gx-arrow next"
          onClick={() => go(i + 1)}
          disabled={i === list.length - 1}
          aria-label="Next work"
        >
          →
        </button>
      </div>

      <div className="gx-bar">
        <div className="gx-bar-actions">
          {cur.sold ? (
            <a
              className="btn btn--accent"
              href={waLink(`Hi Ritika, I love "${cur.title}" (now sold) — I'd like to commission a similar piece. Can we discuss?`)}
              target="_blank"
              rel="noopener"
            >
              Commission similar
            </a>
          ) : lines.some((l) => l.id === cur.id) ? (
            <a className="btn btn--solid" href="/shop/cart">In your bag — checkout →</a>
          ) : (
            <button className="btn btn--solid" onClick={() => add(cur.id, cur.variants[0].id)}>
              Add to bag · {formatINR(cur.variants[0].price)}
            </button>
          )}
          <button className="btn btn--ghost" onClick={() => setRoomView(cur)}>View on a wall</button>
          <button className="btn btn--ghost" onClick={() => setCloseup(cur)}>Up close</button>
          <a className="btn btn--ghost" href={`/shop/${cur.slug}`}>Details</a>
        </div>
        <div className="gx-bar-settings">
          <span className="gx-count">
            {i + 1} / {list.length}
          </span>
          <label className="shop-select">
            <span className="sr-only">Wall colour</span>
            <select value={wall} onChange={(e) => setWall(e.target.value as Wall)}>
              {(Object.keys(WALLS) as Wall[]).map((k) => (
                <option key={k} value={k}>{WALLS[k]} wall</option>
              ))}
            </select>
          </label>
          <label className="shop-select">
            <span className="sr-only">Frame</span>
            <select value={frame} onChange={(e) => setFrame(e.target.value as Frame)}>
              {(Object.keys(FRAMES) as Frame[]).map((k) => (
                <option key={k} value={k}>{FRAMES[k]}</option>
              ))}
            </select>
          </label>
          <label className="shop-check">
            <input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} />
            Available only
          </label>
        </div>
        <div className="gx-thumbs" role="tablist" aria-label="All works">
          {list.map((p, n) => {
            const d = dims(p);
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={n === i}
                className={n === i ? "on" : ""}
                onClick={() => go(n)}
                title={p.title}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={artSrc(p.image, d.w, d.h, 160)} alt={p.title} loading="lazy" />
                {p.sold && <span className="gx-dot sold" />}
              </button>
            );
          })}
        </div>
      </div>

      {closeup && <UpClose p={closeup} onClose={() => setCloseup(null)} />}
      {roomView && <RoomView p={roomView} frame={frame} onClose={() => setRoomView(null)} />}
    </div>
  );
}
