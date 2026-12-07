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
  /** A step-by-step "how it works" page for this offer; makes the card clickable. */
  processHref?: string;
};

export type ProcessStep = { icon: string; title: string; text: string };

/** How a music video goes, from the first call to delivery. Shown on /bundles/music-video. */
export const MUSIC_VIDEO_PROCESS: ProcessStep[] = [
  {
    icon: "/media/steps/call.webp",
    title: "The call",
    text: "We talk through your song, your vision and any ideas you already have. I’ll ask questions and pitch a few directions.",
  },
  {
    icon: "/media/steps/concept.webp",
    title: "The concept",
    text: "After the call I build out the idea: the story, the look and a shot list. I send it over so you can weigh in.",
  },
  {
    icon: "/media/steps/book.webp",
    title: "Lock in your date",
    text: "You sign the agreement and pay the 50% deposit 24 hours before the shoot to secure your date.",
  },
  {
    icon: "/media/steps/shoot.webp",
    title: "Shoot day",
    text: "Up to 5 hours filming the shots we planned together. Once the plan is done, we wrap.",
  },
  {
    icon: "/media/steps/deliver.webp",
    title: "Edit & delivery",
    text: "I edit and color the video and you get a round of revisions. Pay the balance and receive the final video plus 3 vertical reels.",
  },
];

export const MUSIC_VIDEO_BUNDLES: Bundle[] = [
  {
    id: "music-video",
    name: "Music Video",
    processHref: "/bundles/music-video",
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
/** How marketing goes, from the first call to ads running. Shown on /bundles/marketing. */
export const MARKETING_PROCESS: ProcessStep[] = [
  {
    icon: "/media/steps/call.webp",
    title: "The call",
    text: "We talk through your business, your customers and what you want more of. I’ll ask questions and pitch a few ad ideas.",
  },
  {
    icon: "/media/steps/strategy.webp",
    title: "The game plan",
    text: "After the call I plan the ads: the hooks, the scripts and who we’re aiming them at. I send it over so you can weigh in.",
  },
  {
    icon: "/media/steps/book.webp",
    title: "Lock it in",
    text: "You sign the agreement and pay the 50% deposit before we start. On Growth, each month is split the same way.",
  },
  {
    icon: "/media/steps/shoot.webp",
    title: "Shoot day",
    text: "We film the ads at your business, capturing the shots we planned together. Once the plan is done, we wrap.",
  },
  {
    icon: "/media/steps/launch.webp",
    title: "Launch & grow",
    text: "I edit the ads and set up your Facebook and Instagram campaigns. On Growth, I keep testing and report back on what’s working.",
  },
];

export const MARKETING_BUNDLES: Bundle[] = [
  {
    id: "starter",
    name: "Starter",
    processHref: "/bundles/marketing",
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
    processHref: "/bundles/marketing",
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
