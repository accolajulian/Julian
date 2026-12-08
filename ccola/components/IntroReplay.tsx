"use client";

import { useEffect, useRef, useState } from "react";

/** The event the header logo sends to replay the intro. */
export const PLAY_INTRO_EVENT = "ccola:play-intro";

/** Seconds into intro.mp4 when the last of the logo is gone (as in IntroSplash). */
const LOGO_GONE_AT = 3.5;

/**
 * Replays the logo intro on demand: clicking the CCOLA logo in the header plays it
 * over the page, on any page. It fades away the same way as the first-visit intro.
 */
export function IntroReplay() {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const play = () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setPlaying(true);
    };
    window.addEventListener(PLAY_INTRO_EVENT, play);
    return () => window.removeEventListener(PLAY_INTRO_EVENT, play);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const el = ref.current;
    const video = el?.querySelector("video");
    if (!el || !video) return;

    let done = false;
    let hideTimer = 0;
    const finish = () => {
      if (done) return;
      done = true;
      el.setAttribute("data-leaving", "");
      hideTimer = window.setTimeout(() => setPlaying(false), 600);
    };
    video.currentTime = 0;
    video.play().catch(finish);
    video.addEventListener("ended", finish);
    let raf = 0;
    const watch = () => {
      if (done) return;
      if (video.currentTime >= LOGO_GONE_AT) finish();
      else raf = window.requestAnimationFrame(watch);
    };
    raf = window.requestAnimationFrame(watch);
    const timer = window.setTimeout(finish, 5500);
    // Skip on the next tap, key or scroll; wait a moment so the click that started it doesn't.
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    const armTimer = window.setTimeout(
      () => events.forEach((e) => window.addEventListener(e, finish, { passive: true })),
      400,
    );
    return () => {
      video.removeEventListener("ended", finish);
      window.cancelAnimationFrame(raf);
      [timer, armTimer, hideTimer].forEach((t) => window.clearTimeout(t));
      events.forEach((e) => window.removeEventListener(e, finish));
    };
  }, [playing]);

  if (!playing) return null;
  return (
    <div ref={ref} className="intro" data-show="" aria-hidden="true">
      <video src="/media/intro.mp4" muted playsInline autoPlay preload="auto" />
    </div>
  );
}
