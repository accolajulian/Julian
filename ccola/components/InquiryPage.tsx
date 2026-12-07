import Link from "next/link";
import type { ReactNode } from "react";
import type { InquiryType } from "@/lib/inquiry";
import { ArrowIcon } from "./ArrowIcon";
import { InquiryForm } from "./InquiryForm";

export function InquiryPage({
  type,
  backHref,
  backLabel,
  title,
  lead,
  successNote,
  offer,
}: {
  type: InquiryType;
  backHref: string;
  backLabel: string;
  title: string;
  lead: string;
  successNote: string;
  /** "What's included" panel shown between the heading and the form. */
  offer?: ReactNode;
}) {
  return (
    <section className="inquiry">
      <div className="container inquiry__wrap">
        <Link href={backHref} className="back-link">
          <ArrowIcon />
          {backLabel}
        </Link>
        <header className="inquiry__head reveal">
          <h1 className="inquiry__title">{title}</h1>
          <p className="inquiry__lead">{lead}</p>
        </header>
        {offer ? <div className="reveal reveal--1">{offer}</div> : null}
        <div className="reveal reveal--1">
          <InquiryForm
            type={type}
            successNote={successNote}
            uploadsEnabled={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}
          />
        </div>
      </div>
    </section>
  );
}
