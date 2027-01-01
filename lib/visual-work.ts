/**
 * Ritika's visual, motion and brand work — from her Google Drive portfolio folders.
 *
 * To add work later: drop the optimised files in /public/assets/visual/<category>/
 * and add an entry to VISUAL_WORK. A category only shows on the page once it has work,
 * so folders still to come (AI videos, illustrations, branding, presentations) stay hidden until then.
 */

export type VisualCategoryId = "motion" | "ai-video" | "social" | "branding" | "illustration" | "presentation";

export const VISUAL_CATEGORIES: { id: VisualCategoryId; name: string; blurb: string }[] = [
  { id: "branding", name: "Branding & Packaging", blurb: "Logos, brand guidelines and packaging — the identity and everything it has to work on." },
  { id: "motion", name: "GIF & Video", blurb: "Reels, stories and animated posts made to stop the scroll." },
  { id: "ai-video", name: "AI Videos", blurb: "Short films made with generative AI tools." },
  { id: "illustration", name: "Illustrations", blurb: "Characters, stickers, comics and patterns." },
  { id: "social", name: "Social Media", blurb: "Feed posts and carousels for consumer brands." },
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

  // GIF & Video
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
