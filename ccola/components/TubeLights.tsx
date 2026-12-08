"use client";

import { useEffect } from "react";

/** The first card's price flickers on this long after the plans start to appear. */
const FIRST_DELAY_MS = 1100;
/** Then each next card's price (left to right) comes on this much later. */
const NEXT_DELAY_MS = 8000;

/** Below this width the cards stack in one column (see .bundles in globals.css). */
const STACKED = "(max-width: 900px)";

/**
 * Switches on the glass-tube prices; each flickers on like the intro. How long it then
 * stays lit is up to the card (CSS: --tube-hold, from the plan's lightSeconds).
 *
 * Side by side (computers): the first card flickers on 1.1 seconds after the plans section
 * starts fading in (FadeInOnScroll sets data-state="shown"), then each next card 8 seconds
 * later. Where the cards aren't in a fading section, the clock starts when they scroll in.
 *
 * Stacked (phones): each card's price flickers on as you scroll it onto the screen.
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

    const stacked = matchMedia(STACKED).matches;
    const lightOnScroll = (list: HTMLElement) => {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);
            entry.target.closest(".tube-host")?.classList.add("is-lit");
          }),
        { rootMargin: "0px 0px -20% 0px" },
      );
      list.querySelectorAll(":scope > .tube-host .tube-text").forEach((price) => io.observe(price));
      cleanups.push(() => io.disconnect());
    };

    const arm = (list: HTMLElement) => {
      if (stacked) return lightOnScroll(list);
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
