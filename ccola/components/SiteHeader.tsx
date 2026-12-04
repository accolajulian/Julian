"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/site.config";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/music-videos", label: "Music Video Production" },
  { href: "/marketing", label: "Marketing & Advertising" },
  { href: "/contact", label: "Contact" },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo" aria-label={`${siteConfig.name} — home`}>
          <Image
            src={siteConfig.logo.src}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            alt={siteConfig.logo.alt}
            priority
            sizes="(max-width: 900px) 140px, 184px"
          />
        </Link>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
          <span className="site-header__toggle-bar site-header__toggle-bar--top" aria-hidden="true" />
          <span className="site-header__toggle-bar site-header__toggle-bar--bottom" aria-hidden="true" />
        </button>

        <nav id="site-nav" aria-label="Main" className={`site-nav${open ? " is-open" : ""}`}>
          <ul>
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link href={item.href} className="site-nav__link" aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
