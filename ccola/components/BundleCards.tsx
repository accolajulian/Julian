import Link from "next/link";
import type { Bundle } from "@/lib/bundles";
import { ArrowIcon } from "./ArrowIcon";

/** The bundle cards on a service page. "Choose X" opens the form with X already picked. */
export function BundleCards({ bundles, startHref }: { bundles: Bundle[]; startHref: string }) {
  return (
    <ul className="bundles">
      {bundles.map((b) => (
        <li key={b.id} className={`bundle${b.featured ? " bundle--featured" : ""}`}>
          {b.featured ? <p className="bundle__tag">Most popular</p> : null}
          <h3 className="bundle__name">{b.name}</h3>
          <p className="bundle__price">
            <span>{b.price}</span>
            <span className="bundle__cadence">{b.cadence}</span>
          </p>
          <p className="bundle__summary">{b.summary}</p>
          <ul className="bundle__includes">
            {b.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link
            href={`${startHref}?bundle=${b.id}`}
            className={`button ${b.featured ? "button--red" : "button--outline"} bundle__cta`}
          >
            <span>Choose {b.name}</span>
            <ArrowIcon className="button__icon" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
