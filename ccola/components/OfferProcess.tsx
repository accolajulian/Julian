import Link from "next/link";
import type { ProcessStep } from "@/lib/bundles";
import { ArrowIcon } from "./ArrowIcon";
import { ProcessTimeline } from "./ProcessTimeline";

/** The click-through page for an offer on /bundles: a heading, then the stages. */
export function OfferProcess({
  eyebrow,
  title,
  lead,
  steps,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  steps: ProcessStep[];
  /** Anything to show under the timeline, such as the retainer cycle. */
  children?: React.ReactNode;
}) {
  return (
    <section className="offer-process">
      <div className="container">
        <Link href="/bundles" className="back-link">
          <ArrowIcon />
          All bundles
        </Link>
        <header className="offer-process__head reveal">
          <p className="offer-process__eyebrow">{eyebrow}</p>
          <h1 className="offer-process__title">
            {title}
            <span className="offer-process__dot">.</span>
          </h1>
          <p className="offer-process__lead">{lead}</p>
        </header>
        <ProcessTimeline steps={steps} />
        {children}
      </div>
    </section>
  );
}
