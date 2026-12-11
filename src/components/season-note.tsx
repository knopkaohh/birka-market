import { Clock } from "lucide-react";

/** Сроки в сезон: только рядом с расчётом материала, без жёстких дат. */
export function SeasonNote() {
  return (
    <p className="season-note">
      <Clock size={16} aria-hidden="true" />
      <span>
        В период пиковых нагрузок и праздничных сезонов сроки изготовления могут меняться в зависимости от текущей
        загрузки производства.
      </span>
    </p>
  );
}
