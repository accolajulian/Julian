import Link from "next/link";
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
}: {
  type: InquiryType;
  backHref: string;
  backLabel: string;
  title: string;
  lead: string;
  successNote: string;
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
        <div className="reveal reveal--1">
          <InquiryForm
            type={type}
            successNote={successNote}
            calLink={process.env.CALCOM_LINK || undefined}
            uploadsEnabled={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}
          />
        </div>
      </div>
    </section>
  );
}
