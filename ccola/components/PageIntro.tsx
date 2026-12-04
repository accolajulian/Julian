import { RedDot } from "@/components/RedDot";
export function PageIntro({
  eyebrow,
  title,
  lead,
  note,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Small line under the lead, e.g. a starting price. */
  note?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="page-intro__title reveal reveal--1"><RedDot text={title} /></h1>
        {lead ? <p className="page-intro__lead reveal reveal--2">{lead}</p> : null}
        {note ? <p className="page-intro__note reveal reveal--2">{note}</p> : null}
        {children ? <div className="page-intro__actions reveal reveal--3">{children}</div> : null}
      </div>
    </section>
  );
}
