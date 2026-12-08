"use client";

import { useEffect } from "react";

/**
 * Phones have no hover, so there the glass-tube prices light up while their card
 * crosses the middle of the screen. On computers, hovering the card does it (CSS).
 */
export function TubeLights() {
  useEffect(() => {
    if (!matchMedia("(hover: none)").matches) return;
    const hosts = document.querySelectorAll<HTMLElement>(".tube-host");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-lit", e.isIntersecting)),
      { rootMargin: "-40% 0px -40% 0px" },
    );
    hosts.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);
  return null;
}
