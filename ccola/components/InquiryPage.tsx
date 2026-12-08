import Link from "next/link";
import type { ReactNode } from "react";
import type { ProcessStep } from "@/lib/bundles";
import type { InquiryType } from "@/lib/inquiry";
import { ArrowIcon } from "./ArrowIcon";
import { FadeInOnScroll } from "./FadeInOnScroll";
import { InquiryForm } from "./InquiryForm";
import { ProcessTimeline } from "./ProcessTimeline";
import { RedDot } from "./RedDot";
import { ScrollCue } from "./ScrollCue";

export function InquiryPage({
  type,
  backHref,
  backLabel,
  title,
  lead,
  successNote,
  offer,
  process: how,
}: {
  type: InquiryType;
  backHref: string;
  backLabel: string;
  title: string;
  lead: string;
  successNote: string;
  /** "What's included" panel shown between the heading and the form. */
  offer?: ReactNode;
  /**
   * How the service works, shown first. The visitor reads the steps, follows the
   * arrow down, and the inquiry form fades in.
   */
  process?: { eyebrow: string; title: string; lead: string; steps: ProcessStep[]; cue: string };
}) {
  const form = (
    <>
      <header className="inquiry__head">
        {how ? (
          <h2 className="inquiry__title">{title}</h2>
        ) : (
          <h1 className="inquiry__title">{title}</h1>
        )}
        <p className="inquiry__lead">{lead}</p>
      </header>
      {offer ? <div className="inquiry__offer">{offer}</div> : null}
      <InquiryForm type={type} successNote={successNote} uploadsEnabled={Boolean(process.env.BLOB_READ_WRITE_TOKEN)} />
    </>
  );

  return (
    <section className="inquiry">
      {how ? (
        <>
          <div className="container inquiry-process">
            <Link href={backHref} className="back-link">
              <ArrowIcon />
              {backLabel}
            </Link>
            <header className="inquiry-process__head reveal">
              <p className="inquiry-process__eyebrow">{how.eyebrow}</p>
              <h1 className="inquiry-process__title">
                <RedDot text={how.title} />
              </h1>
              <p className="inquiry-process__lead">{how.lead}</p>
            </header>
            <ProcessTimeline steps={how.steps} />
            <div className="inquiry-process__cue reveal reveal--5">
              <ScrollCue target="inquiry" label={how.cue} />
            </div>
          </div>
          <FadeInOnScroll id="inquiry" className="container inquiry__wrap inquiry__wrap--after">
            {form}
          </FadeInOnScroll>
        </>
      ) : (
        <div className="container inquiry__wrap">
          <Link href={backHref} className="back-link">
            <ArrowIcon />
            {backLabel}
          </Link>
          <div className="reveal">{form}</div>
        </div>
      )}
    </section>
  );
}
