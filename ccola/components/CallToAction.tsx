import { ButtonLink } from "./ButtonLink";

export function CallToAction({
  title,
  text,
  href,
  label,
  variant,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
  variant?: "solid" | "red";
}) {
  return (
    <section className="cta" aria-label={title}>
      <div className="container cta__inner">
        <div>
          <h2 className="cta__title">{title}</h2>
          <p className="cta__text">{text}</p>
        </div>
        <ButtonLink href={href} variant={variant}>{label}</ButtonLink>
      </div>
    </section>
  );
}
