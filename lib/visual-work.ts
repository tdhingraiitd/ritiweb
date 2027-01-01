/**
 * Ritika's visual, motion and brand work — from her Google Drive portfolio folders.
 *
 * To add work later: drop the optimised files in /public/assets/visual/<category>/
 * and add an entry to VISUAL_WORK. A category only shows on the page once it has work,
 * so folders still to come (AI videos, illustrations, branding, presentations) stay hidden until then.
 */

export type VisualCategoryId = "motion" | "ai-video" | "social" | "branding" | "illustration" | "presentation";

export const VISUAL_CATEGORIES: { id: VisualCategoryId; name: string; blurb: string }[] = [
  { id: "motion", name: "GIF & Video", blurb: "Reels, stories and animated posts made to stop the scroll." },
  { id: "ai-video", name: "AI Videos", blurb: "Video made with generative AI tools, directed and edited by hand." },
  { id: "social", name: "Social Media", blurb: "Feed posts and carousels for consumer brands." },
  { id: "branding", name: "Logo & Branding", blurb: "Identities, logos and the systems around them." },
  { id: "illustration", name: "Illustrations", blurb: "Drawn work for campaigns, products and editorial." },
  { id: "presentation", name: "Presentations", blurb: "Pitch and keynote decks with a clear story." },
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
};

export const VISUAL_WORK: VisualWork[] = [
  // GIF & Video
  { id: "popxo-beauty-symbols", cat: "motion", title: "What do the symbols on beauty products mean?", client: "POPxo Beauty", format: "Instagram Reel · 9:16", kind: "video", src: "/assets/visual/motion/popxo-beauty.mp4", poster: "/assets/visual/motion/popxo-beauty.jpg", w: 720, h: 1280, sound: true },
  { id: "huft-summer", cat: "motion", title: "Colours and joy of summer", client: "Heads Up For Tails", format: "Animated story · 9:16", kind: "video", src: "/assets/visual/motion/huft-summer.mp4", poster: "/assets/visual/motion/huft-summer.jpg", w: 720, h: 1280 },
  { id: "kiara-bridal-look", cat: "motion", title: "Elements of a bridal look", client: "POPxo Beauty", format: "Instagram Reel · 9:16", kind: "video", src: "/assets/visual/motion/kiara-look.mp4", poster: "/assets/visual/motion/kiara-look.jpg", w: 720, h: 1280, sound: true },
  { id: "republic-day", cat: "motion", title: "Happy Republic Day", client: "Chachi", format: "Animated post · 1:1", kind: "video", src: "/assets/visual/motion/republic-day.mp4", poster: "/assets/visual/motion/republic-day.jpg", w: 640, h: 640, sound: true },
  { id: "giveaway", cat: "motion", title: "Giveaway alert", format: "Instagram Reel · 9:16", kind: "video", src: "/assets/visual/motion/giveaway.mp4", poster: "/assets/visual/motion/giveaway.jpg", w: 720, h: 1280, sound: true },
  { id: "hindi-diwas", cat: "motion", title: "Hindi Diwas", client: "Chachi", format: "Animated post · 1:1", kind: "video", src: "/assets/visual/motion/hindi-diwas.mp4", poster: "/assets/visual/motion/hindi-diwas.jpg", w: 640, h: 640, sound: true },
  { id: "skill-india-tv", cat: "motion", title: "Logo reveal", client: "Skill India TV", format: "Logo animation · 16:9", kind: "video", src: "/assets/visual/motion/skill-india.mp4", poster: "/assets/visual/motion/skill-india.jpg", w: 1280, h: 720, sound: true },

  // Social Media (stills that came in the GIF & Video folder)
  { id: "moms-co-face-cream", cat: "social", title: "Days ending with ‘Y’", client: "The Moms Co.", format: "Feed post · 1:1", kind: "image", src: "/assets/visual/social/moms-co-face-cream.jpg", w: 900, h: 892 },
  { id: "huft-summer-bed", cat: "social", title: "Colours and joy of summer", client: "Heads Up For Tails", format: "Feed post · 1:1", kind: "image", src: "/assets/visual/social/huft-summer-bed.jpg", w: 900, h: 900 },
  { id: "popxo-bridal-hair", cat: "social", title: "Bridal hair trends of 2022", client: "POPxo Wedding", format: "Carousel slide · 1:1", kind: "image", src: "/assets/visual/social/popxo-bridal-hair.jpg", w: 900, h: 900 },
  { id: "popxo-first-month", cat: "social", title: "9 things every husband must do", client: "POPxo", format: "Carousel cover · 1:1", kind: "image", src: "/assets/visual/social/popxo-husband-first-month.jpg", w: 900, h: 900 },
];

/** Categories that currently have work, in menu order */
export const activeVisualCategories = () =>
  VISUAL_CATEGORIES.filter((c) => VISUAL_WORK.some((w) => w.cat === c.id));

/** Brands that appear in the work, for the client strip */
export const visualClients = () => [...new Set(VISUAL_WORK.map((w) => w.client?.replace(/ (Beauty|Wedding)$/, "")).filter(Boolean))] as string[];
