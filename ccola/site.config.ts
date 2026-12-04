/**
 * Site-wide settings. Edit the values here — every page reads from this file.
 *
 * Social links: paste your full profile URLs between the quotes.
 * Any link left empty is shown in the footer as plain text (not clickable)
 * so the site never contains a broken or made-up link.
 */
export const siteConfig = {
  name: "CCOLA Creative & Marketing",
  shortName: "CCOLA",
  tagline: "Creative that makes an impression.",
  description:
    "CCOLA Creative & Marketing is a creative studio offering video-led marketing and advertising for businesses, and music video production for artists.",

  logo: {
    src: "/ccola-logo-transparent.webp",
    width: 767,
    height: 188,
    alt: "CCOLA",
  },

  social: {
    instagram: "", // e.g. "https://www.instagram.com/yourhandle"
    tiktok: "", // e.g. "https://www.tiktok.com/@yourhandle"
    youtube: "", // e.g. "https://www.youtube.com/@yourchannel"
  },
} as const;

export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  try {
    return new URL(raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}
