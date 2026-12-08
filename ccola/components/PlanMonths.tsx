import { PLAN_MONTH_LABELS, PLAN_MONTHS } from "@/lib/bundles";
import { ProcessTimeline } from "./ProcessTimeline";

/** The 3-month minimum under the plans, in the same grainy-icon timeline as "How we work". */
export function PlanMonths() {
  return (
    <div className="plan-months">
      <p className="plan-months__label">How the first 3 months go</p>
      <ProcessTimeline steps={PLAN_MONTHS} labels={PLAN_MONTH_LABELS} headingLevel={3} />
    </div>
  );
}
