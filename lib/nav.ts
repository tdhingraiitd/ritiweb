/**
 * The site menu. The header mega-menus, the mobile menu and the footer all read from here.
 *
 * Each dropdown has a layout:
 *  - "cards":   two columns of items with an icon and a one-line description (Services)
 *  - "columns": side-by-side groups, each with a small heading (Industries, Shop)
 *  - "stack":   groups stacked in one column, each with a small heading (Resources)
 */

import { SERVICES } from "./services";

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
    href: "/services",
    layout: "cards",
    groups: [
      {
        links: SERVICES.map((x) => ({ label: x.name, href: `/services/${x.slug}`, note: x.menuNote, icon: x.icon })),
      },
    ],
    footer: { label: "View all services", href: "/services" },
  },
  {
    label: "Industries",
    href: "/industries",
    layout: "columns",
    groups: [
      {
        heading: "By industry",
        links: [
          { label: "SaaS & B2B", href: "/industries/saas" },
          { label: "E-commerce", href: "/industries/commerce" },
          { label: "Healthcare", href: "/industries/healthcare" },
          { label: "Travel", href: "/industries/travel" },
          { label: "Fintech & Billing", href: "/industries/fintech" },
          { label: "Marketplaces", href: "/industries/marketplace" },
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
        heading: "Art & visual",
        links: [
          { label: "Visual & motion design", href: "/visual-design" },
          { label: "Artwork portfolio", href: "/artwork" },
          { label: "Printmaking", href: "/artwork#printmaking" },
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
  if (item.label === "Resources") return here === "/insights" || here.startsWith("/artwork") || here === "/visual-design";
  if (item.label === "Shop") return here.startsWith("/shop");
  if (item.label === "Services") return here.startsWith("/services") || ["/consulting", "/product-design", "/teaching"].includes(here);
  return clean(item.href) === here;
}

/** Footer link columns (same pages as the menu, laid out as a sitemap). */
export const FOOTER: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Services",
    links: [
      ...SERVICES.map((x) => ({ label: x.name, href: `/services/${x.slug}` })),
      { label: "All services", href: "/services" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "SaaS & B2B", href: "/industries/saas" },
      { label: "E-commerce", href: "/industries/commerce" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Travel", href: "/industries/travel" },
      { label: "Fintech & Billing", href: "/industries/fintech" },
      { label: "Marketplaces", href: "/industries/marketplace" },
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
      { label: "Visual & Motion Design", href: "/visual-design" },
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
