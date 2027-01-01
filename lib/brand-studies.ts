/**
 * Brand identity case studies — step by step, taken from the brand guidelines Ritika designed.
 * Text follows what each guideline document says; pages are in /public/assets/visual/branding/.
 */

const B = "/assets/visual/branding/";

export type BrandStep = {
  title: string;
  body: string[];
  images: { src: string; alt: string }[];
  /** Optional list of values shown under the text, e.g. sizes */
  chips?: string[];
};

export type BrandStudy = {
  slug: string;
  name: string;
  client: string;
  year: string;
  title: string;
  intro: string[];
  facts: { label: string; value: string }[];
  cover: string;
  palette: { group: string; colors: string[] }[];
  type: { name: string; note: string; sample: string };
  steps: BrandStep[];
  /** Every page of the guidelines, in order */
  pages: string[];
};

const pages = (name: string, n: number) => Array.from({ length: n }, (_, i) => `${B}${name}-${String(i + 1).padStart(2, "0")}.jpg`);

export const BRAND_STUDIES: BrandStudy[] = [
  {
    slug: "love-herbz",
    name: "Love Herbz",
    client: "Love Herbz",
    year: "2024",
    title: "A herbal wellness brand with a leaf at its heart",
    intro: [
      "Love Herbz needed an identity that felt natural and trustworthy, with enough calm to suit a wellness brand.",
      "The whole system grows from one idea: the “O” in “Love” becomes a circle holding three leaves. That mark becomes the icon, the badge, the pattern and the favicon.",
    ],
    facts: [
      { label: "Client", value: "Love Herbz" },
      { label: "Year", value: "2024" },
      { label: "Scope", value: "Logo · Identity · Brand guidelines" },
      { label: "Guidelines", value: "11 pages" },
    ],
    cover: `${B}love-herbz-02.jpg`,
    palette: [{ group: "Brand shades", colors: ["#1C2622", "#A48552", "#9F8657", "#CFBD88", "#D2C499", "#EEE2B5"] }],
    type: { name: "Oddval", note: "Chosen because it blends with the brand’s medicinal, wellness character.", sample: "Aa 123" },
    steps: [
      {
        title: "Start with the name",
        body: [
          "The brand name “Love Herbz” is set in a modern, confident typeface, stacked on two lines so it reads as one solid block.",
          "On the deep green background it is finished in a warm gold gradient, which gives the brand a premium, natural feel from the first look.",
        ],
        images: [{ src: `${B}love-herbz-02.jpg`, alt: "Love Herbz logotype in gold on deep green" }],
      },
      {
        title: "Turn one letter into the icon",
        body: [
          "The letter “O” in “Love” is stylised with three green leaves inside it, forming a natural, organic look.",
          "That circle with three leaves works on its own too, so it becomes the brand icon.",
        ],
        images: [{ src: `${B}love-herbz-03.jpg`, alt: "The Love Herbz icon: a circle holding three leaves" }],
      },
      {
        title: "Build the letterforms",
        body: [
          "Each letter of the logotype is drawn as its own shape, with the leaf icon sitting exactly in place of the “O”.",
          "Seeing the outlines makes the construction clear: simple, sturdy forms that stay legible at any size.",
        ],
        images: [{ src: `${B}love-herbz-07.jpg`, alt: "Outline construction of the Love Herbz logotype" }],
      },
      {
        title: "Create the variations",
        body: [
          "Two versions cover every use: the stacked logotype, and a round badge where the icon sits inside a ring of the brand name.",
          "The badge suits square spaces, such as seals and profile pictures.",
        ],
        images: [{ src: `${B}love-herbz-04.jpg`, alt: "Love Herbz logo variations: round badge and stacked logotype" }],
      },
      {
        title: "Protect it with clear space",
        body: [
          "The clear space around the logo is at least half of the favicon, marked as “X” — 20px on all sides.",
          "No other graphic, text or image may come inside this space, so the logo keeps its integrity and legibility.",
        ],
        images: [{ src: `${B}love-herbz-05.jpg`, alt: "Clear space rules for the Love Herbz logo and icon" }],
      },
      {
        title: "Choose the typeface",
        body: ["The brand typeface is Oddval, chosen because it blends with the brand’s medicinal, wellness character."],
        images: [{ src: `${B}love-herbz-06.jpg`, alt: "Oddval typeface specimen" }],
      },
      {
        title: "Set the colour shades",
        body: [
          "Six shades run from a deep forest green through golds to a soft cream.",
          "The dark green and gold carry the logo; the lighter creams give pages room to breathe.",
        ],
        images: [{ src: `${B}love-herbz-08.jpg`, alt: "Love Herbz colour shades with hex and RGB values" }],
      },
      {
        title: "Make a pattern from the icon",
        body: ["The leaf icon repeats as a quiet pattern, tone on tone, for backgrounds and packaging."],
        images: [{ src: `${B}love-herbz-09.jpg`, alt: "Love Herbz icon used as a pattern" }],
      },
      {
        title: "Size the favicon",
        body: ["The icon is checked at every size it will appear on screen, down to the 16px browser tab."],
        chips: ["512px", "192px", "128px", "48px", "16px"],
        images: [{ src: `${B}love-herbz-10.jpg`, alt: "Love Herbz favicon at 512, 192, 128, 48 and 16 pixels" }],
      },
      {
        title: "See it in use",
        body: ["Finally the pieces come together: brand lines like “Nature’s Healing in Every Dose” and “Pure Wellness”, the icon over leaf imagery, and the badge in gold."],
        images: [{ src: `${B}love-herbz-11.jpg`, alt: "Love Herbz brand applications" }],
      },
    ],
    pages: pages("love-herbz", 11),
  },
  {
    slug: "aureole-farm",
    name: "Aureole Farm",
    client: "Aureole Farm",
    year: "2023",
    title: "A farm brand crowned with a halo",
    intro: [
      "Aureole means “halo” — the ring of light. The identity takes that meaning literally and makes it the heart of the logo.",
      "A small halo sits above the wordmark, and the same ring returns in the patterns, colours and everywhere the brand appears.",
    ],
    facts: [
      { label: "Client", value: "Aureole Farm" },
      { label: "Year", value: "2023" },
      { label: "Scope", value: "Logo · Identity · Brand guidelines" },
      { label: "Guidelines", value: "12 pages" },
    ],
    cover: `${B}aureole-01.jpg`,
    palette: [
      { group: "Primary", colors: ["#D94722", "#F3AA03", "#54A339"] },
      { group: "Secondary", colors: ["#E07053", "#F9C245", "#84C56F"] },
    ],
    type: {
      name: "Typo Round Bold",
      note: "A modern geometric sans serif with rounded corners, designed by Mehmet Abacı — informal and open, to make the brand feel trustworthy, friendly and aspirational.",
      sample: "Aa",
    },
    steps: [
      {
        title: "Find the meaning in the name",
        body: [
          "Aureole means “halo” — the ring of light. That single idea gives the logo its symbol.",
          "The wordmark is set in rounded letters with “Farm” beneath it, warm and approachable.",
        ],
        images: [{ src: `${B}aureole-01.jpg`, alt: "Aureole Farm logo on yellow" }],
      },
      {
        title: "Construct the logo",
        body: [
          "The logo is built in three steps: the wordmark “Aureole”, then the halo, then the two together.",
          "The halo element is placed above the typography, between the letters “E” and “O”.",
        ],
        images: [{ src: `${B}aureole-03.jpg`, alt: "Aureole logo construction: wordmark, halo, final logo" }],
      },
      {
        title: "Give it clear space",
        body: [
          "Clear space is the amount of space a logo must have on all sides, wherever it is used, so it keeps its visibility and impact.",
          "The “X” is taken as the letter “o”, with a minimum distance of 15 pixels from each side of the logo.",
        ],
        images: [{ src: `${B}aureole-04.jpg`, alt: "Aureole clear space guide" }],
      },
      {
        title: "Pick the colour palette",
        body: [
          "Three primary colours — a warm red, a sunny yellow and a fresh green — with three lighter secondary tints.",
          "Together they feel like fresh produce: ripe, sunny and natural.",
        ],
        images: [{ src: `${B}aureole-05.jpg`, alt: "Aureole primary and secondary colour palettes" }],
      },
      {
        title: "Choose the typeface",
        body: [
          "Typo Round is a modern geometric font with rounded corners, designed by Mehmet Abacı.",
          "It is a progressive, informal sans serif that makes the brand feel more trustworthy, friendly and aspirational.",
        ],
        images: [{ src: `${B}aureole-07.jpg`, alt: "Typo Round Bold typeface specimen" }],
      },
      {
        title: "Design the patterns",
        body: ["Two patterns extend the identity: flowing waves, and a repeat of the halo ring itself."],
        images: [{ src: `${B}aureole-06.jpg`, alt: "Aureole patterns: waves and repeated halo rings" }],
      },
      {
        title: "Test it on every background",
        body: ["The logo is set out on each brand colour, and in black and white, so it works wherever it is printed or shown."],
        images: [
          { src: `${B}aureole-08.jpg`, alt: "Aureole logo on yellow, green and red backgrounds" },
          { src: `${B}aureole-09.jpg`, alt: "Aureole logo on white and black backgrounds" },
        ],
      },
      {
        title: "Show the right and wrong way",
        body: ["A clear do and don’t: the logo as designed, next to the ways it must not be altered."],
        images: [{ src: `${B}aureole-10.jpg`, alt: "Right and wrong ways to use the Aureole logo" }],
      },
      {
        title: "Bring it to life",
        body: ["Finally the logo goes to work — on social media posts and across laptop, tablet and phone screens."],
        images: [
          { src: `${B}aureole-11.jpg`, alt: "Aureole logo used on social media posts" },
          { src: `${B}aureole-12.jpg`, alt: "Aureole logo on device mockups" },
        ],
      },
    ],
    pages: pages("aureole", 12),
  },
];

export const getBrandStudy = (slug: string) => BRAND_STUDIES.find((b) => b.slug === slug);
