"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The CCOLA logo animation shown once per visit when someone lands on the home page.
 * An inline script (INTRO_SCRIPT, in the page) decides before first paint whether to
 * show it and starts the clip; this component fades the page in as soon as the logo has
 * left the frame (or when the visitor taps, clicks, scrolls or presses a key).
 */

/** Seconds into intro.mp4 when the last of the logo is gone and only white is left. */
const LOGO_GONE_AT = 3.5;
export function IntroSplash() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const video = el?.querySelector("video");
    if (!el || !video || !el.hasAttribute("data-show")) {
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem("ccola-intro", "1");
    } catch {}

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      el.setAttribute("data-leaving", "");
      window.setTimeout(() => setGone(true), 600);
    };
    if (video.ended) finish();
    video.addEventListener("ended", finish);
    // Watch the playhead every frame so the page starts fading in the moment the logo
    // is gone, instead of waiting out the white frames at the end of the clip.
    let raf = 0;
    const watch = () => {
      if (done) return;
      if (video.currentTime >= LOGO_GONE_AT) finish();
      else raf = window.requestAnimationFrame(watch);
    };
    raf = window.requestAnimationFrame(watch);
    const timer = window.setTimeout(finish, 5500);
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((e) => window.addEventListener(e, finish, { passive: true }));
    return () => {
      video.removeEventListener("ended", finish);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, finish));
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={ref} id="intro" className="intro" aria-hidden="true" suppressHydrationWarning>
      <video src="/media/intro.mp4" muted playsInline preload="none" />
    </div>
  );
}

/** Runs during page load, before React, so the intro shows with no flash of the page. */
export const INTRO_SCRIPT = `(function(){try{var el=document.getElementById('intro');if(!el||sessionStorage.getItem('ccola-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var v=el.querySelector('video');el.setAttribute('data-show','');v.muted=true;v.preload='auto';var p=v.play();if(p&&p.catch)p.catch(function(){el.removeAttribute('data-show')})}catch(e){}})();`;
