import { siteConfig } from "@/site.config";

const TIKTOK =
  "M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.2 6.2 0 1 0 5.3 6.2V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.4z";

const ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="#fff" stroke="none" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.6" fill="#FF0000" />
      <path d="M10 9.1v5.8l5-2.9z" fill="#fff" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <g transform="translate(-0.7 -0.7)" fill="#25F4EE">
        <path d={TIKTOK} />
      </g>
      <g transform="translate(0.7 0.7)" fill="#FE2C55">
        <path d={TIKTOK} />
      </g>
      <path d={TIKTOK} fill="#fff" />
    </svg>
  ),
} as const;

const ORDER = [
  { key: "youtube", label: "YouTube" },
  { key: "instagram", label: "Instagram" },
  { key: "tiktok", label: "TikTok" },
] as const;

/**
 * Round icon links to CCOLA's social profiles, each in its platform's colours
 * with the gloss of CCOLA's red ball on top. Unset profiles are skipped.
 */
export function SocialIcons({ className }: { className?: string }) {
  const items = ORDER.filter(({ key }) => siteConfig.social[key]);
  if (items.length === 0) return null;
  return (
    <ul className={`social-icons${className ? ` ${className}` : ""}`} aria-label="CCOLA on social media">
      {items.map(({ key, label }) => (
        <li key={key}>
          <a
            href={siteConfig.social[key]}
            className={`social-icons__link social-icons__link--${key}`}
            target="_blank" rel="noopener noreferrer" aria-label={`CCOLA on ${label}`} title={label}>
            {ICONS[key]}
          </a>
        </li>
      ))}
    </ul>
  );
}
