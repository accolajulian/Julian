/**
 * CCOLA bundles. Not shown on the public pages: they live on the unlisted /bundles
 * page, which is shared on the call.
 * Edit names, prices and what's included here.
 * Music videos are one package at $500 for now.
 */

export type Bundle = {
  id: string;
  name: string;
  /** Shown on the card and in the form, e.g. "$500" or "from $1,500". */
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
    id: "music-video",
    name: "Music Video",
    price: "$500",
    cadence: "per video",
    summary: "A clean, cinematic video built around your song.",
    includes: [
      "Concept planned together on our call",
      "Up to 5 hours of filming for the shots we plan",
      "Performance-focused edit",
      "Color grade",
      "1 round of revisions",
      "Delivered widescreen",
      "3 vertical reels for TikTok and Instagram",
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
    id: "starter",
    name: "Starter",
    price: "$600",
    cadence: "one time",
    summary: "3 ads to get you started.",
    includes: [
      "3 video ads",
      "Vertical cuts for Reels and Stories",
      "Hooks and ad copy written for you",
      "Facebook & Instagram campaign setup",
      "1 round of revisions",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: "$1,800",
    cadence: "per month",
    summary: "8 fresh ads every month, fully managed.",
    includes: [
      "8 video ads every month",
      "Full campaign management + retargeting",
      "Testing to find your best-performing ad",
      "Audience targeting and optimization",
      "Reporting call every two weeks",
      "2 rounds of revisions",
    ],
  },
];

/** Shown under the music video offer: how booking works (matches the Jotform agreement). */
export const MUSIC_VIDEO_TERMS =
  "To book, we both sign a short agreement. 50% is paid 24 hours before the shoot to lock in your date, and the other 50% before the final video is delivered.";

/** The CCOLA intro / credit terms (matches the Jotform agreement). */
export const MUSIC_VIDEO_INTRO_NOTE =
  "Every video opens with the 4-second CCOLA intro. Removing it is $100. Filming outside the plan is $100 per hour, and any part of an hour counts as a full hour, billed the moment extra filming starts. CCOLA also posts the video, and any other footage from the shoot, on its YouTube and social channels.";

/** Shown under the marketing bundles. */
export const AD_SPEND_NOTE =
  "Prices are for CCOLA’s work only. Ad spend is separate and paid directly to Meta.";
