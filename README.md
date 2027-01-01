# Ritika Dhingra — Portfolio

Next.js (App Router, React, TypeScript) site, deployed on Vercel (project `ritika-dhingra-portfolio`).
Every page is pre-rendered as static HTML at build time.

## Where things live

| Path | What it is |
|---|---|
| `app/page.tsx` | Home page |
| `app/<page>/page.tsx` | Every other page (e.g. `app/artwork/page.tsx` → `/artwork`), with its title and description at the top |
| `app/layout.tsx` | Shared shell: `<head>`, header, mobile menu, footer, back-to-top, site script |
| `components/` | Header, Footer, MobileMenu, Progress, ToTop, FallbackImg |
| `lib/services.ts` | The 8 service pages (/services/<slug>): hero, ways to engage, process steps, fit, what's included, matched case studies, FAQ. Engagement lengths and process copy are drafts to confirm |
| `lib/industries.ts` | The 6 industry pages (/industries/<id>): hero, capabilities, build pitch, FAQ. Stats come automatically from the matching case-study results |
| `lib/nav.ts` | The top menu (Services, Industries, Resources, Shop, Results, Compare) — header, mobile menu and dropdowns all read from it |
| `lib/case-studies.ts` | Ritika's case studies (text, cover image, results, Figma link). Each becomes a page at /work/<slug> and feeds the home page, Product Design, Results, Industries and menus. Covers live in `public/assets/img/work/` |
| `app/compare/page.tsx` | The Compare table — edit the rows at the top of the file |
| `public/assets/css/style.css` | All styling |
| `public/assets/js/main.js` | Interactions (theme toggle, animations, carousel, filters, WhatsApp links). The WhatsApp number is `WA_NUMBER` here — still a placeholder. |
| `public/assets/img/` | Site images |
| `redirects.json` | Old `.html` addresses permanently redirect to the clean URLs |

## Shop

| Page | What it is |
|---|---|
| `/shop` | All products with category tabs (original art, prints, stickers) |
| `/shop/gallery` | Virtual gallery: originals hung at true scale, close-up zoom, "view on a wall" (incl. the buyer's own wall photo) |
| `/shop/<product>` | Product page with sizes/options and "Add to bag" |
| `/shop/cart` | Bag and checkout: pay online (Razorpay) or send the order on WhatsApp |

**Edit products, prices and stock** in `lib/products.ts` (instructions at the top). Items marked `sample: true` are placeholders and show a "Sample" badge — replace them with real products.
**Shipping fees, WhatsApp number and email** are in `lib/shop-config.ts`. The WhatsApp number is still a placeholder (`919999999999`); change it there and in `public/assets/js/main.js`.

**Turning on online payments (Razorpay)**
1. Create a Razorpay account and complete KYC. For international cards, enable International Payments in the Razorpay dashboard.
2. In Vercel → Project → Settings → Environment Variables add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` (use the `rzp_test_…` keys on Preview first).
3. Redeploy. The "Pay securely" button appears by itself; until then checkout offers WhatsApp only.

Prices are always recalculated on the server from `lib/products.ts`, so a buyer can't change what they pay. Paid orders (with the buyer's name, phone, address and items) appear under Orders in the Razorpay dashboard. International orders that include an original are sent to WhatsApp for a shipping quote instead of being paid online.

## How changes go live

| Branch | What happens on push | URL |
|---|---|---|
| `dev` | Preview deployment for review | https://ritika-dhingra-portfolio-git-dev-tushars-projects-dd5d2206.vercel.app |
| `main` | **Production** | https://ritika-dhingra-portfolio.vercel.app |

1. Make changes on `dev` (switch the branch dropdown on GitHub to `dev` before editing).
2. Open the dev preview link and review.
3. When happy, open a pull request `dev` → `main` on GitHub and merge it. Production updates in about a minute.

Don't edit `main` directly — anything pushed there goes live straight away.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```
