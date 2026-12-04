import { RedDot } from "@/components/RedDot";

export function Section({
  id,
  label,
  title,
  intro,
  children,
}: {
  id?: string;
  label: string;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section className="section" id={id} aria-labelledby={headingId}>
      <div className="container section__grid">
        <div className="section__head">
          <p className="section__label">{label}</p>
        </div>
        <div className="section__body">
          <h2 className="section__title" id={headingId}>
            <RedDot text={title} />
          </h2>
          {intro ? <div className="section__intro">{intro}</div> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
