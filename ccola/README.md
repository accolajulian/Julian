# CCOLA Creative & Marketing — Website

A standalone Next.js site for CCOLA. It is separate from the LeadEmm app in the rest of this repository and deploys as its own project.

## Run it locally

```bash
cd ccola
npm install
npm run dev          # http://localhost:3000
```

Production build: `npm run build && npm start`.

## Pages

| URL | Page |
| --- | --- |
| `/` | Homepage: logo, the two service buttons, and a short About section |
| `/music-videos` | Music Video Production: services, portfolio, "Start a Project" |
| `/music-videos/start` | Music video inquiry form |
| `/marketing` | Marketing & Advertising: services, value, process, portfolio, "Grow Your Business" |
| `/marketing/start` | Business inquiry form |
| `/contact` | Lets visitors pick which inquiry form to fill in |

The header (logo + navigation) and footer appear on every page.

## Where to edit things

| What | File |
| --- | --- |
| Social links (Instagram, TikTok, YouTube), site name, tagline, description | `site.config.ts` |
| Starting prices shown on the service pages (empty = hidden) | `site.config.ts` → `startingPrices` |
| Budget ranges in the inquiry forms | `lib/inquiry.ts` |
| Portfolio items | `content/portfolio.ts` (thumbnails go in `public/portfolio/`) |
| Page wording | `app/**/page.tsx` |
| Form fields and validation | `lib/inquiry.ts` |
| Colors, fonts, spacing | `app/globals.css` (the variables at the top) |
| Logo | `public/ccola-logo-transparent.webp` (header) and `public/ccola-logo.png` (social previews) |

### Social links

Paste your full profile URLs into `site.config.ts` → `social`. They appear as round icons on the homepage and in the footer. While a link is empty, its icon is left out, so the site never contains a dead link.

### Adding portfolio work

1. Export a thumbnail image (16:9, at least 1600×900, JPG or WebP) and put it in `public/portfolio/`.
2. Upload the video to YouTube or Vimeo.
3. Add an entry to `musicVideoPortfolio` or `marketingPortfolio` in `content/portfolio.ts`:

```ts
{
  title: "Song Title",
  subtitle: "Artist Name",
  year: "2026",
  thumbnail: "/portfolio/song-title.jpg",
  thumbnailAlt: "Short description of what's in the image",
  videoUrl: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
},
```

Thumbnails are resized and compressed automatically. A video loads only when someone clicks its thumbnail, in a full-screen player. Nothing autoplays. While a list is empty, the page shows a short "coming soon" note instead.

## Receiving inquiry submissions

Both forms post to `app/api/inquiry/route.ts`, which checks every field again on the server and then delivers the inquiry. **Until you configure a delivery method, the forms tell visitors their message was *not* sent.** They never pretend to succeed.

Set the environment variables in `.env.local` (locally) or in your hosting provider's settings. See `.env.example`.

**Option A: email (recommended).** Uses [Resend](https://resend.com):

> **Status:** set up on the live site (Vercel → ccola → Settings → Environment Variables). After changing any of these values, redeploy for them to take effect.

```
RESEND_API_KEY=re_...
INQUIRY_TO_EMAIL=you@yourdomain.com
INQUIRY_FROM_EMAIL=CCOLA Website <inquiries@yourdomain.com>
```

The sender address must be on a domain you've verified in Resend. Replying to the email replies to the person who filled in the form.

**Option B: webhook.** Sends the inquiry as JSON to Make.com, Zapier, a Google Sheet automation, etc.:

```
INQUIRY_WEBHOOK_URL=https://hook.make.com/...
```

You can set both. Each payload includes `type` (`music-video` or `business`), the form name, a timestamp, and every field.

The site's public address (`https://ccolastudio.com`) is set in `site.config.ts` and used for search engines and social previews.

## Deploying on Vercel

Create a new Vercel project from this repository and set **Root Directory** to `ccola`. Add the environment variables above, then deploy.
