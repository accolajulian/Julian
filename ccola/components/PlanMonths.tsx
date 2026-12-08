import { PLAN_MONTHS } from "@/lib/bundles";

/** The 3-month minimum as three of CCOLA's red balls, one per month. */
export function PlanMonths() {
  return (
    <div className="plan-months">
      <p className="plan-months__label">Your first 3 months</p>
      <ol className="plan-months__list">
        {PLAN_MONTHS.map((m, i) => (
          <li key={m.title} className="plan-months__item">
            <span className="plan-months__ball" aria-hidden="true">
              <span className="plan-months__num">{i + 1}</span>
            </span>
            <span className="plan-months__text">
              <span className="plan-months__month">Month {i + 1}</span>
              <span className="plan-months__title">{m.title}</span>
              <span className="plan-months__desc">{m.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
