"use client";

import { useEffect } from "react";

/** The first card's price flickers on this long after the plans start to appear. */
const FIRST_DELAY_MS = 1100;
/** Then each next card's price (left to right) comes on this much later. */
const NEXT_DELAY_MS = 8000;

/**
 * Switches on the glass-tube prices when the plans appear: the first card flickers on
 * (like the intro) 1.1 seconds after the plans section starts fading in, then each next
 * card 8 seconds later. Each glows for 6 seconds, then dims back to clear glass by 8 (CSS).
 *
 * "Appear" is the moment the section's fade-in starts (FadeInOnScroll sets
 * data-state="shown"). Where the cards aren't in a fading section, it's when they
 * scroll into view.
 */
export function TubeLights() {
  useEffect(() => {
    const lists = Array.from(document.querySelectorAll<HTMLElement>(".bundles:not([data-tubes-armed])"));
    const timers: number[] = [];
    const cleanups: (() => void)[] = [];

    const start = (list: HTMLElement) => {
      list.querySelectorAll<HTMLElement>(":scope > .tube-host").forEach((host, i) => {
        timers.push(window.setTimeout(() => host.classList.add("is-lit"), FIRST_DELAY_MS + i * NEXT_DELAY_MS));
      });
    };

    const arm = (list: HTMLElement) => {
      const fade = list.closest<HTMLElement>(".scroll-fade");
      const fading = fade && fade.dataset.state !== "static";
      if (fade && fading) {
        if (fade.dataset.state === "shown") return start(list);
        const mo = new MutationObserver(() => {
          if (fade.dataset.state !== "shown") return;
          mo.disconnect();
          start(list);
        });
        mo.observe(fade, { attributes: true, attributeFilter: ["data-state"] });
        cleanups.push(() => mo.disconnect());
        return;
      }
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          start(list);
        },
        { rootMargin: "0px 0px -30% 0px" },
      );
      io.observe(list);
      cleanups.push(() => io.disconnect());
    };

    // The fading section sets itself up after this component does, so look one frame later.
    lists.forEach((list) => list.setAttribute("data-tubes-armed", ""));
    const raf = window.requestAnimationFrame(() => lists.forEach(arm));
    cleanups.push(() => window.cancelAnimationFrame(raf));

    return () => {
      cleanups.forEach((c) => c());
      timers.forEach((t) => window.clearTimeout(t));
      lists.forEach((list) => list.removeAttribute("data-tubes-armed"));
    };
  }, []);
  return null;
}
