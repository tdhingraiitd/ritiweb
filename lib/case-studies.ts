/**
 * Ritika's case studies — from her Framer portfolio
 * (ritikaadhingraaportfolio.framer.website) and the text on each project cover.
 * Used by the home page, Product Design, Results, Industries, /work pages and the menus.
 */

export type IndustryId = "saas" | "commerce" | "healthcare" | "travel" | "fintech" | "marketplace";

export type CaseStudy = {
  slug: string;
  name: string;
  /** One-line headline */
  title: string;
  /** Short label shown on cards, e.g. "SaaS · E-commerce" */
  tags: string;
  summary: string;
  /** Longer description, one paragraph per item */
  overview: string[];
  image: string;
  /** "cover" fills the frame; "contain" shows the whole image on a soft background (tall/square art) */
  fit?: "cover" | "contain";
  industries: IndustryId[];
  /** Filters on the Product Design page */
  cats: string[];
  facts: { label: string; value: string }[];
  results: { n: string; t: string }[];
  figma?: string;
};

export const INDUSTRIES: { id: IndustryId; name: string; blurb: string }[] = [
  { id: "saas", name: "SaaS & B2B", blurb: "Dashboards and admin tools where clarity turns complex operations into everyday control." },
  { id: "commerce", name: "E-commerce", blurb: "Store-building and store-running tools for merchants growing online." },
  { id: "healthcare", name: "Healthcare", blurb: "Workflows for clinics and patients that feel simple, human and safe." },
  { id: "travel", name: "Travel", blurb: "Search, booking and payment journeys that stay clear however complex the trip." },
  { id: "fintech", name: "Fintech & Billing", blurb: "Invoicing and money tools where accuracy and speed matter most." },
  { id: "marketplace", name: "Marketplaces & Home Services", blurb: "Two-sided platforms that connect customers with trusted professionals." },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "saas-admin-platform",
    name: "SaaS Admin & Analytics Platform",
    title: "A unified platform to manage products, orders, and growth",
    tags: "SaaS · E-commerce",
    summary:
      "A unified commerce admin platform to manage products, orders, and inventory — designed to support everyday store operations with clarity and control.",
    overview: [
      "A scalable web platform designed to manage data, products, and operational workflows.",
      "A unified commerce admin platform to manage products, orders, and inventory. Designed to support everyday store operations with clarity and control.",
      "Built for merchants scaling their online businesses.",
    ],
    image: "/assets/img/work/saas-admin-platform.jpg",
    industries: ["saas", "commerce"],
    cats: ["saas", "web"],
    facts: [
      { label: "Role", value: "Product Designer" },
      { label: "Scope", value: "UX · UI · Design System" },
      { label: "Platform", value: "Web Dashboard" },
    ],
    results: [
      { n: "12 min", t: "Engagement" },
      { n: "4.5★", t: "User satisfaction" },
    ],
    figma: "https://www.figma.com/design/tQeRgNTAdfVX2gTL5F6Tt3/Microcart?node-id=27-1863&t=fllpt1Wblt4g2AaP-1",
  },
  {
    slug: "visirad-healthcare-dashboard",
    name: "Visirad Healthcare Dashboard",
    title: "Making healthcare workflows simple and human",
    tags: "Healthcare · Web App",
    summary:
      "A centralized dashboard for managing healthcare operations and patient interactions — appointments, medical records and virtual consultations in one place.",
    overview: [
      "Designing a web platform for patient management and appointment automation.",
      "A centralized dashboard for managing healthcare operations and patient interactions.",
      "Supports appointments, medical records, and virtual consultations seamlessly.",
    ],
    image: "/assets/img/work/visirad-healthcare-dashboard.jpg",
    industries: ["healthcare", "saas"],
    cats: ["healthcare", "web"],
    facts: [
      { label: "Role", value: "Product Designer" },
      { label: "Focus", value: "UX · UI Design" },
      { label: "Platform", value: "Web App" },
      { label: "Sector", value: "Healthcare Tech" },
    ],
    results: [
      { n: "85%", t: "Usability" },
      { n: "70%", t: "User retention" },
    ],
    figma: "https://www.figma.com/design/JwB6XaMc3YEZni4rT5KSJD/Visirad?node-id=2083-18020&t=fllpt1Wblt4g2AaP-1",
  },
  {
    slug: "simplerenovate",
    name: "SimpleRenovate",
    title: "Simplifying home renovation — from planning to execution",
    tags: "Marketplace · Mobile & Web",
    summary:
      "A renovation management platform connecting homeowners with verified professionals, bringing onboarding, project creation, communication and reviews into one flow.",
    overview: [
      "Designing a digital home renovation marketplace: a platform to plan, price, and manage home renovation projects — end to end.",
      "SimpleRenovate is a renovation management platform connecting homeowners with verified professionals. It helps homeowners get accurate renovation quotes and manage projects digitally, while enabling professionals to onboard, review, and deliver work seamlessly.",
      "The product streamlines onboarding, project creation, communication, and reviews in one unified flow — designed to reduce confusion and bring clarity to a complex renovation journey.",
    ],
    image: "/assets/img/work/simplerenovate.jpg",
    industries: ["marketplace"],
    cats: ["mobile", "web", "marketplace"],
    facts: [
      { label: "Role", value: "Product Designer" },
      { label: "Platform", value: "Mobile & Web" },
      { label: "Industry", value: "Home Renovation / Marketplace" },
    ],
    results: [
      { n: "12%", t: "Conversion rate" },
      { n: "4.8★", t: "User satisfaction" },
    ],
    figma: "https://www.figma.com/design/M9If5CTVoBIt3lCTyYibqm/SimpleRenovate-Final?node-id=0-1&t=EMWRerwZzcVVjZlp-1",
  },
  {
    slug: "travel-management",
    name: "Travel Management Platform",
    title: "A unified platform for complex travel workflows",
    tags: "Travel Tech · Web & Mobile",
    summary:
      "An end-to-end travel management platform covering search, bookings, transfers, payments and post-booking flows, for travellers and operators alike.",
    overview: [
      "Effortless travel management: simplifying the way travelers and operators manage trips, bookings, and payments.",
      "Designed an end-to-end travel management platform covering search, bookings, transfers, payments, and post-booking flows.",
      "Simplified complex operational workflows into a clear, scalable dashboard experience, focused on usability, consistency, and efficiency for both users and administrators.",
    ],
    image: "/assets/img/work/travel-management.jpg",
    industries: ["travel", "saas"],
    cats: ["travel", "web", "mobile"],
    facts: [
      { label: "Role", value: "Product Designer" },
      { label: "Focus", value: "UX · UI · Design Systems" },
      { label: "Audience", value: "Travelers & Operators" },
      { label: "Industry", value: "Travel Tech" },
    ],
    results: [
      { n: "20%", t: "Conversion rate" },
      { n: "95%", t: "User satisfaction" },
    ],
  },
  {
    slug: "microcart",
    name: "Microcart",
    title: "Brand identity and website for webshop software",
    tags: "E-commerce · Brand + Website",
    summary:
      "Start your own online store in minutes — hassle-free, with no coding required. Brand identity and website for webshop software made for startups and small businesses.",
    overview: [
      "Start your own online store in minutes, hassle-free, and with no coding required.",
      "No expensive apps, no limits, and low costs — perfect webshop software for startups and small businesses.",
      "Scope covered the brand identity and the marketing website.",
    ],
    image: "/assets/img/work/microcart.jpg",
    fit: "contain",
    industries: ["commerce"],
    cats: ["brand", "web"],
    facts: [
      { label: "Industry", value: "E-commerce" },
      { label: "Scope", value: "Brand Identity + Website" },
    ],
    results: [],
    figma: "https://www.figma.com/design/tQeRgNTAdfVX2gTL5F6Tt3/Microcart?node-id=27-1863&t=fllpt1Wblt4g2AaP-1",
  },
  {
    slug: "nextbill",
    name: "NextBill",
    title: "GST-compliant invoicing in seconds",
    tags: "B2B SaaS · Fintech",
    summary:
      "Simplify your invoicing process with NextBill: generate accurate, GST-compliant invoices in seconds and manage all your billing in one place.",
    overview: [
      "Simplify your invoicing process with NextBill.",
      "Generate accurate, GST-compliant invoices in seconds and manage all your billing seamlessly in one place.",
    ],
    image: "/assets/img/work/nextbill.jpg",
    fit: "contain",
    industries: ["fintech", "saas"],
    cats: ["saas", "mobile"],
    facts: [
      { label: "Industry", value: "B2B, SaaS" },
      { label: "Scope", value: "Dashboard" },
    ],
    results: [],
    figma: "https://www.figma.com/design/Jt8YzwSA84kAGoqecMMmW9/Nextbill-..?node-id=0-1&t=ZFj7QgeXB2VF69Iu-1",
  },
];

export const getCase = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
