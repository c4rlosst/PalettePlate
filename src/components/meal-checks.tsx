import { mealTitles, mealTypes, type MealType } from "@/lib/meals";

/** One meal type at a time, drawn as the checkboxes in the design. */
export function MealChecks({
  value,
  onChange,
  dots = false,
}: {
  value: MealType;
  onChange: (type: MealType) => void;
  dots?: boolean;
}) {
  return (
    <fieldset className="sheet-section">
      <legend>Meal type</legend>
      <div className="meal-checks">
        {mealTypes.map((type) => (
          <label key={type} className={`check-${type}`}>
            <input
              type="radio"
              name="mealType"
              value={type}
              checked={value === type}
              onChange={() => onChange(type)}
            />
            <span>{mealTitles[type]}</span>
            {dots && <i className={`meal-dot ${type}`} aria-hidden="true" />}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
