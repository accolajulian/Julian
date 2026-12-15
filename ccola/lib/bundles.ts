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
  /** A line under the price, e.g. "+ $300 one-time setup". */
  priceNote?: string;
  /** Suggested monthly ad spend (billed by Meta to the client's card, never via CCOLA), e.g. "$800 a month". */
  adBudget?: string;
  summary: string;
  includes: string[];
  /** Shows a small "Launch price" tag next to the name. */
  launch?: boolean;
  /** Gets the red outline and a "Most popular" tag. */
  featured?: boolean;
  /**
   * Seconds the glass-tube price stays lit before dimming; 12 seconds after it's off it
   * flickers back on and stays. Leave out to keep it lit from the start.
   */
  lightSeconds?: number;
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
    text: "After the call we build out the idea: the story, the look and a shot list. We send it over so you can weigh in.",
  },
  {
    icon: "/media/steps/book.webp",
    title: "Lock in your date",
    text: "You sign the agreement and pay the 50% deposit 24 hours before the shoot to secure your date.",
  },
  {
    icon: "/media/steps/shoot.webp",
    title: "Shoot day",
    text: "Up to 5 hours filming every shot we planned together. When the shot list is done, the shoot is done.",
  },
  {
    icon: "/media/steps/deliver.webp",
    title: "Edit & delivery",
    text: "We edit and color the video and you get a round of revisions. Pay the balance and receive the final video plus 3 vertical reels.",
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
    text: "After the call we plan the ads: the hooks, the scripts and who we’re aiming them at. We send it over so you can weigh in.",
  },
  {
    icon: "/media/steps/book.webp",
    title: "Lock it in",
    text: "You sign the agreement and pay the setup fee plus your first month before we start. Plans run for at least 3 months, and each month is paid at the start of the month.",
  },
  {
    icon: "/media/steps/shoot.webp",
    title: "Shoot day",
    text: "I or a member of my team will spend up to 6 hours at your business, depending on the job, filming every shot we planned. When the shot list is done, the shoot is done.",
  },
  {
    icon: "/media/steps/launch.webp",
    title: "Launch & learn",
    text: "We edit the ads and launch them on Facebook and Instagram. Once they’ve run, we see which ones performed best. The winner shapes next month’s ads.",
  },
];

/** The 3-month minimum, month by month, then month to month. Shown under the plan cards. */
export const PLAN_MONTHS: ProcessStep[] = [
  { icon: "/media/steps/rocket.webp", title: "Set up & launch", text: "Setup, your first shoot, and your first ads go live." },
  { icon: "/media/steps/magnifier.webp", title: "Learn & refine", text: "A new shoot, built on what your first ads taught us." },
  { icon: "/media/steps/trophy.webp", title: "Scale what works", text: "More of what’s winning, less of what isn’t." },
  { icon: "/media/steps/calendar.webp", title: "Month to month", text: "Cancel anytime, 14 days before your next billing date." },
];

/** The labels over each month in PLAN_MONTHS. */
export const PLAN_MONTH_LABELS = ["Month 1", "Month 2", "Month 3", "After that"];

export const MARKETING_BUNDLES: Bundle[] = [
  {
    id: "starter",
    launch: true,
    lightSeconds: 9,
    name: "Starter",
    processHref: "/bundles/marketing",
    price: "$650",
    cadence: "per month",
    priceNote: "+ $300 one-time setup",
    adBudget: "$800 a month",
    summary: "4 fresh ads every month to get you going.",
    includes: [
      "3 video ads every month",
      "1 static image ad every month",
      "Up to 6 hours on set each month, depending on the job",
      "Vertical cuts for Reels and Stories",
      "Hooks and ad copy written for you",
      "Facebook & Instagram campaign setup",
      "1 round of revisions",
      "3-month minimum, then cancel with 14 days’ notice before your next bill",
    ],
  },
  {
    id: "growth",
    launch: true,
    name: "Growth",
    processHref: "/bundles/marketing",
    price: "$1,200",
    cadence: "per month",
    priceNote: "+ $500 one-time setup",
    adBudget: "$1,600 a month",
    summary: "10 fresh ads every month, fully managed.",
    includes: [
      "8 video ads every month",
      "2 static image ads every month",
      "Up to 6 hours on set each month, depending on the job",
      "Each month builds on last month’s best ad",
      "Full campaign management + retargeting",
      "Testing to find your best-performing ad",
      "Audience targeting and optimization",
      "Reporting call every two weeks",
      "2 rounds of revisions",
      "3-month minimum, then cancel with 14 days’ notice before your next bill",
    ],
  },
];

/** Shown under the music video offer: how booking works (matches the Jotform agreement). */
export const MUSIC_VIDEO_TERMS =
  "To book, we both sign a short agreement. 50% is paid 24 hours before the shoot to lock in your date, and the other 50% before the final video is delivered.";

/** The CCOLA intro / credit terms (matches the Jotform agreement). */
export const MUSIC_VIDEO_INTRO_NOTE =
  "Every video opens with the 4-second CCOLA intro. Removing it is $100. Filming outside the plan is $100 per hour, and any part of an hour counts as a full hour, billed the moment extra filming starts. CCOLA also posts the video, and any other footage from the shoot, on its YouTube and social channels.";

/** The monthly loop on both marketing plans. Shown under the marketing process. */
export const RETAINER_CYCLE: { title: string; text: string }[] = [
  { title: "Review", text: "We look at last month’s results and find the ad that brought in the most customers." },
  { title: "Plan", text: "We plan the new month’s ads around what won: new hooks and angles on what’s working." },
  { title: "Shoot & launch", text: "Up to 6 hours on set, then the new ads go live and the cycle starts again." },
];

export const RETAINER_TERMS =
  "Launch pricing is for our first clients. 3-month minimum, since ads need a few weeks of data to find their winners. Billing starts the day you sign, then monthly on that date, and each month is paid in advance. We aim to shoot within 2 weeks of signing. After the 3 months, cancel anytime by letting us know in writing at least 14 days before your next billing date. Setup is $300 on Starter or $500 on Growth, waived if you prepay all 3 months. Ad spend never goes through us: your card is connected to your Meta ads account, and Meta charges it directly each month.";

/** Shown under the marketing bundles. */
export const AD_SPEND_NOTE =
  "Prices are for CCOLA’s work only. Ad spend never goes through us: your card is connected to your Meta ads account, and Meta charges it directly.";
