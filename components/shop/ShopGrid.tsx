"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { CATEGORY_LABELS, fromPrice, type Category, type Product } from "@/lib/products";

type Tab = "all" | Category;
type Sort = "featured" | "low" | "high";

export default function ShopGrid({ products }: { products: Product[] }) {
  const [tab, setTab] = useState<Tab>("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [hideSold, setHideSold] = useState(false);

  // /shop?cat=original|print|sticker opens that tab (used by the Shop menu).
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("cat");
    if (c === "original" || c === "print" || c === "sticker") setTab(c);
  }, []);

  const choose = (t: Tab) => {
    setTab(t);
    const u = new URL(location.href);
    if (t === "all") u.searchParams.delete("cat");
    else u.searchParams.set("cat", t);
    history.replaceState(null, "", u);
  };

  const list = useMemo(() => {
    let l = products.filter((p) => tab === "all" || p.category === tab);
    if (hideSold) l = l.filter((p) => !p.sold);
    if (sort !== "featured") {
      l = [...l].sort((a, b) => (sort === "low" ? 1 : -1) * (fromPrice(a) - fromPrice(b)));
      l = [...l.filter((p) => !p.sold), ...l.filter((p) => p.sold)];
    }
    return l;
  }, [products, tab, sort, hideSold]);

  const tabs: Tab[] = ["all", "original", "print", "sticker"];
  const count = (t: Tab) => products.filter((p) => t === "all" || p.category === t).length;

  return (
    <>
      <div className="shop-toolbar">
        <div className="filters" role="tablist" aria-label="Shop categories">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              className={`filter${tab === t ? " active" : ""}`}
              onClick={() => choose(t)}
            >
              {t === "all" ? "Everything" : CATEGORY_LABELS[t]} <span className="shop-tab-n">{count(t)}</span>
            </button>
          ))}
        </div>
        <div className="shop-controls">
          <label className="shop-check">
            <input type="checkbox" checked={hideSold} onChange={(e) => setHideSold(e.target.checked)} /> Hide sold
          </label>
          <label className="shop-select">
            <span className="sr-only">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>
      <div className="shop-grid">
        {list.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
      {!list.length && <p className="muted">Nothing here right now — check back soon.</p>}
    </>
  );
}
