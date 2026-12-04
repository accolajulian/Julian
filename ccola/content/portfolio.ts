/**
 * Portfolio entries.
 *
 * Only add real, finished CCOLA work here. While a list is empty, the
 * portfolio section on that page shows a quiet "coming soon" note instead
 * of any images or videos.
 *
 * To add a project:
 *  1. Put a thumbnail image in /public/portfolio/ (JPG or WebP, 16:9,
 *     at least 1600×900 recommended).
 *  2. Add an entry to the matching list below.
 *  3. videoUrl can be a YouTube or Vimeo link. The video only loads
 *     when a visitor clicks the thumbnail — nothing autoplays.
 *
 * Example:
 *  {
 *    title: "Song Title",
 *    subtitle: "Artist Name",
 *    year: "2026",
 *    thumbnail: "/portfolio/song-title.jpg",
 *    thumbnailAlt: "Artist performing under red stage light in the Song Title music video",
 *    videoUrl: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
 *  },
 */
export type PortfolioItem = {
  title: string;
  subtitle?: string;
  year?: string;
  thumbnail: string;
  thumbnailAlt: string;
  videoUrl: string;
};

export const musicVideoPortfolio: PortfolioItem[] = [];

export const marketingPortfolio: PortfolioItem[] = [];
