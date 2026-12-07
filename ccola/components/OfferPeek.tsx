import type { ReactNode } from "react";
import type { Bundle } from "@/lib/bundles";
import { BundleCards } from "./BundleCards";

/**
 * A quiet "What's included" panel above an inquiry form. Closed by default so the form
 * comes first, but anyone who wants to know what they're paying for can open it.
 */
export function OfferPeek({
  label,
  price,
  bundles,
  note,
  children,
}: {
  label: string;
  /** Shown on the closed row, e.g. "$500 per video". */
  price: string;
  bundles: Bundle[];
  note?: string;
  children?: ReactNode;
}) {
  return (
    <details className="offer-peek">
      <summary className="offer-peek__summary">
        <span className="offer-peek__label">{label}</span>
        <span className="offer-peek__price">{price}</span>
        <span className="offer-peek__icon" aria-hidden="true" />
      </summary>
      <div className="offer-peek__body">
        <BundleCards bundles={bundles} note={note} />
        {children}
      </div>
    </details>
  );
}
