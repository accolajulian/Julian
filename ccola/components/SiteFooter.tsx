import Link from "next/link";
import { siteConfig } from "@/site.config";

const SOCIALS = [
  { key: "instagram", label: "Instagram" },
  { key: "tiktok", label: "TikTok" },
  { key: "youtube", label: "YouTube" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Link href="/">{siteConfig.name}</Link>
          <p>{siteConfig.tagline}</p>
        </div>

        <ul className="site-footer__social" aria-label="Social media">
          {SOCIALS.map(({ key, label }) => {
            const url = siteConfig.social[key];
            return (
              <li key={key}>
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                ) : (
                  <span className="is-pending" title={`${label} link coming soon`}>
                    {label}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <p className="site-footer__legal">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
