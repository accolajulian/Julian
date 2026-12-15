import Link from "next/link";
import type { ReactNode } from "react";
import type { Bundle } from "@/lib/bundles";
import { ArrowIcon } from "./ArrowIcon";
import { TubeLights } from "./TubeLights";
import { TubeText } from "./TubeText";

/** The bundle cards on a service page. The details are settled on the call, not in the form. */
export function BundleCards({
  bundles,
  startHref,
  note,
  hideProcess,
  after,
}: {
  bundles: Bundle[];
  /** Adds a "Start a Project" button to each card. */
  startHref?: string;
  /** A line under the cards, e.g. that ad spend is separate. */
  note?: string;
  /** Leave out the "See the process" link, e.g. when the process is already on the page. */
  hideProcess?: boolean;
  /** Shown under the cards, above the note. */
  after?: ReactNode;
}) {
  return (
    <>
      <ul className={`bundles${bundles.length === 2 ? " bundles--two" : bundles.length === 1 ? " bundles--one" : ""}`}>
        {bundles.map((b) => (
          <li
            key={b.id}
            className={`bundle tube-host${b.lightSeconds ? " tube-host--fades" : ""}${b.featured ? " bundle--featured" : ""}${b.processHref && !hideProcess ? " bundle--link" : ""}`}
            style={b.lightSeconds ? ({ "--tube-hold": `${b.lightSeconds}s` } as React.CSSProperties) : undefined}
            data-tube-hold={b.lightSeconds}
          >
            {b.featured ? <p className="bundle__tag">Most popular</p> : null}
            <h3 className="bundle__name">
              {b.name}
              {b.launch ? <span className="bundle__launch">Launch price</span> : null}
            </h3>
            <p className="bundle__price">
              <TubeText text={b.price} className="bundle__amount" />
              <span className="bundle__cadence">{b.cadence}</span>
            </p>
            {b.priceNote ? <p className="bundle__price-note">{b.priceNote}</p> : null}
            <p className="bundle__tax">Plus applicable sales tax</p>
            {b.adBudget ? (
              <p className="bundle__ad-budget">
                Recommended ad budget: <strong>{b.adBudget}</strong>, charged by Meta to your card
              </p>
            ) : null}
            <p className="bundle__summary">{b.summary}</p>
            <ul className="bundle__includes">
              {b.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {b.processHref && !hideProcess ? (
              <Link href={b.processHref} className="bundle__process">
                See the process
                <ArrowIcon className="button__icon" />
              </Link>
            ) : null}
            {startHref ? (
              <Link href={startHref} className={`button ${b.featured ? "button--red" : "button--outline"} bundle__cta`}>
                <span>Start a Project</span>
                <ArrowIcon className="button__icon" />
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
      <TubeLights />
      {after}
      {note ? <p className="bundles__note">{note}</p> : null}
    </>
  );
}
