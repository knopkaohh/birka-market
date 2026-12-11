"use client";

import { useState } from "react";
import type { LandingQuote } from "@/lib/landings/types";
import { volumePrices } from "@/lib/volume-prices";

export function VolumePrices({
  quotes,
  caption = "Как снижается цена за штуку при росте тиража. Это ориентир, точный расчёт готовит менеджер.",
}: {
  quotes: LandingQuote[];
  caption?: string;
}) {
  const rows = volumePrices(quotes);
  const [active, setActive] = useState(2);
  if (!rows.length) return null;
  const top = rows[0].value || 1;
  const current = rows[Math.min(active, rows.length - 1)];

  return (
    <div className="volume-block">
      <p className="volume-lead">{caption}</p>
      <div className="volume-grid" role="list">
        {rows.map((row, index) => {
          const share = Math.max(22, Math.round((row.value / top) * 100));
          return (
            <button
              key={row.qty}
              type="button"
              role="listitem"
              className={index === Math.min(active, rows.length - 1) ? "is-active" : undefined}
              aria-pressed={index === Math.min(active, rows.length - 1)}
              onClick={() => setActive(index)}
            >
              <span>{row.qty} шт.</span>
              <strong>~ {row.unit}</strong>
              <em>за штуку</em>
              <i className="volume-bar" aria-hidden="true">
                <b style={{ height: `${share}%` }} />
              </i>
            </button>
          );
        })}
      </div>
      <p className="volume-offer">
        {current.qty} шт. — около {current.unit} за штуку. Чем больше объём, тем ниже цена. Макет делает дизайнер, цена
        зависит от сложности; от 5 000 шт. за тираж — бесплатно.
      </p>
    </div>
  );
}
