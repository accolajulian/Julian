"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades its content in the first time it scrolls into view. Content is visible until
 * the script runs (no JS, or reduced motion, means it simply shows), and once it has
 * faded in it stays.
 */
export function FadeInOnScroll({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "waiting" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    setState("waiting");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} id={id} className={`scroll-fade${className ? ` ${className}` : ""}`} data-state={state}>
      {children}
    </div>
  );
}
