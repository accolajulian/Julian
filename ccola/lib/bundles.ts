/**
 * CCOLA bundles, shown on the service pages and chosen in the inquiry forms.
 * Edit names, prices and what's included here; the site and forms update together.
 * Music videos start at $300: there is no bundle below that.
 */

export type Bundle = {
  id: string;
  name: string;
  /** Shown on the card and in the form, e.g. "$300" or "from $1,500". */
  price: string;
  /** e.g. "per video", "one time", "per month". */
  cadence: string;
  summary: string;
  includes: string[];
  /** Gets the red outline and a "Most popular" tag. */
  featured?: boolean;
};

export const MUSIC_VIDEO_BUNDLES: Bundle[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$300",
    cadence: "per video",
    summary: "A clean, simple performance video.",
    includes: [
      "Up to 3 hours of filming",
      "1 location",
      "Performance-focused edit",
      "Color grade",
      "1 round of revisions",
      "Delivered widescreen + 1 vertical cut",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    price: "$750",
    cadence: "per video",
    summary: "A concept, a story, and the look to match.",
    includes: [
      "Concept and storyboard",
      "Up to 6 hours, up to 2 locations",
      "Story + performance edit",
      "Color grade",
      "2 rounds of revisions",
      "3 vertical teasers for TikTok and Reels",
    ],
    featured: true,
  },
  {
    id: "premiere",
    name: "Premiere",
    price: "from $1,500",
    cadence: "per video",
    summary: "A full production for a release that matters.",
    includes: [
      "Full treatment and shot list",
      "Full shoot day, multiple locations",
      "Lighting and art direction as needed",
      "Cinematic edit, color and effects",
      "2 rounds of revisions",
      "5 vertical teasers + a behind-the-scenes clip",
    ],
  },
];

/**
 * Each ad = one intro (the hook) + one main video. Every intro is paired with every
 * main video, so 3 intros × 3 main videos = 9 ads to test. Prices are CCOLA's fee
 * only: ad spend is paid separately, straight to Meta.
 */
export const MARKETING_BUNDLES: Bundle[] = [
  {
    id: "launch",
    name: "Launch",
    price: "$500",
    cadence: "one time",
    summary: "2 ads to get you started.",
    includes: [
      "1 main video + 2 intros = 2 ads",
      "Vertical cuts for Reels and Stories",
      "Hooks and ad copy written for you",
      "Facebook & Instagram campaign setup",
      "1 round of revisions",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: "$900",
    cadence: "per month",
    summary: "4 ads every month, managed for you.",
    includes: [
      "2 main videos + 2 intros = 4 ads",
      "Campaign management and optimization",
      "Audience targeting and testing",
      "Monthly results report",
      "2 rounds of revisions",
    ],
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: "$1,800",
    cadence: "per month",
    summary: "Up to 9 ads every month to find what wins.",
    includes: [
      "3 main videos + 3 intros = 9 ads",
      "or 2 main videos + 4 intros = 8 ads",
      "Full campaign management + retargeting",
      "Testing to find your best hook",
      "Reporting call every two weeks",
    ],
  },
];

/** Shown under the marketing bundles and in the form. */
export const AD_SPEND_NOTE =
  "Prices are for CCOLA’s work only. Ad spend is separate and paid directly to Meta.";

export const NOT_SURE_BUNDLE = "Not sure yet, help me choose";

/** The label used in the form dropdown and in the inquiry email. */
export function bundleLabel(b: Bundle): string {
  return `${b.name} · ${b.price}${b.cadence === "per month" ? " / month" : ""}`;
}

export function bundleOptions(bundles: Bundle[]): string[] {
  return [...bundles.map(bundleLabel), NOT_SURE_BUNDLE];
}
