import Link from "next/link";
import { siteConfig } from "@/site.config";
import { SocialIcons } from "./SocialIcons";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Link href="/">{siteConfig.name}</Link>
          <p>{siteConfig.tagline}</p>
        </div>

        <SocialIcons className="social-icons--footer" />

        <p className="site-footer__legal">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
