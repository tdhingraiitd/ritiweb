import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FallbackImg from "@/components/FallbackImg";
import AddToCart from "@/components/shop/AddToCart";
import ProductCard from "@/components/shop/ProductCard";
import { CATEGORY_LABELS, PRODUCTS, fromPrice, getProduct } from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const what = p.category === "original" ? `Original ${p.medium?.toLowerCase()}, ${p.size}` : p.subtitle;
  return {
    title: `${p.title} — ${CATEGORY_LABELS[p.category]} | Ritika Dhingra Shop`,
    description: `${what}. ${p.description}`.slice(0, 160),
    openGraph: { title: `${p.title} — Ritika Dhingra`, description: p.description, images: [p.image], type: "website" },
  };
}

export default async function ProductPage({ params }: Params) {
  const p = getProduct((await params).slug);
  if (!p) notFound();

  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id && !x.sold).slice(0, 4);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    description: p.description,
    image: p.image,
    brand: { "@type": "Brand", name: "Ritika Dhingra" },
    category: CATEGORY_LABELS[p.category],
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: fromPrice(p),
      highPrice: Math.max(...p.variants.map((v) => v.price)),
      availability: p.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="shop-product">
        <div className="wrap">
          <div className="crumbs">
            <a href="/">Home</a> <span>/</span> <a href="/shop">Shop</a> <span>/</span> {CATEGORY_LABELS[p.category]}
          </div>
          <div className="shop-product-grid">
            <div className={`shop-product-img shop-product-img--${p.category}`}>
              {p.fallback ? (
                <FallbackImg src={p.image} fallback={p.fallback} alt={p.title} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={p.title} />
              )}
              {p.sample && <span className="shop-badge shop-badge--sample">Sample item</span>}
            </div>
            <div className="shop-product-info">
              <span className="eyebrow">{CATEGORY_LABELS[p.category]}</span>
              <h1 className="h-xl">{p.title}</h1>
              <p className="lead">{p.description}</p>
              <dl className="shop-specs">
                {p.category === "original" ? (
                  <>
                    <div><dt>Medium</dt><dd>{p.medium}</dd></div>
                    <div><dt>Dimensions</dt><dd>{p.size}</dd></div>
                    {p.year && <div><dt>Year</dt><dd>{p.year}</dd></div>}
                    <div><dt>Edition</dt><dd>One of a kind, signed, with certificate</dd></div>
                  </>
                ) : (
                  <div><dt>Details</dt><dd>{p.subtitle}</dd></div>
                )}
              </dl>
              <AddToCart p={p} />
              {p.category === "original" && (
                <div className="shop-product-links">
                  <a href={`/shop/gallery?art=${p.slug}`}>See it in the gallery &amp; on a wall →</a>
                  {p.artworkPage && <a href={p.artworkPage}>Read about this work →</a>}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="h-md" style={{ marginBottom: "1.6rem" }}>You may also like</h2>
            <div className="shop-grid">
              {related.map((r) => (
                <ProductCard key={r.id} p={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
