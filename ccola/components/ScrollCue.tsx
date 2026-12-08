"use client";

/** A "keep going" prompt with a bouncing down arrow that scrolls to a section on the page. */
export function ScrollCue({ target, label }: { target: string; label: string }) {
  return (
    <a
      href={`#${target}`}
      className="scroll-cue"
      onClick={(e) => {
        const el = document.getElementById(target);
        if (!el) return;
        e.preventDefault();
        const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
        history.replaceState(null, "", `#${target}`);
      }}
    >
      <span className="scroll-cue__label">{label}</span>
      <span className="scroll-cue__arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M12 4v15M5.5 12.5L12 19l6.5-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}
