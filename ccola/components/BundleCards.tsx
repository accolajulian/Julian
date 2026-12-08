import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { Bundle } from "@/lib/bundles";
import { ArrowIcon } from "./ArrowIcon";

/** The bundle cards on a service page. The details are settled on the call, not in the form. */
export function BundleCards({
  bundles,
  startHref,
  note,
  hideProcess,
  between,
}: {
  bundles: Bundle[];
  /** Adds a "Start a Project" button to each card. */
  startHref?: string;
  /** A line under the cards, e.g. that ad spend is separate. */
  note?: string;
  /** Leave out the "See the process" link, e.g. when the process is already on the page. */
  hideProcess?: boolean;
  /** Shown between the first and second card (two-card layouts). */
  between?: ReactNode;
}) {
  return (
    <>
      <ul
        className={`bundles${bundles.length === 2 ? " bundles--two" : bundles.length === 1 ? " bundles--one" : ""}${between ? " bundles--between" : ""}`}
      >
        {bundles.map((b, i) => (
          <Fragment key={b.id}>
            {between && i === 1 ? (
              <li className="bundles__between">{between}</li>
            ) : null}
            <li
              className={`bundle${b.featured ? " bundle--featured" : ""}${b.processHref && !hideProcess ? " bundle--link" : ""}`}
            >
              {b.featured ? <p className="bundle__tag">Most popular</p> : null}
              <h3 className="bundle__name">{b.name}</h3>
              <p className="bundle__price">
                <span>{b.price}</span>
                <span className="bundle__cadence">{b.cadence}</span>
              </p>
              {b.priceNote ? (
                <p className="bundle__price-note">{b.priceNote}</p>
              ) : null}
              <p className="bundle__tax">Plus applicable sales tax</p>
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
                <Link
                  href={startHref}
                  className={`button ${b.featured ? "button--red" : "button--outline"} bundle__cta`}
                >
                  <span>Start a Project</span>
                  <ArrowIcon className="button__icon" />
                </Link>
              ) : null}
            </li>
          </Fragment>
        ))}
      </ul>
      {note ? <p className="bundles__note">{note}</p> : null}
    </>
  );
}
