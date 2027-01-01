/**
 * Industry pages (/industries/<id>). Ids match INDUSTRIES in lib/case-studies.ts.
 *
 * Stats on each page are taken only from Ritika's real case-study results
 * (lib/case-studies.ts). Capabilities, intros and FAQs are DRAFT copy to review.
 */

import type { IndustryId } from "./case-studies";

export type IndustryPage = {
  id: IndustryId;
  /** Lower-case label used inside sentences, e.g. "healthcare" */
  short: string;
  eyebrow: string;
  h1: string;
  intro: string;
  capabilities: { title: string; text: string }[];
  /** Service slugs from lib/services.ts, most relevant first */
  services: string[];
  buildPitch: string;
  faq: { q: string; a: string }[];
};

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    id: "saas",
    short: "SaaS",
    eyebrow: "SaaS & B2B",
    h1: "Product design for SaaS teams whose users live in the product.",
    intro:
      "Admin panels, analytics dashboards and B2B tools are used for hours every day. Ritika designs them so complex data and workflows feel clear, fast and in control — from the first screen to a design system the whole team can build on.",
    capabilities: [
      { title: "Admin & operations dashboards", text: "Products, orders, inventory and settings organised so everyday tasks take fewer clicks." },
      { title: "Analytics & reporting", text: "Charts, tables and filters that turn data into decisions instead of noise." },
      { title: "Onboarding & activation", text: "First-run experiences that get new accounts to value quickly." },
      { title: "Roles & permissions", text: "Clear interfaces for teams with different access levels and responsibilities." },
      { title: "Design systems", text: "Token-based component libraries so every new feature looks and works the same." },
      { title: "Responsive & mobile companions", text: "Key workflows that still work on tablets and phones." },
    ],
    services: ["product-design", "design-systems", "ui-modernization"],
    buildPitch:
      "Need the whole product designed, not just advice? Start with a flow sprint on your most important workflow, or take the product end to end — discovery, UI, design system and support through development.",
    faq: [
      { q: "What kind of SaaS products have you designed?", a: "Admin and analytics platforms for commerce operations, healthcare dashboards, travel management tools and B2B invoicing — see the case studies on this page." },
      { q: "Can you work with our existing product and design?", a: "Yes. Many projects start with a UX audit or UI modernization of what's already there, rather than a rebuild." },
      { q: "Do you design data-heavy screens like tables and dashboards?", a: "Yes — dense tables, filters, charts and multi-step admin flows are a core part of this work." },
      { q: "Will our developers be able to build from the designs?", a: "Designs are handed over in Figma with components, states and specs, and design QA is available during the build." },
      { q: "Do you create design systems for SaaS products?", a: "Yes, from a starter component library to a full system with tokens, documentation and governance." },
    ],
  },
  {
    id: "commerce",
    short: "e-commerce",
    eyebrow: "E-commerce",
    h1: "Design for merchants and the stores they run.",
    intro:
      "From webshop software brands to the admin tools merchants use every day, Ritika designs e-commerce experiences that help stores launch quickly and run smoothly as they grow.",
    capabilities: [
      { title: "Store admin & back office", text: "Products, orders and inventory managed with clarity and control." },
      { title: "Store setup & onboarding", text: "Getting a new merchant from sign-up to a live store with no code." },
      { title: "Brand identity", text: "Identity and positioning for commerce platforms and products." },
      { title: "Marketing websites", text: "Websites that explain the product and convert visitors into merchants." },
      { title: "Checkout & conversion", text: "Journeys shaped to reduce friction where it costs sales." },
      { title: "Growth & reporting views", text: "Dashboards that show merchants what's selling and what to do next." },
    ],
    services: ["product-design", "ux-audit", "product-strategy"],
    buildPitch:
      "Launching or reworking a commerce product? Brand, website and product design can be handled together, so the story you tell matches the product merchants use.",
    faq: [
      { q: "Have you worked on e-commerce products?", a: "Yes — the Microcart brand identity and website, and a commerce admin platform for managing products, orders and inventory." },
      { q: "Do you design both the brand and the product?", a: "Yes. Microcart covered brand identity and the website; admin platforms cover the product merchants use daily." },
      { q: "Can you help improve our conversion?", a: "A UX audit finds where shoppers or merchants drop off and ranks fixes by impact." },
      { q: "Do you work with Shopify or other platforms?", a: "The design work is platform-agnostic; tell us your stack and the handover is prepared for it." },
    ],
  },
  {
    id: "healthcare",
    short: "healthcare",
    eyebrow: "Healthcare",
    h1: "Healthcare interfaces that feel simple, human and safe.",
    intro:
      "Clinics, staff and patients have little patience for confusing software. Ritika designs healthcare dashboards and patient tools that make appointments, records and consultations straightforward for everyone involved.",
    capabilities: [
      { title: "Patient management", text: "Records and patient details organised so staff find what they need quickly." },
      { title: "Appointments & scheduling", text: "Booking and calendar flows that reduce no-shows and manual work." },
      { title: "Virtual consultations", text: "Telehealth journeys that feel calm and reliable for patients." },
      { title: "Clinical dashboards", text: "Operational overviews that surface what needs attention today." },
      { title: "Accessible by default", text: "Clear type, contrast and language for users of all ages and abilities." },
      { title: "Trust & privacy cues", text: "Interfaces that make sensitive data feel handled with care." },
    ],
    services: ["product-design", "ux-audit", "ui-modernization"],
    buildPitch:
      "Designing a healthcare product? Start with discovery to understand staff and patient workflows, then design the platform end to end with support through development.",
    faq: [
      { q: "What healthcare products have you designed?", a: "Visirad, a centralized dashboard for healthcare operations and patient interactions covering appointments, medical records and virtual consultations." },
      { q: "Do you design for both staff and patients?", a: "Yes — healthcare products usually serve both, and each gets flows suited to their tasks." },
      { q: "How do you handle accessibility?", a: "Contrast, readable type, clear language and error handling are built into every design." },
      { q: "Can you improve an existing healthcare system?", a: "Yes. A UX audit or UI modernization improves what you have without disrupting daily operations." },
    ],
  },
  {
    id: "travel",
    short: "travel",
    eyebrow: "Travel",
    h1: "Travel products that stay clear however complex the trip.",
    intro:
      "Search, bookings, transfers and payments involve many moving parts. Ritika designs travel platforms that simplify those workflows for travellers and the operators who serve them.",
    capabilities: [
      { title: "Search & booking", text: "Finding and booking trips with fewer steps and less doubt." },
      { title: "Itineraries & transfers", text: "Every leg of a trip organised in one clear view." },
      { title: "Payments", text: "Transparent pricing and smooth payment flows." },
      { title: "Post-booking", text: "Changes, cancellations and support without the frustration." },
      { title: "Operator dashboards", text: "Tools for travel businesses to manage bookings at scale." },
      { title: "Design systems", text: "Consistency across web and mobile as the platform grows." },
    ],
    services: ["product-design", "design-systems", "product-strategy"],
    buildPitch:
      "Building a travel platform? Map the traveller and operator journeys first, then design web and mobile together on one system.",
    faq: [
      { q: "What travel products have you designed?", a: "An end-to-end travel management platform covering search, bookings, transfers, payments and post-booking flows for travellers and operators." },
      { q: "Do you design for operators as well as travellers?", a: "Yes — both sides were designed on the travel platform, with dashboards for administrators." },
      { q: "Can you design web and mobile together?", a: "Yes, on a shared design system so both stay consistent." },
      { q: "Where should a travel product start?", a: "Usually with the booking journey, where most drop-off happens, then post-booking and operator tools." },
    ],
  },
  {
    id: "fintech",
    short: "fintech",
    eyebrow: "Fintech & Billing",
    h1: "Money tools people trust at a glance.",
    intro:
      "Invoicing, billing and finance tools have no room for confusion. Ritika designs fintech products where accuracy is visible, compliance is built in and routine tasks take seconds.",
    capabilities: [
      { title: "Invoicing", text: "Creating accurate, compliant invoices in seconds." },
      { title: "Billing management", text: "All billing in one place, easy to track and reconcile." },
      { title: "Tax-ready flows", text: "GST and other requirements built into the workflow, not bolted on." },
      { title: "Secure sign-in", text: "Simple, trustworthy login and verification flows." },
      { title: "Dashboards for small businesses", text: "The numbers owners need, without accounting jargon." },
      { title: "Mobile-first finance", text: "Key tasks that work on the phone, where many owners run their business." },
    ],
    services: ["product-design", "product-strategy", "ux-audit"],
    buildPitch:
      "Building a finance or billing product? Define the core jobs first, then design flows where every number is clear and every step is reassuring.",
    faq: [
      { q: "What fintech products have you designed?", a: "NextBill, a B2B SaaS dashboard for generating GST-compliant invoices and managing billing in one place." },
      { q: "Do you design for small-business owners?", a: "Yes — NextBill is aimed at business owners who need invoicing to be fast and simple." },
      { q: "How do you make finance products feel trustworthy?", a: "Clear numbers, predictable steps, confirmations and visible security cues throughout." },
      { q: "Can you work within compliance requirements?", a: "Yes. Requirements like GST are treated as part of the core flow from the start." },
    ],
  },
  {
    id: "marketplace",
    short: "marketplace",
    eyebrow: "Marketplaces & Home Services",
    h1: "Marketplaces that build trust on both sides.",
    intro:
      "Two-sided platforms only work when customers and professionals both find them easy. Ritika designs marketplaces that make onboarding, quoting, communication and reviews feel like one clear journey.",
    capabilities: [
      { title: "Two-sided onboarding", text: "Separate, simple journeys for customers and professionals." },
      { title: "Project creation & quotes", text: "Helping customers describe what they need and get accurate quotes." },
      { title: "Messaging & updates", text: "Communication in one place so nothing gets lost." },
      { title: "Reviews & trust", text: "Verification and reviews that help people choose with confidence." },
      { title: "Project tracking", text: "Progress, timelines and payments visible to both sides." },
      { title: "Mobile & web", text: "Designed for customers on phones and professionals on the go." },
    ],
    services: ["product-design", "product-strategy", "product-workshops"],
    buildPitch:
      "Launching a marketplace? Start with strategy and a workshop to define both sides, then design the core journeys for mobile and web.",
    faq: [
      { q: "What marketplace products have you designed?", a: "SimpleRenovate, a renovation management platform connecting homeowners with verified professionals across mobile and web." },
      { q: "How do you design for two different user groups?", a: "Each side gets its own journeys and priorities, connected by shared moments like quotes, messages and reviews." },
      { q: "Can you help shape an early-stage marketplace?", a: "Yes — Product Strategy and Product Workshops help define the first version before design starts." },
      { q: "Do you design the professional-side tools too?", a: "Yes. SimpleRenovate covered onboarding, reviewing and delivering work for professionals as well as the homeowner journey." },
    ],
  },
];

export const getIndustryPage = (id: string) => INDUSTRY_PAGES.find((p) => p.id === id);
