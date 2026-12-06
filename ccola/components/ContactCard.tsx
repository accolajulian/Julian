"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/ArrowIcon";

/**
 * A contact option with a soft, grainy red glow behind it that slowly pulses.
 * The glow brightens while the card is hovered, while you scroll it across the
 * middle of the screen, and when it is pressed.
 */
export function ContactCard({
  num,
  title,
  text,
  href,
  cta,
}: {
  num: string;
  title: string;
  text: string;
  href: string;
  cta: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [centered, setCentered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // "In the middle of the screen" = crossing the central band of the viewport.
    const io = new IntersectionObserver(([e]) => setCentered(e.isIntersecting), {
      rootMargin: "-45% 0px -45% 0px",
    });
    io.observe(el);
    // Brighten while the page is being scrolled, settling back shortly after.
    let t = 0;
    const onScroll = () => {
      setScrolling(true);
      window.clearTimeout(t);
      t = window.setTimeout(() => setScrolling(false), 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!pressed) return;
    const t = window.setTimeout(() => setPressed(false), 900);
    return () => window.clearTimeout(t);
  }, [pressed]);

  const lit = (centered && scrolling) || pressed;

  return (
    <Link
      ref={ref}
      href={href}
      className={`contact-card${lit ? " is-lit" : ""}`}
      onPointerDown={() => setPressed(true)}
    >
      <span className="contact-card__glow" aria-hidden="true" />
      <span className="contact-card__num">{num}</span>
      <span className="contact-card__title">{title}</span>
      <span className="contact-card__text">{text}</span>
      <span className="contact-card__go">
        {cta}
        <ArrowIcon />
      </span>
    </Link>
  );
}
