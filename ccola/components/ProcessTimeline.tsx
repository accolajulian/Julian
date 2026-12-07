import type { ProcessStep } from "@/lib/bundles";

/** Numbered stages with a grainy symbol and a line or two each, joined by a thin red line. */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="timeline" style={{ "--steps": steps.length } as React.CSSProperties}>
      {steps.map((step, i) => (
        <li key={step.title} className={`timeline__step reveal reveal--${Math.min(i + 1, 5)}`}>
          <div className="timeline__icon">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={step.icon} alt="" width={180} height={180} />
          </div>
          <p className="timeline__num">{String(i + 1).padStart(2, "0")}</p>
          <h2 className="timeline__title">{step.title}</h2>
          <p className="timeline__text">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
