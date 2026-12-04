import { siteConfig } from "@/site.config";

const ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.2 6.2 0 1 0 5.3 6.2V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.4z" />
    </svg>
  ),
} as const;

const ORDER = [
  { key: "instagram", label: "Instagram" },
  { key: "youtube", label: "YouTube" },
  { key: "tiktok", label: "TikTok" },
] as const;

/** Round icon links to CCOLA's social profiles. Unset profiles are skipped. */
export function SocialIcons({ className }: { className?: string }) {
  const items = ORDER.filter(({ key }) => siteConfig.social[key]);
  if (items.length === 0) return null;
  return (
    <ul className={`social-icons${className ? ` ${className}` : ""}`} aria-label="CCOLA on social media">
      {items.map(({ key, label }) => (
        <li key={key}>
          <a href={siteConfig.social[key]} target="_blank" rel="noopener noreferrer" aria-label={`CCOLA on ${label}`} title={label}>
            {ICONS[key]}
          </a>
        </li>
      ))}
    </ul>
  );
}
