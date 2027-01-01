import FallbackImg from "@/components/FallbackImg";
import { CATEGORY_LABELS, formatINR, fromPrice, type Product } from "@/lib/products";

export default function ProductCard({ p }: { p: Product }) {
  const many = p.variants.length > 1;
  return (
    <a className={`shop-card shop-card--${p.category}`} href={`/shop/${p.slug}`}>
      <div className="shop-card-img">
        {p.fallback ? (
          <FallbackImg src={p.image} fallback={p.fallback} alt={p.title} loading="lazy" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={p.title} loading="lazy" />
        )}
        {p.sold && <span className="shop-badge shop-badge--sold">Sold</span>}
        {p.sample && <span className="shop-badge shop-badge--sample">Sample</span>}
      </div>
      <div className="shop-card-body">
        <span className="shop-card-cat">{CATEGORY_LABELS[p.category]}</span>
        <h3>{p.title}</h3>
        <p className="shop-card-sub">{p.category === "original" ? `${p.medium} · ${p.size}` : p.subtitle}</p>
        <div className="shop-card-price">
          {p.sold ? "Sold — commission similar" : `${many ? "From " : ""}${formatINR(fromPrice(p))}`}
        </div>
      </div>
    </a>
  );
}
