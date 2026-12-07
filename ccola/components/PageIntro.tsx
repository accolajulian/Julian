import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { RedDot } from "@/components/RedDot";
export function PageIntro({
  eyebrow,
  title,
  lead,
  note,
  media,
  back,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Small line under the lead, e.g. a starting price. */
  note?: string;
  /** A clip shown beside the intro on computers and below it on phones. */
  media?: React.ReactNode;
  /** A small back link above the eyebrow, e.g. to Home. */
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className={`container${media ? " page-intro__grid" : ""}`}>
        <div className="page-intro__text">
          {back ? (
            <Link href={back.href} className="back-link page-intro__back">
              <ArrowIcon />
              {back.label}
            </Link>
          ) : null}
          <p className="eyebrow reveal">{eyebrow}</p>
          <h1 className="page-intro__title reveal reveal--1">
            <RedDot text={title} />
          </h1>
          {lead ? (
            <p className="page-intro__lead reveal reveal--2">{lead}</p>
          ) : null}
          {note ? (
            <p className="page-intro__note reveal reveal--2">{note}</p>
          ) : null}
          {children ? (
            <div className="page-intro__actions reveal reveal--3">
              {children}
            </div>
          ) : null}
        </div>
        {media ? (
          <div className="page-intro__media reveal reveal--2">{media}</div>
        ) : null}
      </div>
    </section>
  );
}
