/**
 * Ritika's visual, motion and brand work — from her Google Drive portfolio folders.
 *
 * To add work later: drop the optimised files in /public/assets/visual/<category>/
 * and add an entry to VISUAL_WORK. A category only shows on the page once it has work,
 * so folders still to come (AI videos, illustrations, branding, presentations) stay hidden until then.
 */

export type VisualCategoryId = "motion" | "ai-video" | "social" | "branding" | "ui" | "illustration" | "print" | "presentation" | "printmaking" | "drawing";

export const VISUAL_CATEGORIES: { id: VisualCategoryId; name: string; blurb: string }[] = [
  { id: "branding", name: "Branding & Packaging", blurb: "Logos, brand guidelines and packaging — the identity and everything it has to work on." },
  { id: "ui", name: "UI & Web", blurb: "Websites, landing pages, dashboards and app screens." },
  { id: "motion", name: "GIF & Video", blurb: "Reels, stories and animated posts made to stop the scroll." },
  { id: "ai-video", name: "AI Videos", blurb: "Short films made with generative AI tools." },
  { id: "illustration", name: "Illustrations", blurb: "Characters, stickers, comics and patterns." },
  { id: "social", name: "Social Media", blurb: "Feed posts and carousels for consumer brands." },
  { id: "print", name: "Posters & Typography", blurb: "Posters, type experiments and campaign layouts." },
  { id: "presentation", name: "Presentations", blurb: "Presentations and pitch decks brought to life." },
];

export type VisualWork = {
  id: string;
  cat: VisualCategoryId;
  title: string;
  client?: string;
  /** e.g. "Instagram Reel · 9:16" */
  format: string;
  kind: "video" | "image";
  /** Video file (kind "video") or image file (kind "image") */
  src: string;
  /** Still frame shown before a video plays */
  poster?: string;
  w: number;
  h: number;
  /** Video has a soundtrack worth unmuting */
  sound?: boolean;
  /** Carousel post: every slide in order (the first is also src) */
  slides?: string[];
  /** Imagery made with generative AI */
  ai?: boolean;
  /** Longer description shown in the viewer */
  note?: string;
  /** Original post, e.g. on Behance */
  link?: string;
  /** Tall page-length images: the viewer scrolls instead of shrinking them */
  scroll?: boolean;
  /** Embedded player URL (e.g. a Google Drive preview) used when the file isn't hosted here */
  embed?: string;
  /** Opens a page instead of the lightbox */
  href?: string;
  /** Slug of the brand case study this piece belongs to */
  brandStudy?: string;
};

export const VISUAL_WORK: VisualWork[] = [
  // Branding & Packaging
  { id: "love-herbz", cat: "branding", title: "Love Herbz brand guidelines", client: "Love Herbz", format: "Brand guidelines · 11 pages", href: "/visual-design/love-herbz", brandStudy: "love-herbz", kind: "image", src: "/assets/visual/branding/love-herbz-02.jpg", w: 1200, h: 713, slides: [
      "/assets/visual/branding/love-herbz-01.jpg",
      "/assets/visual/branding/love-herbz-02.jpg",
      "/assets/visual/branding/love-herbz-03.jpg",
      "/assets/visual/branding/love-herbz-04.jpg",
      "/assets/visual/branding/love-herbz-05.jpg",
      "/assets/visual/branding/love-herbz-06.jpg",
      "/assets/visual/branding/love-herbz-07.jpg",
      "/assets/visual/branding/love-herbz-08.jpg",
      "/assets/visual/branding/love-herbz-09.jpg",
      "/assets/visual/branding/love-herbz-10.jpg",
      "/assets/visual/branding/love-herbz-11.jpg",
    ] },
  { id: "tacious-packaging", cat: "branding", title: "Tacious paste pouches", client: "Tacious", format: "Packaging · Laksa, Rendang, Sambal", kind: "video", src: "/assets/visual/branding/tacious-packaging.mp4", poster: "/assets/visual/branding/tacious-packaging.jpg", w: 1400, h: 482 },
  { id: "aureole", cat: "branding", title: "Aureole Farm brand guidelines", client: "Aureole Farm", format: "Brand guidelines · 12 pages", href: "/visual-design/aureole-farm", brandStudy: "aureole-farm", kind: "image", src: "/assets/visual/branding/aureole-01.jpg", w: 1200, h: 828, slides: [
      "/assets/visual/branding/aureole-01.jpg",
      "/assets/visual/branding/aureole-02.jpg",
      "/assets/visual/branding/aureole-03.jpg",
      "/assets/visual/branding/aureole-04.jpg",
      "/assets/visual/branding/aureole-05.jpg",
      "/assets/visual/branding/aureole-06.jpg",
      "/assets/visual/branding/aureole-07.jpg",
      "/assets/visual/branding/aureole-08.jpg",
      "/assets/visual/branding/aureole-09.jpg",
      "/assets/visual/branding/aureole-10.jpg",
      "/assets/visual/branding/aureole-11.jpg",
      "/assets/visual/branding/aureole-12.jpg",
    ] },
  { id: "cravino-makhana", cat: "branding", title: "Makhana pack — Peri Peri and Pudina", client: "Cravino Fresh Crunch", format: "Packaging · pouch artwork", kind: "image", src: "/assets/visual/branding/cravino-peri-peri.jpg", w: 1400, h: 698, slides: [
      "/assets/visual/branding/cravino-peri-peri.jpg",
      "/assets/visual/branding/cravino-pudina.jpg",
    ] },
  { id: "glayvia-logo", cat: "branding", title: "Glayvia logo", client: "Glayvia", format: "Logo · two versions", kind: "image", src: "/assets/visual/branding/glayvia-logo.jpg", w: 1200, h: 593 },
  { id: "food-angel-mascot", cat: "branding", title: "Food Angel mascot", client: "Food Angel", format: "Mascot · icon", kind: "image", src: "/assets/visual/branding/food-angel-mascot.jpg", w: 900, h: 640 },

  // From Behance — Branding & Packaging
  { id: "pomera", cat: "branding", title: "POMERA herbal tea", format: "Brand identity & packaging · 22 frames", kind: "image", src: "/assets/visual/behance/pomera/01.jpg", w: 1400, h: 788, note: "Meet POMERA — a refreshing take on herbal tea branding! Inspired by the goodness of nature and the charm of pomegranates, POMERA brings together vibrant colours, playful character illustrations, and thoughtfully designed packaging.", link: "https://www.behance.net/gallery/258896219/POMERA-Herbal-Tea-Brand-Identity-Packaging-Design", slides: [
      "/assets/visual/behance/pomera/01.jpg",
      "/assets/visual/behance/pomera/02.jpg",
      "/assets/visual/behance/pomera/03.jpg",
      "/assets/visual/behance/pomera/04.jpg",
      "/assets/visual/behance/pomera/05.jpg",
      "/assets/visual/behance/pomera/06.jpg",
      "/assets/visual/behance/pomera/07.jpg",
      "/assets/visual/behance/pomera/08.jpg",
      "/assets/visual/behance/pomera/09.jpg",
      "/assets/visual/behance/pomera/10.jpg",
      "/assets/visual/behance/pomera/11.jpg",
      "/assets/visual/behance/pomera/12.jpg",
      "/assets/visual/behance/pomera/13.jpg",
      "/assets/visual/behance/pomera/14.jpg",
      "/assets/visual/behance/pomera/15.jpg",
      "/assets/visual/behance/pomera/16.jpg",
      "/assets/visual/behance/pomera/17.jpg",
      "/assets/visual/behance/pomera/18.jpg",
      "/assets/visual/behance/pomera/19.jpg",
      "/assets/visual/behance/pomera/20.jpg",
      "/assets/visual/behance/pomera/21.jpg",
      "/assets/visual/behance/pomera/22.jpg",
    ] },
  { id: "pawli", cat: "branding", title: "Pawli pet brand", format: "Brand identity · logo · characters", kind: "image", src: "/assets/visual/behance/pawli/01.jpg", w: 1400, h: 996, note: "Pawli is a playful and friendly pet brand designed around the everyday joy of life with pets. The identity combines a warm visual language, cheerful colors, and playful illustrations to create a brand that feels approachable and lovable.", link: "https://www.behance.net/gallery/255692937/Pawli-Pet-Brand-Identity", slides: [
      "/assets/visual/behance/pawli/01.jpg",
      "/assets/visual/behance/pawli/02.jpg",
      "/assets/visual/behance/pawli/03.jpg",
      "/assets/visual/behance/pawli/04.jpg",
      "/assets/visual/behance/pawli/05.jpg",
      "/assets/visual/behance/pawli/06.jpg",
      "/assets/visual/behance/pawli/07.jpg",
      "/assets/visual/behance/pawli/08.jpg",
      "/assets/visual/behance/pawli/09.jpg",
      "/assets/visual/behance/pawli/10.jpg",
      "/assets/visual/behance/pawli/11.jpg",
      "/assets/visual/behance/pawli/12.jpg",
      "/assets/visual/behance/pawli/13.jpg",
      "/assets/visual/behance/pawli/14.jpg",
      "/assets/visual/behance/pawli/15.jpg",
      "/assets/visual/behance/pawli/16.jpg",
      "/assets/visual/behance/pawli/17.jpg",
      "/assets/visual/behance/pawli/18.jpg",
      "/assets/visual/behance/pawli/19.jpg",
      "/assets/visual/behance/pawli/20.jpg",
    ] },
  { id: "chupa-chups", cat: "branding", title: "Chupa Chups rebrand", format: "Rebrand concept · packaging", kind: "image", src: "/assets/visual/behance/chupa-chups/01.jpg", w: 1400, h: 788, note: "This rebranding of Chupa Chups modernizes the iconic candy brand while keeping its playful and recognizable identity intact. The new visual direction focuses on bold flavor differentiation, vibrant packaging, and a cleaner, more premium look.", link: "https://www.behance.net/gallery/249563289/Rebranding-of-Chupa-Chups", slides: [
      "/assets/visual/behance/chupa-chups/01.mp4",
      "/assets/visual/behance/chupa-chups/02.jpg",
      "/assets/visual/behance/chupa-chups/03.mp4",
      "/assets/visual/behance/chupa-chups/04.jpg",
      "/assets/visual/behance/chupa-chups/05.jpg",
      "/assets/visual/behance/chupa-chups/06.jpg",
      "/assets/visual/behance/chupa-chups/07.jpg",
      "/assets/visual/behance/chupa-chups/08.jpg",
      "/assets/visual/behance/chupa-chups/09.jpg",
      "/assets/visual/behance/chupa-chups/10.jpg",
      "/assets/visual/behance/chupa-chups/11.jpg",
      "/assets/visual/behance/chupa-chups/12.jpg",
      "/assets/visual/behance/chupa-chups/13.jpg",
      "/assets/visual/behance/chupa-chups/14.jpg",
    ] },
  { id: "lemon-juice", cat: "branding", title: "Lemora lemon juice", format: "Brand identity · packaging", kind: "image", src: "/assets/visual/behance/covers/lemon-juice.jpg", w: 808, h: 632, scroll: true, link: "https://www.behance.net/gallery/233907411/Branding-of-Lemon-Juice", slides: [
      "/assets/visual/behance/lemon-juice/01.jpg",
      "/assets/visual/behance/lemon-juice/02.jpg",
    ] },
  { id: "known-bakery", cat: "branding", title: "Known Bakery", format: "Branding · process board", kind: "image", src: "/assets/visual/behance/covers/known-bakery.jpg", w: 808, h: 632, scroll: true, link: "https://www.behance.net/gallery/120605127/Branding-projects-made-for-Known-Bakery", slides: [
      "/assets/visual/behance/known-bakery/01.jpg",
    ] },
  { id: "aasvad", cat: "branding", title: "Aasvad spices", format: "Packaging · logo ideation to pack", kind: "image", src: "/assets/visual/behance/covers/aasvad.jpg", w: 808, h: 632, scroll: true, link: "https://www.behance.net/gallery/122170935/Aasvad-Packaging", slides: [
      "/assets/visual/behance/aasvad/01.jpg",
    ] },
  { id: "cookies-character", cat: "branding", title: "Cookies brand character", format: "Character design · process", kind: "image", src: "/assets/visual/behance/covers/cookies-character.jpg", w: 808, h: 632, scroll: true, note: "Full process of development of brand character for Cookies. Project shows all steps of character development and mockups with the character.", link: "https://www.behance.net/gallery/122869791/Brand-Character-Design-for-Cookies", slides: [
      "/assets/visual/behance/cookies-character/01.jpg",
    ] },

  // UI & Web (from Behance)
  { id: "continual-home", cat: "ui", title: "Continual home page", format: "Website · IBMS software", kind: "image", src: "/assets/visual/behance/covers/continual-home.jpg", w: 808, h: 632, scroll: true, note: "Continual IBMS improves productivity by allowing each department to spend more time on crucial tasks instead of finding and sharing necessary data.", link: "https://www.behance.net/gallery/139868839/Continual-Home-Page", slides: [
      "/assets/visual/behance/continual-home/01.jpg",
    ] },
  { id: "continual-landing", cat: "ui", title: "Continual landing page", format: "Landing page", kind: "image", src: "/assets/visual/behance/covers/continual-landing.jpg", w: 808, h: 632, scroll: true, note: "Continual is a cloud-based Integrated Business Management System comprising a suite of integrated web and mobile apps that facilitate uninterrupted business operations.", link: "https://www.behance.net/gallery/139868367/Continual-Landing-Page", slides: [
      "/assets/visual/behance/continual-landing/01.jpg",
    ] },
  { id: "sales-dashboard", cat: "ui", title: "Sales dashboard", format: "Dashboard · Figma prototype", kind: "image", src: "/assets/visual/behance/covers/sales-dashboard.jpg", w: 808, h: 632, embed: "https://embed.figma.com/proto/ckz6F07JlbP8K1er2nN7Zy/Sales-Dashboard?node-id=1-265&node-type=canvas&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A265&embed-host=share", note: "Track revenue growth, analyse trends and see overall sales health in one place.", link: "https://www.behance.net/gallery/212189525/Sales-Dashboard" },
  { id: "travelz", cat: "ui", title: "Travelz website hero", format: "Responsive website · Figma prototype", kind: "image", src: "/assets/visual/behance/covers/travelz.jpg", w: 808, h: 632, embed: "https://embed.figma.com/proto/laqzlhlwGKb0JfIuQjRO1O/Travelz-Website?page-id=0%3A1&node-id=447-559&starting-point-node-id=447%3A559&embed-host=share", note: "A responsive travel website, “World Travel”, promoting destinations through engaging visuals and simple navigation.", link: "https://www.behance.net/gallery/231468477/Travelz-Wesbite-Hero-Section" },
  { id: "irctc-heuristic", cat: "ui", title: "UX heuristic evaluation of IRCTC", format: "UX audit · 8 boards", kind: "image", src: "/assets/visual/behance/covers/irctc-heuristic.jpg", w: 808, h: 632, link: "https://www.behance.net/gallery/174249703/UX-Heuristic-on-IRCTC", slides: [
      "/assets/visual/behance/irctc-heuristic/01.jpg",
      "/assets/visual/behance/irctc-heuristic/02.jpg",
      "/assets/visual/behance/irctc-heuristic/03.jpg",
      "/assets/visual/behance/irctc-heuristic/04.jpg",
      "/assets/visual/behance/irctc-heuristic/05.jpg",
      "/assets/visual/behance/irctc-heuristic/06.jpg",
      "/assets/visual/behance/irctc-heuristic/07.jpg",
      "/assets/visual/behance/irctc-heuristic/08.jpg",
    ] },
  { id: "unifarm", cat: "ui", title: "UniFarm landing page redesign", format: "Landing page · DeFi", kind: "image", src: "/assets/visual/behance/covers/unifarm.jpg", w: 808, h: 632, scroll: true, note: "UniFarm is a staking solution where the best projects in DeFi space come together to provide value to investors.", link: "https://www.behance.net/gallery/137114865/UniFarm-Landing-Page-Redesign", slides: [
      "/assets/visual/behance/unifarm/01.jpg",
    ] },
  { id: "oropocket", cat: "ui", title: "OroPocket landing page", format: "Landing page · fintech", kind: "image", src: "/assets/visual/behance/covers/oropocket.jpg", w: 808, h: 632, scroll: true, note: "OroPocket is a platform where you can instantly buy digital gold for as low as Rs 1 through a simple one-click process.", link: "https://www.behance.net/gallery/136790031/New-Version-OroPocket-Landing-Page", slides: [
      "/assets/visual/behance/oropocket/01.jpg",
    ] },
  { id: "food-smart", cat: "ui", title: "Food website with Smart Animate", format: "Web design · Figma prototype", kind: "image", src: "/assets/visual/behance/covers/food-smart.jpg", w: 808, h: 632, embed: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FvA5Ri56rrgMMwH9s0myWQ2%2FFOOD-SMART-ANIMATE%3Fpage-id%3D0%253A1%26type%3Ddesign%26node-id%3D2-49%26viewport%3D735%252C488%252C1%26t%3D8kaLEd7cf9yqKrQC-1%26scaling%3Dcontain%26starting-point-node-id%3D2%253A2%26show-proto-sidebar%3D1%26mode%3Ddesign", note: "Web design explored with Figma Smart Animate.", link: "https://www.behance.net/gallery/180297155/Food-Smart-Animate" },
  { id: "yoga-landing", cat: "ui", title: "Power Yoga landing page", format: "Landing page", kind: "image", src: "/assets/visual/behance/covers/yoga-landing.jpg", w: 808, h: 632, scroll: true, link: "https://www.behance.net/gallery/103008357/Landing-Page-of-Yoga", slides: [
      "/assets/visual/behance/yoga-landing/01.jpg",
    ] },
  { id: "music-app", cat: "ui", title: "Music app", format: "Mobile app · 3 screens", kind: "image", src: "/assets/visual/behance/music-app/01.jpg", w: 1400, h: 862, link: "https://www.behance.net/gallery/103008279/Music-App-Design" },

  // GIF & Video
  { id: "squeeze-the-day", cat: "motion", title: "Squeeze the day — lemon juice ad", format: "Motion · After Effects", kind: "image", src: "/assets/visual/behance/covers/squeeze.jpg", w: 808, h: 632, embed: "https://www-ccv.adobe.io/v1/player/ccv/SiWkUMbGBua/embed?api_key=behance1&bgcolor=%23191919", link: "https://www.behance.net/gallery/233860775/Squeeze-the-Day-with-Fresh-Lemon-Goodness" },
  { id: "popxo-beauty-symbols", cat: "motion", title: "What do the symbols on beauty products mean?", client: "POPxo Beauty", format: "Instagram Reel · 9:16", kind: "video", src: "/assets/visual/motion/popxo-beauty.mp4", poster: "/assets/visual/motion/popxo-beauty.jpg", w: 720, h: 1280, sound: true },
  { id: "huft-summer", cat: "motion", title: "Colours and joy of summer", client: "Heads Up For Tails", format: "Animated story · 9:16", kind: "video", src: "/assets/visual/motion/huft-summer.mp4", poster: "/assets/visual/motion/huft-summer.jpg", w: 720, h: 1280 },
  { id: "kiara-bridal-look", cat: "motion", title: "Elements of a bridal look", client: "POPxo Beauty", format: "Instagram Reel · 9:16", kind: "video", src: "/assets/visual/motion/kiara-look.mp4", poster: "/assets/visual/motion/kiara-look.jpg", w: 720, h: 1280, sound: true },
  { id: "republic-day", cat: "motion", title: "Happy Republic Day", client: "Chachi", format: "Animated post · 1:1", kind: "video", src: "/assets/visual/motion/republic-day.mp4", poster: "/assets/visual/motion/republic-day.jpg", w: 640, h: 640, sound: true },
  { id: "giveaway", cat: "motion", title: "Giveaway alert", format: "Instagram Reel · 9:16", kind: "video", src: "/assets/visual/motion/giveaway.mp4", poster: "/assets/visual/motion/giveaway.jpg", w: 720, h: 1280, sound: true },
  { id: "hindi-diwas", cat: "motion", title: "Hindi Diwas", client: "Chachi", format: "Animated post · 1:1", kind: "video", src: "/assets/visual/motion/hindi-diwas.mp4", poster: "/assets/visual/motion/hindi-diwas.jpg", w: 640, h: 640, sound: true },
  { id: "skill-india-tv", cat: "motion", title: "Logo reveal", client: "Skill India TV", format: "Logo animation · 16:9", kind: "video", src: "/assets/visual/motion/skill-india.mp4", poster: "/assets/visual/motion/skill-india.jpg", w: 1280, h: 720, sound: true },

  // AI Videos
  { id: "natureshell-mukteshwar", cat: "ai-video", title: "Route map: New Delhi to Mukteshwar", client: "NatureShell", format: "AI video · map animation · 16:9", kind: "image", src: "/assets/visual/motion/natureshell-mukteshwar.jpg", embed: "https://drive.google.com/file/d/1WgcluBwYl2fE64Aur2R3jY1Fl5fn69qP/preview", w: 1280, h: 620, ai: true },
  { id: "ai-medieval-battle", cat: "ai-video", title: "Medieval battle — cinematic trailer", format: "AI short film · 16:9", kind: "video", src: "/assets/visual/ai-video/medieval-battle.mp4", poster: "/assets/visual/ai-video/medieval-battle.jpg", w: 960, h: 540, sound: true, ai: true },

  // Illustrations
  { id: "sticker-collection", cat: "illustration", title: "Sticker collection", format: "Personal project · 9 boards", kind: "image", src: "/assets/visual/illustration/stickers-01.jpg", w: 1000, h: 871, slides: [
      "/assets/visual/illustration/stickers-01.jpg",
      "/assets/visual/illustration/stickers-02.jpg",
      "/assets/visual/illustration/stickers-03.jpg",
      "/assets/visual/illustration/stickers-04.jpg",
      "/assets/visual/illustration/stickers-05.jpg",
      "/assets/visual/illustration/stickers-06.jpg",
      "/assets/visual/illustration/stickers-07.jpg",
      "/assets/visual/illustration/stickers-08.jpg",
      "/assets/visual/illustration/stickers-09.jpg",
    ] },
  { id: "chef-kitchen", cat: "illustration", title: "Chef in the kitchen", format: "Vector illustration · scene", kind: "image", src: "/assets/visual/illustration/chef-kitchen.jpg", w: 1400, h: 804 },
  { id: "pun-series", cat: "illustration", title: "Food and pun characters", format: "Illustration series · 4 pieces", kind: "image", src: "/assets/visual/illustration/pun-bun-on-the-run.jpg", w: 900, h: 900, slides: [
      "/assets/visual/illustration/pun-bun-on-the-run.jpg",
      "/assets/visual/illustration/pun-cake-it-easy.jpg",
      "/assets/visual/illustration/pun-blow-your-mind.jpg",
      "/assets/visual/illustration/pun-thank-you-for-helping-me-grow.jpg",
    ] },
  { id: "reflection", cat: "illustration", title: "When will my reflection show who I am inside?", format: "Line illustration", kind: "image", src: "/assets/visual/illustration/reflection.jpg", w: 900, h: 1010 },
  { id: "nothing-everything", cat: "illustration", title: "Nothing (everything)", format: "Two-panel comic", kind: "image", src: "/assets/visual/illustration/nothing-everything.jpg", w: 900, h: 900 },
  { id: "food-pattern", cat: "illustration", title: "Food doodle pattern and sleeve", format: "Pattern · packaging mock-up", kind: "image", src: "/assets/visual/illustration/food-pattern-packaging.jpg", w: 1200, h: 900 },
  { id: "avatar", cat: "illustration", title: "Character avatar", format: "Character · 2 expressions", kind: "image", src: "/assets/visual/illustration/avatar-1.jpg", w: 714, h: 714, slides: [
      "/assets/visual/illustration/avatar-1.jpg",
      "/assets/visual/illustration/avatar-2.jpg",
    ] },

  { id: "illustrations-behance", cat: "illustration", title: "Coffee break and other illustrations", format: "Illustration board", kind: "image", src: "/assets/visual/behance/covers/illustrations-behance.jpg", w: 808, h: 632, scroll: true, link: "https://www.behance.net/gallery/121288247/Illustrations", slides: [
      "/assets/visual/behance/illustrations-behance/01.jpg",
    ] },

  // Posters & Typography (from Behance)
  { id: "poster-nike", cat: "print", title: "Running shoes poster", format: "Poster · advertising", kind: "image", src: "/assets/visual/behance/poster-nike/01.jpg", w: 1131, h: 1600, link: "https://www.behance.net/gallery/102934069/Poster-on-Nike" },
  { id: "poster-donuts", cat: "print", title: "Donuts poster", format: "Poster · advertising", kind: "image", src: "/assets/visual/behance/poster-donuts/01.jpg", w: 1131, h: 1600, link: "https://www.behance.net/gallery/102988721/Poster-on-Donuts" },
  { id: "poster-bamboo", cat: "print", title: "Bamboo charcoal poster", format: "Poster · product", kind: "image", src: "/assets/visual/behance/poster-bamboo/01.jpg", w: 1131, h: 1600, link: "https://www.behance.net/gallery/102909849/Poster-on-Bamboo-Charcoal" },
  { id: "typography", cat: "print", title: "“I am” — typography", format: "Typographic poster", kind: "image", src: "/assets/visual/behance/typography/01.jpg", w: 1400, h: 1486, link: "https://www.behance.net/gallery/102990213/Typography" },
  { id: "social-post-behance", cat: "print", title: "Music campaign posts", format: "Social media series", kind: "image", src: "/assets/visual/behance/social-post-behance/01.jpg", w: 1400, h: 863, link: "https://www.behance.net/gallery/102989983/Social-Media-Post" },

  // Presentations
  { id: "continusys", cat: "presentation", title: "Continusys presentation", client: "Continusys", format: "Presentation video · 16:9", kind: "image", src: "/assets/visual/presentation/continusys.jpg", embed: "https://drive.google.com/file/d/16NwASZ8tkHvKQOFh-Vq59xw4cDr3HTYh/preview", w: 1280, h: 720 },

  // Social Media
  { id: "popxo-bridal-hair", cat: "social", title: "5 bridal hair trends of 2022", client: "POPxo Wedding", format: "Carousel · 5 slides · 1:1", kind: "image", src: "/assets/visual/social/popxo-bridal-hair-1.jpg", w: 900, h: 900, slides: [
      "/assets/visual/social/popxo-bridal-hair-1.jpg",
      "/assets/visual/social/popxo-bridal-hair-2.jpg",
      "/assets/visual/social/popxo-bridal-hair-3.jpg",
      "/assets/visual/social/popxo-bridal-hair-4.jpg",
      "/assets/visual/social/popxo-bridal-hair-5.jpg",
    ] },
  { id: "popxo-zodiac-manicure", cat: "social", title: "Manicure for your zodiac", client: "POPxo Makeup", format: "Carousel slide · 1:1", kind: "image", src: "/assets/visual/social/popxo-makeup-zodiac-manicure.jpg", w: 900, h: 900 },
  { id: "moms-co-pregnancy-weight", cat: "social", title: "6 ways to avoid gaining too much pregnancy weight", client: "The Moms Co.", format: "Feed post · 1:1", kind: "image", src: "/assets/visual/social/moms-co-pregnancy-weight.jpg", w: 900, h: 898 },
  { id: "popxo-setting-powder", cat: "social", title: "Where to apply setting powder", client: "POPxo Makeup", format: "Feed post · 1:1", kind: "image", src: "/assets/visual/social/popxo-makeup-setting-powder.jpg", w: 900, h: 900 },
  { id: "ai-mothers-day", cat: "social", title: "Happy Mother’s Day", format: "Festive post · made with AI", kind: "image", src: "/assets/visual/social/ai-mothers-day.jpg", w: 900, h: 929, ai: true },
  { id: "story-haircuts", cat: "social", title: "6 haircuts that take years off", format: "Story · 9:16", kind: "image", src: "/assets/visual/social/story-haircuts.jpg", w: 900, h: 1600 },
  { id: "moms-co-face-cream", cat: "social", title: "Days ending with ‘Y’", client: "The Moms Co.", format: "Feed post · 1:1", kind: "image", src: "/assets/visual/social/moms-co-face-cream.jpg", w: 900, h: 892 },
  { id: "popxo-which-is-worse", cat: "social", title: "Which is worse?", client: "POPxo Makeup", format: "Engagement post · 1:1", kind: "image", src: "/assets/visual/social/popxo-makeup-which-is-worse.jpg", w: 900, h: 900 },
  { id: "ai-maha-shivratri", cat: "social", title: "Find peace in the lap of Shiva", format: "Festive post · made with AI", kind: "image", src: "/assets/visual/social/ai-maha-shivratri.jpg", w: 900, h: 958, ai: true },
  { id: "huft-summer-bed", cat: "social", title: "Colours and joy of summer", client: "Heads Up For Tails", format: "Feed post · 1:1", kind: "image", src: "/assets/visual/social/huft-summer-bed.jpg", w: 900, h: 900 },
  { id: "myglamm-masterclass", cat: "social", title: "Exclusive masterclass with Afreen Khan", client: "MyGlamm", format: "Event post · 1:1", kind: "image", src: "/assets/visual/social/myglamm-masterclass.jpg", w: 900, h: 900 },
  { id: "popxo-eyeshadow-kit", cat: "social", title: "6 things every beauty lover has done", client: "POPxo Makeup", format: "Carousel slide · 1:1", kind: "image", src: "/assets/visual/social/popxo-makeup-eyeshadow-kit.jpg", w: 900, h: 900 },
  { id: "moms-co-skin-resolutions", cat: "social", title: "5 super easy skin resolutions for 2022", client: "The Moms Co.", format: "Feed post · 1:1", kind: "image", src: "/assets/visual/social/moms-co-skin-resolutions.jpg", w: 900, h: 897 },
  { id: "ai-independence-day", cat: "social", title: "Independence Day", format: "Festive post · made with AI", kind: "image", src: "/assets/visual/social/ai-independence-day.jpg", w: 900, h: 906, ai: true },
  { id: "popxo-first-month", cat: "social", title: "9 things every husband must do", client: "POPxo", format: "Carousel cover · 1:1", kind: "image", src: "/assets/visual/social/popxo-husband-first-month.jpg", w: 900, h: 900 },
  { id: "popxo-game-on", cat: "social", title: "Emoji that describes your relationship", client: "POPxo", format: "Engagement post · 1:1", kind: "image", src: "/assets/visual/social/popxo-game-on.jpg", w: 900, h: 900 },
];

/** Categories that currently have work, in menu order */
export const activeVisualCategories = () =>
  VISUAL_CATEGORIES.filter((c) => VISUAL_WORK.some((w) => w.cat === c.id));

/** Brands that appear in the work, for the client strip */
export const brandOf = (w: VisualWork) => w.client?.replace(/ (Beauty|Wedding|Makeup)$/, "");
export const visualClients = () => [...new Set(VISUAL_WORK.map(brandOf).filter(Boolean))] as string[];
