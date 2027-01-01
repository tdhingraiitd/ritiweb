/** The site menu. Header, mobile menu and footer all read from here. */

export type NavLink = { label: string; href: string; note?: string };
export type NavItem = { label: string; href: string; children?: NavLink[] };

export const NAV: NavItem[] = [
  {
    label: "Services",
    href: "/product-design",
    children: [
      { label: "Product Design", href: "/product-design", note: "UX/UI for apps, platforms and design systems" },
      { label: "Consulting", href: "/consulting", note: "Audits, strategy and design leadership" },
      { label: "Teaching & Workshops", href: "/teaching", note: "Guest lectures, mentoring, team training" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "SaaS & Analytics", href: "/industries#saas" },
      { label: "Fintech", href: "/industries#fintech" },
      { label: "Government", href: "/industries#government" },
      { label: "Commerce", href: "/industries#commerce" },
      { label: "Wellness", href: "/industries#wellness" },
      { label: "Enterprise", href: "/industries#enterprise" },
    ],
  },
  {
    label: "Resources",
    href: "/insights",
    children: [
      { label: "Insights", href: "/insights", note: "Articles on design, product and craft" },
      { label: "Artwork portfolio", href: "/artwork", note: "Paintings, exhibitions and commissions" },
    ],
  },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "All products", href: "/shop" },
      { label: "Virtual gallery", href: "/shop/gallery", note: "Walk the gallery, see works to scale" },
      { label: "Original art", href: "/shop?cat=original" },
      { label: "Art prints", href: "/shop?cat=print" },
      { label: "Stickers", href: "/shop?cat=sticker" },
    ],
  },
  { label: "Results", href: "/results" },
  { label: "Compare", href: "/compare" },
];

const clean = (p: string) => p.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

/** Is this menu item the section of the current page? */
export function isCurrent(item: NavItem, pathname: string) {
  const here = clean(pathname);
  const hrefs = [item.href, ...(item.children ?? []).map((c) => c.href)].map(clean);
  if (item.label === "Results" && here.startsWith("/project-")) return true;
  if (item.label === "Resources" && here.startsWith("/artwork")) return true;
  if (item.label === "Shop" && here.startsWith("/shop")) return true;
  return hrefs.includes(here);
}
