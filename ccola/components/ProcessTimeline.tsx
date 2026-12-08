import type { ProcessStep } from "@/lib/bundles";

/** Numbered stages with a grainy symbol and a line or two each, joined by a thin red line. */
export function ProcessTimeline({
  steps,
  headingLevel = 2,
  labels,
}: {
  steps: ProcessStep[];
  /** h2 on its own page, h3 inside a page section. */
  headingLevel?: 2 | 3;
  /** Text over each title in place of 01, 02, 03… */
  labels?: string[];
}) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <ol className="timeline" style={{ "--steps": steps.length } as React.CSSProperties}>
      {steps.map((step, i) => (
        <li key={step.title} className={`timeline__step reveal reveal--${Math.min(i + 1, 5)}`}>
          <div className="timeline__icon">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={step.icon} alt="" width={180} height={180} />
          </div>
          <p className="timeline__num">{labels?.[i] ?? String(i + 1).padStart(2, "0")}</p>
          <Heading className="timeline__title">{step.title}</Heading>
          <p className="timeline__text">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
