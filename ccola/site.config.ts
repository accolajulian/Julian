/**
 * Site-wide settings. Edit the values here — every page reads from this file.
 *
 * Social links: paste your full profile URLs between the quotes.
 * Any link left empty is left out of the icon rows, so the site never
 * contains a broken or made-up link.
 */
export const siteConfig = {
  name: "CCOLA Studio",
  shortName: "CCOLA",
  tagline: "Stories that stay with people.",
  description:
    "CCOLA Studio offers video-led marketing and advertising for businesses, and music video production for artists.",

  logo: {
    src: "/ccola-logo-transparent.webp",
    /** The same logo with the glass tubes lit red, shown on hover. */
    litSrc: "/ccola-logo-lit.webp",
    width: 767,
    height: 188,
    alt: "CCOLA",
  },

  /**
   * Starting prices shown on each service page, e.g. "$1,500" or "$800/month".
   * Leave a value empty ("") to hide that line entirely.
   */
  /** Public Cal.com booking page, offered right after an inquiry is sent. Leave "" to hide the button. */
  bookingUrl: "https://cal.com/ccola",

  startingPrices: {
    musicVideo: "$500",
    marketing: "$650 a month",
  },

  social: {
    instagram: "https://www.instagram.com/cco1la/",
    tiktok: "https://www.tiktok.com/@cco1la",
    youtube: "https://www.youtube.com/@cc-o-la",
  },
} as const;

/** The site's public address. NEXT_PUBLIC_SITE_URL overrides it if set. */
export const SITE_URL = "https://ccolastudio.com";

export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL;
  try {
    return new URL(raw);
  } catch {
    return new URL(SITE_URL);
  }
}
