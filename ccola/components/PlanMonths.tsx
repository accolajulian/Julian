import { PLAN_MONTHS } from "@/lib/bundles";

/**
 * The 3-month minimum as a quiet timeline under the plans: a thin line with one small
 * red ball per month, then a dashed line that fades out into "month to month".
 */
export function PlanMonths() {
  return (
    <div className="plan-months">
      <p className="plan-months__label">How the first 3 months go</p>
      <ol className="plan-months__list">
        {PLAN_MONTHS.map((m, i) => (
          <li key={m.title} className="plan-months__item">
            <span className="plan-months__dot" aria-hidden="true" />
            <span className="plan-months__month">Month {i + 1}</span>
            <span className="plan-months__title">{m.title}</span>
            <span className="plan-months__desc">{m.text}</span>
          </li>
        ))}
        <li className="plan-months__item plan-months__item--after">
          <span className="plan-months__dot" aria-hidden="true" />
          <span className="plan-months__month">After that</span>
          <span className="plan-months__title">Month to month</span>
          <span className="plan-months__desc">Cancel any time with 14 days’ notice.</span>
        </li>
      </ol>
    </div>
  );
}
