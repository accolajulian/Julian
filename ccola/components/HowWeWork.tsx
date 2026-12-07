import type { ProcessStep } from "@/lib/bundles";
import { RedDot } from "./RedDot";
import { ProcessTimeline } from "./ProcessTimeline";

/**
 * The "How we work" section on the public service pages: the same five steps as the
 * /bundles process pages, full width so the timeline has room.
 */
export function HowWeWork({ title, lead, steps }: { title: string; lead: string; steps: ProcessStep[] }) {
  return (
    <section className="section how-we-work" id="process" aria-labelledby="process-heading">
      <div className="container">
        <p className="section__label how-we-work__label">How we work</p>
        <h2 className="section__title how-we-work__title" id="process-heading">
          <RedDot text={title} />
        </h2>
        <p className="how-we-work__lead">{lead}</p>
        <ProcessTimeline steps={steps} headingLevel={3} />
      </div>
    </section>
  );
}
