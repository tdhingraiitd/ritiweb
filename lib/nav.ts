/**
 * The site menu. The header mega-menus, the mobile menu and the footer all read from here.
 *
 * Each dropdown has a layout:
 *  - "cards":   two columns of items with an icon and a one-line description (Services)
 *  - "columns": side-by-side groups, each with a small heading (Industries, Shop)
 *  - "stack":   groups stacked in one column, each with a small heading (Resources)
 */

export type Icon =
  | "pen" | "compass" | "search" | "refresh" | "layers" | "users" | "cap" | "briefcase"
  | "bag" | "frame" | "sticker" | "print" | "wall";

export type NavLink = { label: string; href: string; note?: string; icon?: Icon };
export type NavGroup = { heading?: string; links: NavLink[] };
export type NavItem = {
  label: string;
  href: string;
  layout?: "cards" | "columns" | "stack";
  groups?: NavGroup[];
  footer?: { label: string; href: string };
};

export const NAV: NavItem[] = [
  {
    label: "Services",
    href: "/consulting",
    layout: "cards",
    groups: [
      {
        links: [
          { label: "Product Design", href: "/product-design", note: "UX/UI for apps, platforms and dashboards", icon: "pen" },
          { label: "Product Strategy", href: "/consulting#product-strategy", note: "Vision, roadmap and what to build first", icon: "compass" },
          { label: "UX Audit", href: "/consulting#ux-audit", note: "Find what's costing you users, and fix it", icon: "search" },
          { label: "UI Modernization", href: "/consulting#ui-modernization", note: "Refresh a dated product without a rebuild", icon: "refresh" },
          { label: "Design Systems", href: "/consulting#design-systems", note: "One system so every team ships consistently", icon: "layers" },
          { label: "Product Workshops", href: "/consulting#product-workshops", note: "Align teams on problems, users and priorities", icon: "users" },
          { label: "Teaching & Mentoring", href: "/teaching", note: "Guest lectures, mentoring and portfolio reviews", icon: "cap" },
          { label: "Corporate Design Training", href: "/teaching#corporate-design-training", note: "Upskill product and design teams", icon: "briefcase" },
        ],
      },
    ],
    footer: { label: "Book a discovery call", href: "/contact" },
  },
  {
    label: "Industries",
    href: "/industries",
    layout: "columns",
    groups: [
      {
        heading: "By industry",
        links: [
          { label: "SaaS & B2B", href: "/industries#saas" },
          { label: "E-commerce", href: "/industries#commerce" },
          { label: "Healthcare", href: "/industries#healthcare" },
          { label: "Travel", href: "/industries#travel" },
          { label: "Fintech & Billing", href: "/industries#fintech" },
          { label: "Marketplaces", href: "/industries#marketplace" },
        ],
      },
      {
        heading: "By client",
        links: [
          { label: "Startups", href: "/consulting#startups" },
          { label: "Enterprises", href: "/consulting#enterprises" },
          { label: "Institutions", href: "/consulting#institutions" },
        ],
      },
      {
        heading: "By product",
        links: [
          { label: "Admin dashboards", href: "/work/saas-admin-platform" },
          { label: "Healthcare platforms", href: "/work/visirad-healthcare-dashboard" },
          { label: "Mobile & web apps", href: "/work/simplerenovate" },
          { label: "Brand & website", href: "/work/microcart" },
        ],
      },
    ],
    footer: { label: "All industries", href: "/industries" },
  },
  {
    label: "Resources",
    href: "/insights",
    layout: "stack",
    groups: [
      {
        heading: "Articles",
        links: [
          { label: "UX & research", href: "/insights?topic=ux" },
          { label: "Product design", href: "/insights?topic=product" },
          { label: "Design systems", href: "/insights?topic=systems" },
          { label: "AI in design", href: "/insights?topic=ai" },
        ],
      },
      {
        heading: "Learn",
        links: [
          { label: "Teaching & creativity notes", href: "/insights?topic=teaching" },
          { label: "Portfolio reviews", href: "/teaching#portfolio-reviews" },
        ],
      },
      {
        heading: "Art",
        links: [
          { label: "Artwork portfolio", href: "/artwork" },
          { label: "Exhibitions", href: "/artwork#exhibitions" },
          { label: "Notes from the studio", href: "/insights?topic=art" },
        ],
      },
    ],
    footer: { label: "Browse all articles", href: "/insights" },
  },
  {
    label: "Shop",
    href: "/shop",
    layout: "columns",
    groups: [
      {
        heading: "Shop",
        links: [
          { label: "Original art", href: "/shop?cat=original" },
          { label: "Art prints", href: "/shop?cat=print" },
          { label: "Stickers", href: "/shop?cat=sticker" },
          { label: "Everything", href: "/shop" },
        ],
      },
      {
        heading: "Experience",
        links: [
          { label: "Virtual gallery", href: "/shop/gallery", note: "Walk the gallery, works at true scale" },
          { label: "See it on a wall", href: "/shop/gallery", note: "Preview a painting at home" },
        ],
      },
      {
        heading: "Help",
        links: [
          { label: "Your bag", href: "/shop/cart" },
          { label: "Commission a painting", href: "/contact" },
        ],
      },
    ],
    footer: { label: "Enter the gallery", href: "/shop/gallery" },
  },
  { label: "Results", href: "/results" },
  { label: "Compare", href: "/compare" },
];

const clean = (p: string) => p.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

/** Is this menu item the section of the current page? */
export function isCurrent(item: NavItem, pathname: string) {
  const here = clean(pathname);
  if (item.label === "Results") return here === "/results" || here.startsWith("/work/");
  if (item.label === "Resources") return here === "/insights" || here.startsWith("/artwork");
  if (item.label === "Shop") return here.startsWith("/shop");
  if (item.label === "Services") return ["/consulting", "/product-design", "/teaching"].includes(here);
  return clean(item.href) === here;
}

/** Footer link columns (same pages as the menu, laid out as a sitemap). */
export const FOOTER: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "Product Design", href: "/product-design" },
      { label: "Product Strategy", href: "/consulting#product-strategy" },
      { label: "UX Audit", href: "/consulting#ux-audit" },
      { label: "UI Modernization", href: "/consulting#ui-modernization" },
      { label: "Design Systems", href: "/consulting#design-systems" },
      { label: "Product Workshops", href: "/consulting#product-workshops" },
      { label: "Teaching & Mentoring", href: "/teaching" },
      { label: "Corporate Training", href: "/teaching#corporate-design-training" },
      { label: "All services", href: "/consulting" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "SaaS & B2B", href: "/industries#saas" },
      { label: "E-commerce", href: "/industries#commerce" },
      { label: "Healthcare", href: "/industries#healthcare" },
      { label: "Travel", href: "/industries#travel" },
      { label: "Fintech & Billing", href: "/industries#fintech" },
      { label: "Marketplaces", href: "/industries#marketplace" },
      { label: "Startups", href: "/consulting#startups" },
      { label: "Institutions", href: "/consulting#institutions" },
      { label: "All industries", href: "/industries" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "UX & Research", href: "/insights?topic=ux" },
      { label: "Product Design", href: "/insights?topic=product" },
      { label: "Design Systems", href: "/insights?topic=systems" },
      { label: "AI in Design", href: "/insights?topic=ai" },
      { label: "Teaching Notes", href: "/insights?topic=teaching" },
      { label: "Studio Notes", href: "/insights?topic=art" },
      { label: "Portfolio Reviews", href: "/teaching#portfolio-reviews" },
      { label: "All articles", href: "/insights" },
    ],
  },
  {
    heading: "Shop & Art",
    links: [
      { label: "Original Art", href: "/shop?cat=original" },
      { label: "Art Prints", href: "/shop?cat=print" },
      { label: "Stickers", href: "/shop?cat=sticker" },
      { label: "Virtual Gallery", href: "/shop/gallery" },
      { label: "Artwork Portfolio", href: "/artwork" },
      { label: "Exhibitions", href: "/artwork#exhibitions" },
      { label: "Commission a Painting", href: "/contact" },
      { label: "Your Bag", href: "/shop/cart" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Results", href: "/results" },
      { label: "Compare", href: "/compare" },
      { label: "Work With Me", href: "/contact" },
      { label: "Book a Consultation", href: "/contact" },
      { label: "Schedule a Workshop", href: "/contact" },
      { label: "Contact", href: "/contact" },
      { label: "hello@ritikadhingra.com", href: "mailto:hello@ritikadhingra.com" },
    ],
  },
];
