/**
 * The shop catalogue. Edit this file to add, remove or re-price items.
 *
 * - Prices are in Indian rupees (whole rupees, no commas): 72000 = ₹72,000.
 * - `sample: true` marks a placeholder item (shows a "Sample" badge). Replace its
 *   title, image and price with the real product, then delete the `sample` line.
 * - Images can be a full URL or a file in /public (e.g. "/assets/img/shop/x.jpg").
 * - Originals are one-of-a-kind (maxQty 1). Set `sold: true` when one sells.
 */

export type Category = "original" | "print" | "sticker";

export type Variant = { id: string; label: string; price: number };

export type Product = {
  id: string;
  slug: string;
  category: Category;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  fallback?: string;
  variants: Variant[];
  /** Originals only */
  medium?: string;
  size?: string;
  year?: string | null;
  artworkPage?: string;
  tags?: string[];
  sold?: boolean;
  maxQty?: number;
  sample?: boolean;
};

export const CATEGORY_LABELS: Record<Category, string> = {
  original: "Original art",
  print: "Art prints",
  sticker: "Stickers",
};

const originals: Product[] = [
  {
    "id": "original-terracotta-dawn",
    "slug": "terracotta-dawn",
    "category": "original",
    "title": "Terracotta Dawn",
    "subtitle": "Original · Acrylic on canvas",
    "description": "A sunrise dissolved into pure pigment. Layers of terracotta and ochre are built up and scraped back, leaving a warm glow that shifts with the light in the room.",
    "medium": "Acrylic on canvas",
    "size": "90 × 120 cm",
    "year": "2025",
    "image": "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/ink7232/900/1180",
    "artworkPage": "/artwork-terracotta-dawn",
    "tags": [
      "abstract",
      "acrylic",
      "canvas"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 85000
      }
    ],
    "sold": false,
    "maxQty": 1
  },
  {
    "id": "original-olive-valley",
    "slug": "olive-valley",
    "category": "original",
    "title": "Olive Valley",
    "subtitle": "Original · Mixed media",
    "description": "An imagined valley rendered in olive, moss, and charcoal. Collage fragments and palette-knife texture give the surface a quiet, geological depth.",
    "medium": "Mixed media",
    "size": "80 × 80 cm",
    "year": "2024",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/landscape60740/900/1180",
    "artworkPage": "/artwork-olive-valley",
    "tags": [
      "landscape",
      "mixed"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 0
      }
    ],
    "sold": true,
    "maxQty": 1
  },
  {
    "id": "original-warm-horizon",
    "slug": "warm-horizon",
    "category": "original",
    "title": "Warm Horizon",
    "subtitle": "Original · Acrylic on canvas",
    "description": "A meditation on the line where land meets sky. Soft horizontal bands of beige and burnt sienna invite the eye to rest and breathe.",
    "medium": "Acrylic on canvas",
    "size": "100 × 70 cm",
    "year": "2024",
    "image": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/art42555/900/1180",
    "artworkPage": "/artwork-warm-horizon",
    "tags": [
      "abstract",
      "canvas"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 64000
      }
    ],
    "sold": false,
    "maxQty": 1
  },
  {
    "id": "original-midnight-field",
    "slug": "midnight-field",
    "category": "original",
    "title": "Midnight Field",
    "subtitle": "Original · Ink on paper",
    "description": "Loose, gestural ink marks bloom across the page like a field seen under moonlight — spontaneous, restrained, and full of movement.",
    "medium": "Ink on paper",
    "size": "60 × 42 cm",
    "year": "2024",
    "image": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/ink90057/900/1180",
    "artworkPage": "/artwork-midnight-field",
    "tags": [
      "ink",
      "abstract"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 38000
      }
    ],
    "sold": false,
    "maxQty": 1
  },
  {
    "id": "original-spiral-bloom",
    "slug": "spiral-bloom",
    "category": "original",
    "title": "Spiral Bloom",
    "subtitle": "Original · Mixed media",
    "description": "A large statement piece spiralling outward in warm and cool tones. Mixed media builds a tactile surface that rewards close, repeated looking.",
    "medium": "Mixed media",
    "size": "110 × 110 cm",
    "year": "2025",
    "image": "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/ink16256/900/1180",
    "artworkPage": "/artwork-spiral-bloom",
    "tags": [
      "abstract",
      "mixed"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 120000
      }
    ],
    "sold": false,
    "maxQty": 1
  },
  {
    "id": "original-beige-coast",
    "slug": "beige-coast",
    "category": "original",
    "title": "Beige Coast",
    "subtitle": "Original · Acrylic on canvas",
    "description": "A pared-back coastal study in beige and bone. Minimal, calm, and luminous — the kind of painting that quietly changes a space.",
    "medium": "Acrylic on canvas",
    "size": "90 × 60 cm",
    "year": "2023",
    "image": "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/landscape49770/900/1180",
    "artworkPage": "/artwork-beige-coast",
    "tags": [
      "landscape",
      "canvas",
      "acrylic"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 0
      }
    ],
    "sold": true,
    "maxQty": 1
  },
  {
    "id": "original-quiet-tide",
    "slug": "quiet-tide",
    "category": "original",
    "title": "Quiet Tide",
    "subtitle": "Original · Ink & wash",
    "description": "Washes of diluted ink pool and recede like a tide. The piece holds stillness and flow in the same breath.",
    "medium": "Ink & wash",
    "size": "70 × 50 cm",
    "year": "2024",
    "image": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/ink17997/900/1180",
    "artworkPage": "/artwork-quiet-tide",
    "tags": [
      "abstract",
      "ink"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 46000
      }
    ],
    "sold": false,
    "maxQty": 1
  },
  {
    "id": "original-fragments",
    "slug": "fragments",
    "category": "original",
    "title": "Fragments",
    "subtitle": "Original · Mixed media on canvas",
    "description": "Shards of colour and texture assembled into a fractured whole. A bold, contemporary centrepiece exploring memory and reassembly.",
    "medium": "Mixed media on canvas",
    "size": "120 × 90 cm",
    "year": "2025",
    "image": "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/ink4800/900/1180",
    "artworkPage": "/artwork-fragments",
    "tags": [
      "abstract",
      "mixed",
      "canvas"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 140000
      }
    ],
    "sold": false,
    "maxQty": 1
  },
  {
    "id": "original-ember",
    "slug": "ember",
    "category": "original",
    "title": "Ember",
    "subtitle": "Original · Acrylic on canvas",
    "description": "Deep charcoal grounds a single glowing core of terracotta — the last warmth of a fire. Intimate yet commanding.",
    "medium": "Acrylic on canvas",
    "size": "80 × 100 cm",
    "year": "2024",
    "image": "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/art82844/900/1180",
    "artworkPage": "/artwork-ember",
    "tags": [
      "abstract",
      "acrylic",
      "canvas"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 72000
      }
    ],
    "sold": false,
    "maxQty": 1
  },
  {
    "id": "original-sienna-hills",
    "slug": "sienna-hills",
    "category": "original",
    "title": "Sienna Hills",
    "subtitle": "Original · Mixed media",
    "description": "Rolling forms in sienna and clay, layered with subtle collage. A warm, grounding work that nods to remembered landscapes.",
    "medium": "Mixed media",
    "size": "75 × 75 cm",
    "year": "2023",
    "image": "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/landscape65970/900/1180",
    "artworkPage": "/artwork-sienna-hills",
    "tags": [
      "landscape",
      "mixed"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 58000
      }
    ],
    "sold": false,
    "maxQty": 1
  },
  {
    "id": "original-soft-static",
    "slug": "soft-static",
    "category": "original",
    "title": "Soft Static",
    "subtitle": "Original · Acrylic on canvas",
    "description": "A hazy field of soft neutrals broken by faint signal-like marks. Calm on the surface, quietly alive underneath.",
    "medium": "Acrylic on canvas",
    "size": "100 × 80 cm",
    "year": "2023",
    "image": "https://images.unsplash.com/photo-1502691876148-a84978e59af8?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/art50840/900/1180",
    "artworkPage": "/artwork-soft-static",
    "tags": [
      "abstract",
      "canvas"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 0
      }
    ],
    "sold": true,
    "maxQty": 1
  },
  {
    "id": "original-undergrowth",
    "slug": "undergrowth",
    "category": "original",
    "title": "Undergrowth",
    "subtitle": "Original · Ink on paper",
    "description": "Tangled, energetic ink lines evoke the dense life beneath a forest floor. Raw, immediate, and full of character.",
    "medium": "Ink on paper",
    "size": "65 × 48 cm",
    "year": "2024",
    "image": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&h=1500&q=80",
    "fallback": "https://picsum.photos/seed/ink85184/900/1180",
    "artworkPage": "/artwork-undergrowth",
    "tags": [
      "ink",
      "abstract"
    ],
    "variants": [
      {
        "id": "original",
        "label": "Original",
        "price": 34000
      }
    ],
    "sold": false,
    "maxQty": 1
  }
];

const printSizes = (a4: number, a3: number, a2: number): Variant[] => [
  { id: "a4", label: "A4 · 21 × 29.7 cm", price: a4 },
  { id: "a3", label: "A3 · 29.7 × 42 cm", price: a3 },
  { id: "a2", label: "A2 · 42 × 59.4 cm", price: a2 },
];

/** Prints reuse the originals' images. */
const prints: Product[] = ["terracotta-dawn", "olive-valley", "ember", "quiet-tide"].map((slug) => {
  const o = originals.find((p) => p.slug === slug)!;
  return {
    id: `print-${slug}`,
    slug: `${slug}-print`,
    category: "print",
    title: `${o.title} — Fine art print`,
    subtitle: "Giclée print on 300gsm cotton rag paper",
    description: `An archival print of “${o.title}”. ${o.description} Printed with pigment inks on museum-grade cotton paper, signed on the back. Ships unframed, rolled in a tube.`,
    image: o.image,
    fallback: o.fallback,
    variants: printSizes(2400, 3800, 5900),
    sample: true,
  };
});

const sticker = (slug: string, title: string, description: string, price = 150): Product => ({
  id: `sticker-${slug}`,
  slug: `sticker-${slug}`,
  category: "sticker",
  title,
  subtitle: "Vinyl sticker · 7.5 cm · waterproof",
  description: `${description} Matte, waterproof vinyl that survives laptops, bottles and sketchbooks.`,
  image: `/assets/img/shop/sticker-${slug}.svg`,
  variants: [
    { id: "single", label: "Single", price },
    { id: "pack3", label: "Pack of 3", price: price * 3 - 50 },
  ],
  sample: true,
});

const stickers: Product[] = [
  sticker("stay-curious", "Stay Curious", "A round badge for people who keep asking why."),
  sticker("made-by-hand", "Made by Hand", "For the sketchbook, the studio door, or the laptop that earns its keep."),
  sticker("design-is-thinking", "Design is Thinking", "A speech-bubble reminder that design starts in the head."),
  sticker("terracotta-sun", "Terracotta Sun", "A warm sun over olive hills, in the studio's palette."),
  sticker("sketch-club", "Sketch Club", "Membership badge for anyone who never leaves home without a pencil."),
  sticker("colour-outside", "Colour Outside", "An artist's palette with a gentle nudge to break the lines."),
];

stickers.push({
  id: "sticker-pack-all",
  slug: "sticker-pack-all",
  category: "sticker",
  title: "The Studio Sticker Pack",
  subtitle: "All 6 designs · vinyl · waterproof",
  description: "Every sticker in the collection in one envelope — the best value if you can't pick a favourite.",
  image: "/assets/img/shop/sticker-stay-curious.svg",
  variants: [{ id: "pack6", label: "Pack of 6", price: 599 }],
  sample: true,
});

export const PRODUCTS: Product[] = [...originals, ...prints, ...stickers];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");

export const fromPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price));
