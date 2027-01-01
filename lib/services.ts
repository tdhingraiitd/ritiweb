/**
 * Service pages (/services/<slug>). One entry per service.
 *
 * DRAFT COPY: engagement lengths ("label"), process steps, fit lists and FAQs
 * were written from Ritika's existing Consulting / Product Design / Teaching
 * pages and general practice. Check every "label" and timeline against how she
 * actually works before publishing. Prices are deliberately not listed.
 *
 * `cases` are slugs from lib/case-studies.ts — her real projects shown as proof.
 */

import type { Icon } from "./nav";

export type Offer = {
  id: string; // becomes the #anchor
  name: string;
  label: string; // shape / typical length
  pitch: string;
  bullets: string[];
  steps: { title: string; text: string; deliverable: string }[];
};

export type Service = {
  slug: string;
  name: string;
  icon: Icon;
  group: "design" | "teaching";
  menuNote: string;
  eyebrow: string;
  h1: string;
  intro: string;
  summary: string[];
  offers: Offer[];
  fit: string[];
  notFit: string[];
  included: string[];
  outOfScope: string[];
  cases: string[];
  featured?: string;
  /** For teaching services, which have no product case studies */
  topics?: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

const BIO =
  "Product designer, UI/UX consultant, design mentor and guest lecturer. Ritika designs dashboards, platforms and apps across SaaS, healthcare, travel, e-commerce and fintech — from strategy through to polished UI and design systems.";
export const AUTHOR = {
  name: "Ritika Dhingra",
  role: "Product Designer & Design Consultant",
  bio: BIO,
  photo: "/assets/img/ritika-portrait.jpg",
  updated: "January 2027",
};

export const SERVICES: Service[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "product-design",
    name: "Product Design",
    icon: "pen",
    group: "design",
    menuNote: "UX/UI for apps, platforms and dashboards",
    eyebrow: "End-to-end UX/UI design",
    h1: "Product design, from first sketch to shipped screens.",
    intro:
      "Research, flows, wireframes, high-fidelity UI and a design system your developers can build from — for web platforms, dashboards and mobile apps.",
    summary: [
      "Most products don't fail for lack of features; they fail because people can't find, trust or finish what they came to do. Product design is the work of making the right thing obvious.",
      "You can start with one critical flow — onboarding, checkout, a core dashboard — or have the whole product designed end to end, with developer-ready files and a component library at the end.",
    ],
    offers: [
      {
        id: "flow-sprint",
        name: "Flow Design Sprint",
        label: "One critical flow · fixed scope",
        pitch: "Redesign the one journey that matters most right now.",
        bullets: [
          "One flow, e.g. onboarding, booking, checkout or a core dashboard",
          "Research and analytics review to find where users drop off",
          "Wireframes, then tested high-fidelity UI",
          "Developer handover in Figma with specs and states",
        ],
        steps: [
          { title: "Understand", text: "Stakeholder interviews, analytics and a walkthrough of the current flow.", deliverable: "Problem brief and success measures" },
          { title: "Map", text: "User journey and information architecture for the flow.", deliverable: "Journey map and flow diagram" },
          { title: "Design", text: "Wireframes, then high-fidelity screens for every state.", deliverable: "Clickable prototype" },
          { title: "Validate & hand over", text: "Quick usability test, refinements and handover.", deliverable: "Developer-ready Figma file" },
        ],
      },
      {
        id: "full-product",
        name: "Full product design",
        label: "Discovery → design → support",
        pitch: "Design the whole product, or a major new version, end to end.",
        bullets: [
          "Discovery: users, competitors, goals and constraints",
          "Information architecture and key user journeys",
          "Complete UI for web and/or mobile",
          "Design system and support through development",
        ],
        steps: [
          { title: "Discovery", text: "Research, competitive review and a shared definition of success.", deliverable: "Discovery report and product map" },
          { title: "Structure", text: "Information architecture, navigation and the journeys that matter most.", deliverable: "IA and user flows" },
          { title: "Interface", text: "High-fidelity UI for every screen, built on reusable components.", deliverable: "Full UI and prototype" },
          { title: "System & support", text: "Component library, documentation and design QA while it's built.", deliverable: "Design system and build support" },
        ],
      },
    ],
    fit: [
      "You're building a new product and want it designed properly from the start",
      "Your product works, but users get lost, drop off or need hand-holding",
      "You have developers ready and need clear, buildable designs",
      "You want one senior designer accountable for the whole experience",
    ],
    notFit: [
      "You only need a logo or marketing visuals — see Brand & website work instead",
      "You need design and engineering from one vendor under one contract",
    ],
    included: [
      "User research and analytics review",
      "User journeys and information architecture",
      "Wireframes and high-fidelity UI",
      "Interactive prototypes",
      "Component library and design tokens",
      "Developer handover and design QA",
    ],
    outOfScope: ["Front-end or back-end development", "Copywriting beyond interface text", "Paid user-recruitment costs"],
    cases: ["simplerenovate", "visirad-healthcare-dashboard", "travel-management", "saas-admin-platform", "nextbill", "microcart"],
    featured: "simplerenovate",
    faq: [
      { q: "What do I get at the end?", a: "A developer-ready Figma file: every screen and state, an interactive prototype, and the components and styles used to build them." },
      { q: "Do you work with our developers?", a: "Yes. Handover includes specs and a walkthrough, and design QA during the build is part of full product engagements." },
      { q: "Can you design mobile and web?", a: "Yes — recent work includes web dashboards, responsive platforms and mobile apps, often as one connected product." },
      { q: "How do projects start?", a: "With a short call to understand the product and goals, followed by a written scope and quote." },
      { q: "Do you do research?", a: "Yes. Every engagement starts with understanding users and the business; the depth of research is scoped to the project." },
    ],
    related: ["ux-audit", "design-systems", "product-strategy"],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "product-strategy",
    name: "Product Strategy",
    icon: "compass",
    group: "design",
    menuNote: "Vision, roadmap and what to build first",
    eyebrow: "Define what to build next",
    h1: "Product strategy that decides what's worth building.",
    intro:
      "Helping startups and product teams define their product — vision, priorities, roadmaps and the bets worth making — before time and budget go into screens.",
    summary: [
      "The most expensive design mistake is designing the wrong thing well. Strategy work turns a fuzzy idea or an overloaded backlog into a short list of clear, testable priorities.",
      "You leave with a shared product vision, the key user problems ranked, and a roadmap your team can act on.",
    ],
    offers: [
      {
        id: "strategy-sprint",
        name: "Strategy Sprint",
        label: "Short, fixed scope",
        pitch: "Go from idea or backlog to a focused, agreed plan.",
        bullets: [
          "Stakeholder and user interviews",
          "Competitor and market scan",
          "Prioritised problems and opportunities",
          "A roadmap for the next release",
        ],
        steps: [
          { title: "Listen", text: "Interviews with founders, team and a handful of users.", deliverable: "Insight summary" },
          { title: "Frame", text: "The real problems, who has them, and what success looks like.", deliverable: "Problem statements and goals" },
          { title: "Prioritise", text: "Opportunities scored for impact and effort.", deliverable: "Prioritised opportunity map" },
          { title: "Plan", text: "A roadmap and the first thing to design and test.", deliverable: "Roadmap and next-step brief" },
        ],
      },
      {
        id: "product-partner",
        name: "Ongoing product partner",
        label: "Monthly · scoped on a call",
        pitch: "Senior product and design thinking alongside your team, month to month.",
        bullets: [
          "Regular planning and review sessions",
          "Feature framing before anything is designed",
          "Design direction and critique for your team",
          "Roadmap updated as you learn",
        ],
        steps: [
          { title: "Set goals", text: "Agree the outcomes for the quarter.", deliverable: "Quarterly goals" },
          { title: "Frame features", text: "Every significant feature gets a clear problem and success measure.", deliverable: "Feature briefs" },
          { title: "Guide the work", text: "Reviews and direction as the team designs and builds.", deliverable: "Design reviews" },
          { title: "Learn & adjust", text: "Look at what shipped and update priorities.", deliverable: "Updated roadmap" },
        ],
      },
    ],
    fit: [
      "You have an idea and need to decide what the first version should be",
      "Your backlog is long and the team can't agree what matters",
      "You're about to invest in design or development and want to de-risk it",
    ],
    notFit: ["You've already validated the plan and need screens designed — see Product Design", "You need financial modelling or fundraising decks"],
    included: ["Stakeholder and user interviews", "Competitor review", "Problem and opportunity mapping", "Prioritisation workshop", "Product roadmap", "Next-step design brief"],
    outOfScope: ["Detailed UI design (available as Product Design)", "Market sizing and financial projections", "Development estimates"],
    cases: ["simplerenovate", "travel-management", "nextbill"],
    featured: "simplerenovate",
    faq: [
      { q: "Is this only for startups?", a: "No. Startups use it to shape a first version; established teams use it to refocus a product or plan a major release." },
      { q: "What's the output?", a: "A short, readable strategy: the problems worth solving, priorities, a roadmap and a brief for what to design first." },
      { q: "Can strategy lead straight into design?", a: "Yes — most strategy work flows into Product Design, so the same person carries the thinking into the screens." },
      { q: "Do we need user research data already?", a: "No. Light interviews are part of the sprint; existing data and analytics help if you have them." },
    ],
    related: ["product-workshops", "product-design", "ux-audit"],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "ux-audit",
    name: "UX Audit",
    icon: "search",
    group: "design",
    menuNote: "Find what's costing you users, and fix it",
    eyebrow: "Find the friction",
    h1: "A UX audit that tells you exactly what to fix first.",
    intro:
      "Finding usability issues with heuristic and research-based audits, delivered as a prioritised action plan your team can start on the next day.",
    summary: [
      "When sign-ups stall, support tickets pile up or users abandon a flow, the cause is usually a handful of fixable problems. An audit finds them and ranks them by impact.",
      "You get every issue explained with a screenshot, why it matters and a recommended fix — plus the top quick wins.",
    ],
    offers: [
      {
        id: "audit",
        name: "UX Audit",
        label: "Fixed scope · one product",
        pitch: "An expert review of your product against proven usability principles.",
        bullets: [
          "Heuristic review of key journeys",
          "Accessibility spot-check",
          "Analytics and support-ticket review where available",
          "Prioritised report with recommended fixes",
        ],
        steps: [
          { title: "Scope", text: "Agree the journeys, users and goals to focus on.", deliverable: "Audit plan" },
          { title: "Review", text: "Walk every journey against usability heuristics and accessibility basics.", deliverable: "Annotated issue log" },
          { title: "Prioritise", text: "Rank issues by severity and effort to fix.", deliverable: "Impact / effort matrix" },
          { title: "Present", text: "Walk the team through findings and the fix plan.", deliverable: "Report and action plan" },
        ],
      },
      {
        id: "audit-plus-research",
        name: "Audit + user testing",
        label: "Audit plus real-user sessions",
        pitch: "Add moderated testing with real users to confirm what's going wrong.",
        bullets: [
          "Everything in the UX Audit",
          "Moderated usability sessions with target users",
          "Session highlights and quotes",
          "Redesign concepts for the top issues",
        ],
        steps: [
          { title: "Audit", text: "Expert review of the chosen journeys.", deliverable: "Issue log" },
          { title: "Test", text: "Moderated sessions with real users on key tasks.", deliverable: "Session notes and clips" },
          { title: "Synthesise", text: "Combine expert and user findings into clear themes.", deliverable: "Findings report" },
          { title: "Recommend", text: "Concepts for fixing the biggest problems.", deliverable: "Redesign concepts" },
        ],
      },
    ],
    fit: [
      "Users drop off in sign-up, onboarding or checkout and you don't know why",
      "Support keeps answering the same 'how do I…' questions",
      "You're planning a redesign and want to know what to keep and what to change",
      "You need an outside, unbiased view of the product",
    ],
    notFit: ["You want a full redesign straight away — start with UI Modernization", "The product isn't built yet — start with Product Strategy or Product Design"],
    included: ["Heuristic evaluation", "Accessibility spot-check", "Annotated screenshots of every issue", "Severity and effort ratings", "Quick wins list", "Findings walkthrough with your team"],
    outOfScope: ["Implementing the fixes (available as Product Design or UI Modernization)", "Full accessibility compliance certification", "Participant recruitment fees"],
    cases: ["visirad-healthcare-dashboard", "saas-admin-platform", "travel-management"],
    featured: "visirad-healthcare-dashboard",
    faq: [
      { q: "What does an audit look at?", a: "The journeys that matter most to your business — typically sign-up, onboarding and the core task — reviewed for clarity, efficiency, consistency, errors and accessibility basics." },
      { q: "What will I receive?", a: "A prioritised report: each issue with a screenshot, why it hurts users or the business, and a recommended fix, plus a walkthrough call." },
      { q: "Do you need access to our analytics?", a: "It helps but isn't required. Analytics and support data make the prioritisation sharper." },
      { q: "Can you fix what you find?", a: "Yes. Many audits lead into a focused redesign of the top issues." },
    ],
    related: ["ui-modernization", "product-design", "design-systems"],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "ui-modernization",
    name: "UI Modernization",
    icon: "refresh",
    group: "design",
    menuNote: "Refresh a dated product without a rebuild",
    eyebrow: "Modernise without starting over",
    h1: "UI modernization that keeps what works and fixes what doesn't.",
    intro:
      "Redesigning existing applications into clean, modern, accessible experiences — without losing what your users already rely on.",
    summary: [
      "A dated interface costs trust, slows new users down and makes every new feature harder to add. Modernization brings the product up to date in stages, so nothing breaks for existing users.",
      "The work usually pairs a visual refresh with a reusable component system, so the product stays consistent as it grows.",
    ],
    offers: [
      {
        id: "refresh",
        name: "Interface refresh",
        label: "Key screens · fixed scope",
        pitch: "Modernise the screens users see most, fast.",
        bullets: [
          "New visual language: type, colour, spacing, components",
          "Redesign of the highest-traffic screens",
          "Accessibility improvements (contrast, sizing, focus)",
          "Guidelines so the team can extend it",
        ],
        steps: [
          { title: "Inventory", text: "Catalogue screens and components; find the most-used paths.", deliverable: "UI inventory" },
          { title: "Direction", text: "Explore and agree a modern visual direction.", deliverable: "Style direction" },
          { title: "Redesign", text: "Apply it to the key screens with all their states.", deliverable: "Redesigned screens" },
          { title: "Guide", text: "Document the new styles and components.", deliverable: "UI guidelines" },
        ],
      },
      {
        id: "staged-modernization",
        name: "Staged modernization",
        label: "Whole product, in phases",
        pitch: "Modernise the full application module by module, alongside development.",
        bullets: [
          "Full audit of the existing product",
          "Component system built first",
          "Module-by-module redesign in release order",
          "Design QA as each phase ships",
        ],
        steps: [
          { title: "Audit", text: "What works, what confuses users and what's inconsistent.", deliverable: "Audit and phase plan" },
          { title: "System", text: "Build the component library everything will use.", deliverable: "Component library" },
          { title: "Phases", text: "Redesign module by module in the order you'll release.", deliverable: "Phased designs" },
          { title: "Ship", text: "Design QA and refinements as each phase goes live.", deliverable: "Release support" },
        ],
      },
    ],
    fit: [
      "Your product works but looks and feels years old",
      "New features keep adding inconsistency",
      "Enterprise or B2B users complain the tool is hard to use",
      "You need to modernise without a risky big-bang rebuild",
    ],
    notFit: ["You're changing what the product does, not just how it looks — start with Product Strategy", "You need the code rewritten"],
    included: ["UI and component inventory", "New visual language", "Redesigned screens and states", "Accessibility improvements", "Component library", "Guidelines and handover"],
    outOfScope: ["Front-end development", "Back-end or data migration", "New feature strategy (available as Product Strategy)"],
    cases: ["saas-admin-platform", "visirad-healthcare-dashboard", "travel-management"],
    featured: "saas-admin-platform",
    faq: [
      { q: "Will our users have to relearn everything?", a: "No. Modernization keeps familiar workflows where they work, and changes are planned so existing users adapt easily." },
      { q: "Can it be done in stages?", a: "Yes — staged modernization redesigns the product module by module in the order you release." },
      { q: "Is accessibility included?", a: "Yes. Contrast, text sizing, focus states and clear error handling are part of every refresh." },
      { q: "Do we need a design system?", a: "A component library is built as part of the work so the new look stays consistent." },
    ],
    related: ["design-systems", "ux-audit", "product-design"],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "design-systems",
    name: "Design Systems",
    icon: "layers",
    group: "design",
    menuNote: "One system so every team ships consistently",
    eyebrow: "Design once, build everywhere",
    h1: "Design systems your whole team actually uses.",
    intro:
      "Scalable, token-driven design systems with governance, documentation and adoption support — so every team ships consistent, accessible UI faster.",
    summary: [
      "Without a system, every new screen reinvents buttons, spacing and patterns, and the product drifts. A design system gives designers and developers one shared source of truth.",
      "Work ranges from a starter component library for a growing product to a full system with tokens, documentation and a plan for keeping it alive.",
    ],
    offers: [
      {
        id: "starter-system",
        name: "Starter system",
        label: "Core library · fixed scope",
        pitch: "The foundations and core components a growing product needs.",
        bullets: [
          "Design tokens: colour, type, spacing, radius",
          "Core components with all states",
          "Light and dark themes if needed",
          "Usage notes for designers and developers",
        ],
        steps: [
          { title: "Audit", text: "Collect existing patterns and inconsistencies.", deliverable: "Pattern inventory" },
          { title: "Foundations", text: "Define tokens for colour, type, spacing and more.", deliverable: "Token set" },
          { title: "Components", text: "Build core components with variants and states.", deliverable: "Figma component library" },
          { title: "Document", text: "How and when to use each piece.", deliverable: "Usage guidelines" },
        ],
      },
      {
        id: "full-system",
        name: "Full design system",
        label: "Library + governance + adoption",
        pitch: "A complete system with documentation, governance and team adoption.",
        bullets: [
          "Everything in the starter system",
          "Complex patterns: tables, forms, dashboards, navigation",
          "Documentation site content and contribution model",
          "Team training and adoption support",
        ],
        steps: [
          { title: "Align", text: "Agree goals, owners and how the system will be used.", deliverable: "System charter" },
          { title: "Build", text: "Foundations, components and complex patterns.", deliverable: "Complete library" },
          { title: "Govern", text: "Versioning, contribution and review process.", deliverable: "Governance model" },
          { title: "Adopt", text: "Train teams and support the first projects using it.", deliverable: "Training and adoption plan" },
        ],
      },
    ],
    fit: [
      "Several designers or teams work on the same product",
      "Your UI is inconsistent and every screen is built from scratch",
      "Developers ask for specs on the same components again and again",
      "You're planning a redesign and want it to last",
    ],
    notFit: ["You have one small app and a single designer — a style guide may be enough", "You need the component code written"],
    included: ["Pattern audit", "Design tokens", "Component library with variants", "Complex patterns (tables, forms, dashboards)", "Usage documentation", "Team walkthrough"],
    outOfScope: ["Coding the component library", "Documentation website build", "Brand identity design"],
    cases: ["saas-admin-platform", "travel-management", "visirad-healthcare-dashboard"],
    featured: "travel-management",
    faq: [
      { q: "What's the difference between a style guide and a design system?", a: "A style guide shows colours and fonts; a design system adds reusable components, states, tokens and rules so teams build consistently." },
      { q: "Do you build it in Figma?", a: "Yes, with tokens and components structured so developers can map them to code." },
      { q: "Will it work with our existing product?", a: "Yes. Systems start from an audit of what you have, so they fit your product rather than replacing it wholesale." },
      { q: "How do teams keep it up to date?", a: "The full system includes a governance model: who owns it, how changes are proposed, and how versions are released." },
    ],
    related: ["ui-modernization", "product-design", "corporate-design-training"],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "product-workshops",
    name: "Product Workshops",
    icon: "users",
    group: "design",
    menuNote: "Align teams on problems, users and priorities",
    eyebrow: "Facilitated discovery",
    h1: "Product workshops that turn fuzzy ideas into concrete plans.",
    intro:
      "Facilitated discovery sessions that align founders, product, design and engineering on the problem, the users and what to do next.",
    summary: [
      "Teams lose weeks debating in meetings. A well-run workshop gets the right people in a room and leaves with decisions, not more questions.",
      "Each workshop is designed around your goal — kicking off a new product, untangling a stuck feature or agreeing priorities — and ends with a written summary and next steps.",
    ],
    offers: [
      {
        id: "discovery-workshop",
        name: "Discovery workshop",
        label: "Half-day to one day",
        pitch: "Kick off a product or feature with everyone aligned.",
        bullets: [
          "Goals, users and problems mapped together",
          "Journey mapping and opportunity spotting",
          "Idea generation and prioritisation",
          "Written summary with agreed next steps",
        ],
        steps: [
          { title: "Prepare", text: "Pre-calls to understand goals, people and constraints.", deliverable: "Workshop plan" },
          { title: "Facilitate", text: "Structured exercises to map the problem and users.", deliverable: "Journey and problem maps" },
          { title: "Decide", text: "Generate options and agree priorities.", deliverable: "Prioritised ideas" },
          { title: "Summarise", text: "Clean write-up of outcomes and owners.", deliverable: "Summary and action plan" },
        ],
      },
      {
        id: "design-sprint",
        name: "Design sprint",
        label: "Multi-day, with prototype",
        pitch: "Go from problem to a tested prototype in one focused sprint.",
        bullets: [
          "Problem framing and sketching",
          "Decision on the best concept",
          "Realistic prototype",
          "Testing with real users at the end",
        ],
        steps: [
          { title: "Map", text: "Agree the challenge and target.", deliverable: "Sprint target" },
          { title: "Sketch", text: "Everyone sketches solutions independently.", deliverable: "Solution sketches" },
          { title: "Prototype", text: "Build a realistic prototype of the chosen concept.", deliverable: "Clickable prototype" },
          { title: "Test", text: "Sessions with real users and a clear verdict.", deliverable: "Test findings" },
        ],
      },
    ],
    fit: [
      "You're starting a new product or major feature",
      "Stakeholders disagree on priorities or direction",
      "A feature has been stuck in discussion for weeks",
      "You want remote or in-person facilitation by a designer",
    ],
    notFit: ["You need general team-building or training — see Corporate Design Training", "Decision-makers can't attend"],
    included: ["Pre-workshop interviews", "Custom agenda and exercises", "Facilitation (remote or in person)", "Materials and digital boards", "Written summary", "Follow-up call"],
    outOfScope: ["Venue and travel costs", "Full design of the resulting product (available as Product Design)"],
    cases: ["simplerenovate", "nextbill"],
    featured: "simplerenovate",
    faq: [
      { q: "Remote or in person?", a: "Both. Remote workshops use shared digital boards; in-person sessions are planned with your venue." },
      { q: "Who should attend?", a: "The people who make and are affected by the decision — usually a founder or product lead, design, engineering and someone close to customers." },
      { q: "What happens after the workshop?", a: "You get a written summary with decisions, owners and next steps. Many teams continue into strategy or design work." },
      { q: "How many people can join?", a: "Workshops work best with around 4–10 active participants." },
    ],
    related: ["product-strategy", "product-design", "corporate-design-training"],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "teaching-mentoring",
    name: "Teaching & Mentoring",
    icon: "cap",
    group: "teaching",
    menuNote: "Guest lectures, mentoring and portfolio reviews",
    eyebrow: "For design schools, universities and emerging designers",
    h1: "Teaching that makes design thinking stick.",
    intro:
      "Guest lectures, one-on-one and cohort mentoring, and portfolio reviews for design students and emerging designers — practical, warm and grounded in real product work.",
    summary: [
      "As guest faculty and mentor, Ritika helps students and juniors think clearly, design with empathy and build portfolios that open doors.",
      "Every session is tailored to the audience — from first-year students to bootcamp cohorts preparing for their first roles.",
    ],
    offers: [
      {
        id: "guest-lecture",
        name: "Guest lecture",
        label: "Single session or series",
        pitch: "Keynote sessions and lectures at design schools and universities.",
        bullets: [
          "Topics tailored to the course",
          "Real project examples and live critique",
          "Q&A and discussion",
          "Slides shared afterwards",
        ],
        steps: [
          { title: "Brief", text: "Agree topic, audience level and learning goals with faculty.", deliverable: "Session outline" },
          { title: "Prepare", text: "Build the session around real product examples.", deliverable: "Session materials" },
          { title: "Teach", text: "Lecture, exercises and discussion.", deliverable: "Live session" },
          { title: "Follow up", text: "Share materials and answer follow-up questions.", deliverable: "Slides and resources" },
        ],
      },
      {
        id: "mentoring",
        name: "Mentoring & portfolio reviews",
        label: "One-on-one or cohort",
        pitch: "Actionable critique and guidance for students and junior designers.",
        bullets: [
          "Portfolio structure and storytelling",
          "Case-study critique",
          "Career and interview guidance",
          "Cohort sessions for classes or bootcamps",
        ],
        steps: [
          { title: "Review", text: "Look at the portfolio or work in advance.", deliverable: "Written notes" },
          { title: "Session", text: "Walk through strengths, gaps and priorities.", deliverable: "Live feedback" },
          { title: "Plan", text: "Agree what to change and in what order.", deliverable: "Improvement plan" },
          { title: "Check in", text: "Optional follow-up to review changes.", deliverable: "Follow-up review" },
        ],
      },
    ],
    fit: [
      "Design schools and universities looking for an industry practitioner",
      "Students preparing portfolios for internships or first roles",
      "Bootcamps wanting portfolio reviews for a cohort",
      "Junior designers wanting a senior mentor",
    ],
    notFit: ["Accredited course delivery end to end", "Product teams — see Corporate Design Training"],
    included: ["Tailored session content", "Real project examples", "Exercises and critique", "Materials shared afterwards"],
    outOfScope: ["Grading and assessment", "Full curriculum design"],
    cases: [],
    topics: [
      { title: "Design Thinking", text: "Reframing problems and generating ideas through human-centered methods." },
      { title: "UX Research", text: "Research, journeys and usability — designing for real people." },
      { title: "Product Design", text: "From discovery to launch: building products that matter." },
      { title: "Interaction Design", text: "Motion, feedback and the craft of intuitive interfaces." },
      { title: "Human-Centered Design", text: "Empathy and inclusion as the foundation of good design." },
      { title: "Portfolio Building", text: "Telling your story and presenting work that gets you hired." },
    ],
    faq: [
      { q: "What topics can you teach?", a: "Design thinking, UX research, product design, interaction design, human-centered design and portfolio building — tailored to your course." },
      { q: "Do you teach online?", a: "Yes, sessions can be online or on campus." },
      { q: "Can you review a whole class's portfolios?", a: "Yes — cohort portfolio reviews are available for classes and bootcamps." },
      { q: "How do I invite you as a guest lecturer?", a: "Get in touch with the course, audience and preferred dates, and we'll plan the session together." },
    ],
    related: ["corporate-design-training", "product-workshops", "product-design"],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "corporate-design-training",
    name: "Corporate Design Training",
    icon: "briefcase",
    group: "teaching",
    menuNote: "Upskill product and design teams",
    eyebrow: "For product, design and marketing teams",
    h1: "Design training that levels up the whole product team.",
    intro:
      "Hands-on workshops that give product managers, developers, marketers and junior designers practical design skills they use the next day.",
    summary: [
      "When only designers understand design, every decision bottlenecks through them. Training gives the whole team a shared language for users, usability and good UI.",
      "Programmes are built around your product, so exercises use your real screens and problems.",
    ],
    offers: [
      {
        id: "team-workshop",
        name: "Team workshop",
        label: "Half-day to two days",
        pitch: "A focused, practical workshop on one topic.",
        bullets: [
          "UX fundamentals, research, usability or UI basics",
          "Exercises using your own product",
          "Remote or in person",
          "Takeaway checklists and templates",
        ],
        steps: [
          { title: "Discover", text: "Understand the team, their roles and skill gaps.", deliverable: "Training brief" },
          { title: "Design", text: "Build the agenda around your product.", deliverable: "Custom agenda" },
          { title: "Deliver", text: "Hands-on sessions with real exercises.", deliverable: "Workshop" },
          { title: "Reinforce", text: "Checklists and templates to keep using it.", deliverable: "Takeaway toolkit" },
        ],
      },
      {
        id: "training-programme",
        name: "Training programme",
        label: "Series over several weeks",
        pitch: "A multi-session programme that builds lasting capability.",
        bullets: [
          "Series of sessions building on each other",
          "Live projects on your product between sessions",
          "Reviews and feedback",
          "Progress summary for team leads",
        ],
        steps: [
          { title: "Assess", text: "Baseline the team's current skills.", deliverable: "Skills assessment" },
          { title: "Plan", text: "Programme mapped to your goals.", deliverable: "Programme plan" },
          { title: "Train", text: "Sessions plus live project work.", deliverable: "Sessions and reviews" },
          { title: "Review", text: "What changed and what to focus on next.", deliverable: "Progress summary" },
        ],
      },
    ],
    fit: [
      "Product managers and developers who make design decisions daily",
      "Marketing teams creating digital experiences",
      "Junior design teams without a senior lead",
      "Companies building a design culture",
    ],
    notFit: ["You need a product designed — see Product Design", "Certification-based courses"],
    included: ["Training needs assessment", "Custom agenda", "Hands-on exercises with your product", "Templates and checklists", "Summary for team leads"],
    outOfScope: ["Venue and travel costs", "Formal certification"],
    cases: [],
    topics: [
      { title: "UX fundamentals", text: "Users, journeys and usability principles for non-designers." },
      { title: "Research on a budget", text: "Interviews and quick testing any team can run." },
      { title: "UI basics", text: "Layout, hierarchy, type and colour that make screens clear." },
      { title: "Design systems in practice", text: "Working with components and tokens across teams." },
    ],
    faq: [
      { q: "Who is the training for?", a: "Anyone who shapes the product: product managers, developers, marketers and junior designers." },
      { q: "Can it use our own product?", a: "Yes — exercises are built around your real screens and problems." },
      { q: "Remote or on site?", a: "Either. Remote sessions use shared boards; on-site workshops are planned with your team." },
      { q: "How long is a workshop?", a: "From a half-day single topic to a multi-week programme, depending on goals." },
    ],
    related: ["product-workshops", "design-systems", "teaching-mentoring"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
