/** Case studies, as shown on the Results and Industries pages. Taken from each project page. */

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  tags: string;
  summary: string;
  image: string;
  fallback: string;
  industries: IndustryId[];
  results: { n: string; t: string }[];
};

export type IndustryId = "saas" | "fintech" | "government" | "commerce" | "wellness" | "enterprise";

export const INDUSTRIES: { id: IndustryId; name: string; blurb: string }[] = [
  { id: "saas", name: "SaaS & Analytics", blurb: "Data-dense products where clarity turns complexity into decisions." },
  { id: "fintech", name: "Fintech", blurb: "Money tools where trust, accuracy and speed of operation matter most." },
  { id: "government", name: "Government & Public Services", blurb: "Services used by everyone, so they have to work for everyone." },
  { id: "commerce", name: "Commerce & Retail", blurb: "Shopping journeys shaped to convert first-time visitors and bring them back." },
  { id: "wellness", name: "Health & Wellness", blurb: "Calm, habit-forming experiences people choose to return to." },
  { id: "enterprise", name: "Enterprise & Design Systems", blurb: "Shared systems that let many teams ship consistent products faster." },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    "slug": "project-atlas",
    "name": "Atlas",
    "title": "Analytics Platform Redesign",
    "tags": "SaaS · Enterprise · 2025",
    "summary": "Rebuilding a sprawling enterprise analytics suite around a unified design system — cutting time-to-insight by 40%.",
    "image": "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&h=800&q=80",
    "fallback": "https://picsum.photos/seed/system72376/1280/760",
    "industries": [
      "saas",
      "enterprise"
    ],
    "results": [
      {
        "n": "40%",
        "t": "Faster time-to-insight"
      },
      {
        "n": "35%",
        "t": "Fewer support tickets"
      },
      {
        "n": "100%",
        "t": "Product lines on one system"
      }
    ]
  },
  {
    "slug": "project-bloom",
    "name": "Bloom",
    "title": "Commerce App",
    "tags": "Mobile · Commerce · 2023",
    "summary": "A delightful, friction-free shopping experience for a growing D2C brand — lifting conversion by 28%.",
    "image": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&h=800&q=80",
    "fallback": "https://picsum.photos/seed/mobile21776/1280/760",
    "industries": [
      "commerce"
    ],
    "results": [
      {
        "n": "28%",
        "t": "Higher conversion"
      },
      {
        "n": "22%",
        "t": "More repeat purchases"
      },
      {
        "n": "1.6×",
        "t": "Avg. session depth"
      }
    ]
  },
  {
    "slug": "project-civic",
    "name": "Civic One",
    "title": "Public Services Portal",
    "tags": "Government · 2024",
    "summary": "Accessible, plain-language digital services for citizens across a state government — built to WCAG AA.",
    "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&h=800&q=80",
    "fallback": "https://picsum.photos/seed/gov44718/1280/760",
    "industries": [
      "government"
    ],
    "results": [
      {
        "n": "89%",
        "t": "Task completion (from 58%)"
      },
      {
        "n": "AA",
        "t": "WCAG conformance"
      },
      {
        "n": "30+",
        "t": "Services unified"
      }
    ]
  },
  {
    "slug": "project-ledger",
    "name": "Ledger",
    "title": "Fintech Dashboard",
    "tags": "SaaS · Fintech · 2023",
    "summary": "A trustworthy, data-dense dashboard that lets finance teams move money confidently without errors.",
    "image": "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&h=800&q=80",
    "fallback": "https://picsum.photos/seed/product36792/1280/760",
    "industries": [
      "saas",
      "fintech"
    ],
    "results": [
      {
        "n": "31%",
        "t": "Fewer operational errors"
      },
      {
        "n": "50%",
        "t": "Faster operator onboarding"
      },
      {
        "n": "4.7",
        "t": "Internal satisfaction"
      }
    ]
  },
  {
    "slug": "project-meadow",
    "name": "Meadow",
    "title": "Wellness App",
    "tags": "Mobile · Consumer · 2024",
    "summary": "A calm, habit-forming wellness companion for a Series A startup — designed to feel soothing, never gamified.",
    "image": "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=1200&h=800&q=80",
    "fallback": "https://picsum.photos/seed/mobile8970/1280/760",
    "industries": [
      "wellness"
    ],
    "results": [
      {
        "n": "46%",
        "t": "Day-30 retention"
      },
      {
        "n": "2×",
        "t": "App-store features"
      },
      {
        "n": "4.8",
        "t": "Average rating"
      }
    ]
  },
  {
    "slug": "project-nova",
    "name": "Nova",
    "title": "Enterprise Design System",
    "tags": "Enterprise · Design System · 2022",
    "summary": "A scalable, accessible, token-driven design system adopted across 40+ product teams.",
    "image": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&h=800&q=80",
    "fallback": "https://picsum.photos/seed/system77471/1280/760",
    "industries": [
      "enterprise"
    ],
    "results": [
      {
        "n": "40+",
        "t": "Teams adopted"
      },
      {
        "n": "50%",
        "t": "Faster design-to-dev"
      },
      {
        "n": "AA",
        "t": "Accessible by default"
      }
    ]
  }
];
