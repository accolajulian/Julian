import { RedDot } from "@/components/RedDot";
import Link from "next/link";
import type { InquiryType } from "@/lib/inquiry";
import { ArrowIcon } from "./ArrowIcon";
import { InquiryForm } from "./InquiryForm";

export function InquiryPage({
  type,
  backHref,
  backLabel,
  eyebrow,
  title,
  lead,
  steps,
  successNote,
}: {
  type: InquiryType;
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  steps: string[];
  successNote: string;
}) {
  return (
    <section className="inquiry">
      <div className="container inquiry__grid">
        <div className="inquiry__aside">
          <Link href={backHref} className="back-link">
            <ArrowIcon />
            {backLabel}
          </Link>
          <p className="eyebrow reveal" style={{ marginTop: 40 }}>
            {eyebrow}
          </p>
          <h1 className="inquiry__title reveal reveal--1"><RedDot text={title} /></h1>
          <p className="inquiry__lead reveal reveal--2">{lead}</p>
          <ol className="inquiry__steps reveal reveal--3" aria-label="What happens next">
            {steps.map((s, i) => (
              <li key={s}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <div className="reveal reveal--2">
          <InquiryForm type={type} successNote={successNote} />
        </div>
      </div>
    </section>
  );
}
