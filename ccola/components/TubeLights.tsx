"use client";

import { useEffect } from "react";

/** Wait for the plans section to finish fading in before the first flicker. */
const FIRST_DELAY_MS = 900;
/** Then each next card's price (left to right) comes on this much later. */
const NEXT_DELAY_MS = 8000;

/**
 * Switches on the glass-tube prices once the plan cards come into view: the first card
 * flickers on (like the intro), then each next card 8 seconds later. Once on, they stay on.
 */
export function TubeLights() {
  useEffect(() => {
    const lists = document.querySelectorAll<HTMLElement>(".bundles:not([data-tubes-armed])");
    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const hosts = entry.target.querySelectorAll<HTMLElement>(":scope > .tube-host");
          hosts.forEach((host, i) => {
            timers.push(
              window.setTimeout(() => host.classList.add("is-lit"), FIRST_DELAY_MS + i * NEXT_DELAY_MS),
            );
          });
        });
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    lists.forEach((list) => {
      list.setAttribute("data-tubes-armed", "");
      io.observe(list);
    });
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      lists.forEach((list) => list.removeAttribute("data-tubes-armed"));
    };
  }, []);
  return null;
}
