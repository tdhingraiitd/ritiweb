import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: "Product Design — Ritika Dhingra",
  description:
    "Selected product design case studies by Ritika Dhingra — SaaS, mobile, enterprise, and government products with UX strategy, UI design, and design systems.",
};

export default function ProductDesignPage() {
  return (
    <>
      <section className="page-hero">
        {" "}
        <div className="hero-art" aria-hidden="true">
          <span className="blob b1" data-parallax="0.1"></span>
          <span className="blob b3" data-parallax="0.16"></span>
        </div>{" "}
        <div className="wrap">
          {" "}
          <div className="crumbs reveal">
            <a href="/">Home</a> <span>/</span>
            {" Product Design"}
          </div>{" "}
          <span className="eyebrow reveal">Product Design</span>{" "}
          <h1 className="display reveal d1" style={{ marginTop: "1rem" }}>
            {"Digital products with "}
            <em className="serif" style={{ color: "var(--accent)" }}>
              intent
            </em>
            .
          </h1>{" "}
          <p className="lead reveal d2">
            Case studies across SaaS, mobile, enterprise, consumer, and government products — built on
            research, systems thinking, and craft.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      {/* WORK */}{" "}
      <section style={{ paddingTop: "0" }}>
        {" "}
        <div className="wrap">
          {" "}
          <div className="reveal">
            {" "}
            <div className="search-bar">
              {" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4-4" />
              </svg>{" "}
              <input
                type="search"
                placeholder="Search projects…"
                data-search=".work-card"
                aria-label="Search projects"
              />{" "}
            </div>{" "}
            <div className="filters" data-filter-group="" data-filter-target=".work-card">
              <button className="filter active" data-f="all">All</button>{" "}
              <button className="filter" data-f="saas">SaaS</button>{" "}
              <button className="filter" data-f="web">Web</button>{" "}
              <button className="filter" data-f="mobile">Mobile</button>{" "}
              <button className="filter" data-f="healthcare">Healthcare</button>{" "}
              <button className="filter" data-f="travel">Travel</button>{" "}
              <button className="filter" data-f="brand">Brand</button>
            </div>{" "}
          </div>{" "}
          <WorkGrid />{" "}
        </div>{" "}
      </section>{" "}
      {/* WHAT I DELIVER */}{" "}
      <section className="bg-alt">
        {" "}
        <div className="wrap">
          {" "}
          <div className="section-head">
            <span className="eyebrow reveal">Inside every case study</span>
            <h2 className="h-lg reveal d1" style={{ marginTop: "1rem" }}>
              Problem, process, outcome.
            </h2>
            <p className="lead reveal d2">
              Each project is documented end-to-end — the challenge, how I approached it, the role I played,
              the tools used, and the measurable result.
            </p>
          </div>{" "}
          <div className="grid expertise-grid">
            {" "}
            <div className="xcard reveal">
              <span className="num">Problem</span>
              <h3>The challenge</h3>
              <p className="muted">Framing the real user and business problem before any pixels.</p>
            </div>{" "}
            <div className="xcard reveal d1">
              <span className="num">Process</span>
              <h3>The approach</h3>
              <p className="muted">Research, strategy, systems, prototypes, and validation.</p>
            </div>{" "}
            <div className="xcard reveal d2">
              <span className="num">Outcome</span>
              <h3>The result</h3>
              <p className="muted">Shipped products with measurable impact and clear value.</p>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* CTA */}{" "}
      <section>
        {" "}
        <div className="wrap center" style={{ maxWidth: "760px" }}>
          {" "}
          <h2 className="h-xl reveal" style={{ marginBottom: "1.4rem" }}>
            Have a product to build or rethink?
          </h2>{" "}
          <div className="btn-row reveal d1" style={{ justifyContent: "center" }}>
            <a className="btn btn--solid" href="/contact">
              {"Start a project "}
              <span className="arr">→</span>
            </a>
            <a className="btn btn--ghost" href="/consulting">
              See consulting services
            </a>
          </div>{" "}
        </div>{" "}
      </section>
    </>
  );
}
