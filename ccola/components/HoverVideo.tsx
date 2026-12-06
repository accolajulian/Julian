"use client";

import { useEffect, useRef } from "react";

/**
 * A short looping clip.
 * - Computers (mouse): still until the mouse is over it, then plays; pauses when it leaves.
 * - Phones and tablets (touch): loops on its own while it is on screen, pauses off screen.
 * - still: never plays; shows the first frame as an image.
 * - autoplay: loops on its own while on screen, on every device.
 *
 * `scope` widens the hover area: "parent" uses the nearest element marked
 * data-play-scope (e.g. a whole service box), otherwise just the clip.
 */
export function HoverVideo({
  src,
  poster,
  label,
  className,
  scope = "self",
  still = false,
  autoplay = false,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  scope?: "self" | "parent";
  still?: boolean;
  autoplay?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const play = () => {
      video.play().catch(() => {});
    };
    const pause = () => video.pause();

    // Touch screens (or autoplay): play while visible.
    if (autoplay || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const io = new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? play() : pause()),
        { threshold: 0.25 },
      );
      io.observe(video);
      return () => io.disconnect();
    }

    // Mouse: play while hovered.
    const area: HTMLElement =
      (scope === "parent" && video.closest<HTMLElement>("[data-play-scope]")) || video;
    area.addEventListener("pointerenter", play);
    area.addEventListener("pointerleave", pause);
    return () => {
      area.removeEventListener("pointerenter", play);
      area.removeEventListener("pointerleave", pause);
    };
  }, [scope, still, autoplay]);

  if (still) {
    return (
      <span className={`hover-video${className ? ` ${className}` : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt={label} />
      </span>
    );
  }

  return (
    <span className={`hover-video${className ? ` ${className}` : ""}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-label={label}
      />
    </span>
  );
}
