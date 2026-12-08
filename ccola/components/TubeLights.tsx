"use client";

import { useEffect } from "react";

/** The first card's price flickers on this long after the plans start to appear. */
const FIRST_DELAY_MS = 1500;
/** Then each next card's price (left to right) comes on this much later. */
const NEXT_DELAY_MS = 11500;

/** How long the dim takes (matches tube-dim in globals.css). */
const DIM_MS = 2000;
/** A price that dimmed comes back on (and stays) this long after it went dark. */
const RELIGHT_AFTER_MS = 12000;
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
 *
 * A card with a glow time (data-tube-hold, the plan's lightSeconds) dims after that many
 * seconds, stays dark 12 seconds, then flickers back on and stays lit.
 */
export function TubeLights() {
  useEffect(() => {
    const lists = Array.from(document.querySelectorAll<HTMLElement>(".bundles:not([data-tubes-armed])"));
    const timers: number[] = [];
    const cleanups: (() => void)[] = [];

    const light = (host: HTMLElement) => {
      host.classList.add("is-lit");
      const hold = Number(host.dataset.tubeHold);
      if (!hold) return;
      timers.push(
        window.setTimeout(() => {
          // Back on for good: drop the dim, and restart the flicker.
          host.classList.remove("tube-host--fades", "is-lit");
          void host.offsetWidth;
          host.classList.add("is-lit");
        }, hold * 1000 + DIM_MS + RELIGHT_AFTER_MS),
      );
    };

    const start = (list: HTMLElement) => {
      list.querySelectorAll<HTMLElement>(":scope > .tube-host").forEach((host, i) => {
        timers.push(window.setTimeout(() => light(host), FIRST_DELAY_MS + i * NEXT_DELAY_MS));
      });
    };

    const stacked = matchMedia(STACKED).matches;
    const lightOnScroll = (list: HTMLElement) => {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);
            const host = entry.target.closest<HTMLElement>(".tube-host");
            if (host) light(host);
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
