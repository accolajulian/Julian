"use client";

import { useEffect, useRef } from "react";

/**
 * A short looping clip that stays on its first frame until someone interacts:
 * it plays while the mouse is over it (computers) or while a thumb is on it,
 * including while scrolling (phones), and pauses again afterwards.
 *
 * `scope` widens the area that starts it: "parent" uses the nearest element
 * marked data-play-scope (e.g. a whole service box), otherwise just the clip.
 */
export function HoverVideo({
  src,
  poster,
  label,
  className,
  scope = "self",
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  scope?: "self" | "parent";
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const area: HTMLElement =
      (scope === "parent" && video.closest<HTMLElement>("[data-play-scope]")) || video;

    const play = () => {
      video.play().catch(() => {});
    };
    const pause = () => video.pause();

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") play();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pause();
    };

    area.addEventListener("pointerenter", onEnter);
    area.addEventListener("pointerleave", onLeave);
    area.addEventListener("touchstart", play, { passive: true });
    area.addEventListener("touchend", pause, { passive: true });
    area.addEventListener("touchcancel", pause, { passive: true });
    return () => {
      area.removeEventListener("pointerenter", onEnter);
      area.removeEventListener("pointerleave", onLeave);
      area.removeEventListener("touchstart", play);
      area.removeEventListener("touchend", pause);
      area.removeEventListener("touchcancel", pause);
    };
  }, [scope]);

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
