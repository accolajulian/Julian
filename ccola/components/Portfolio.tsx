"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PortfolioItem } from "@/content/portfolio";
import { toEmbedUrl } from "@/lib/video";

/**
 * Portfolio grid. Thumbnails only — a video loads and plays only after a
 * visitor clicks one. With no items, a short note is shown instead.
 */
export function Portfolio({ items, emptyText }: { items: PortfolioItem[]; emptyText: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  if (items.length === 0) {
    return (
      <div className="portfolio-empty">
        <span className="portfolio-empty__dot" aria-hidden="true" />
        <p>{emptyText}</p>
      </div>
    );
  }

  const embed = active ? toEmbedUrl(active.videoUrl) : null;

  return (
    <>
      <ul className="portfolio-grid">
        {items.map((item) => (
          <li key={item.videoUrl}>
            <button type="button" className="portfolio-card" onClick={() => setActive(item)}>
              <span className="portfolio-card__media">
                <Image
                  src={item.thumbnail}
                  alt={item.thumbnailAlt}
                  fill
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 560px"
                />
                <span className="portfolio-card__play" aria-hidden="true">
                  Play
                </span>
              </span>
              <span className="portfolio-card__meta">
                <span className="portfolio-card__title">{item.title}</span>
                <span className="portfolio-card__sub">
                  {[item.subtitle, item.year].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span className="visually-hidden">(play video)</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="video-dialog"
        aria-label={active ? `${active.title} video` : "Video"}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && setActive(null)}
      >
        {active ? (
          <div className="video-dialog__inner">
            <button type="button" className="video-dialog__close" onClick={() => setActive(null)}>
              Close
            </button>
            {embed ? (
              <div className="video-dialog__frame">
                <iframe
                  src={embed}
                  title={`${active.title}${active.subtitle ? ` by ${active.subtitle}` : ""}`}
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                />
              </div>
            ) : (
              <p className="video-dialog__fallback">
                <a href={active.videoUrl} target="_blank" rel="noopener noreferrer">
                  Watch “{active.title}”
                </a>
              </p>
            )}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
