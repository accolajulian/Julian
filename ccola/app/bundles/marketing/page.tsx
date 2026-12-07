import type { Metadata } from "next";
import { OfferProcess } from "@/components/OfferProcess";
import { MARKETING_PROCESS, RETAINER_CYCLE, RETAINER_TERMS } from "@/lib/bundles";

/** Unlisted, like /bundles: shown on the call. */
export const metadata: Metadata = {
  title: "Marketing: From Camera to Customers",
  robots: { index: false, follow: false },
  alternates: { canonical: "/bundles/marketing" },
};

export default function MarketingProcessPage() {
  return (
    <OfferProcess
      eyebrow="Marketing · Starter & Growth Retainer"
      title="From camera to customers"
      lead="Five steps from our first call to your ads bringing people in."
      steps={MARKETING_PROCESS}
    >
      <section className="retainer" aria-labelledby="retainer-heading">
        <p className="offer-process__eyebrow">Growth Retainer · $1,800 / month</p>
        <h2 className="retainer__title" id="retainer-heading">
          Then it keeps getting better<span className="offer-process__dot">.</span>
        </h2>
        <p className="retainer__lead">
          On the retainer, every month builds on the last. The best ad from one month becomes the starting point for the
          next.
        </p>
        <ol className="retainer__cycle">
          {RETAINER_CYCLE.map((step, i) => (
            <li key={step.title}>
              <span className="retainer__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="bundles__note">{RETAINER_TERMS}</p>
      </section>
    </OfferProcess>
  );
}
