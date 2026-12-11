import type { LandingQuote } from "@/lib/landings/types";
import { volumePrices } from "@/lib/volume-prices";

export function VolumePrices({ quotes }: { quotes: LandingQuote[] }) {
  const rows = volumePrices(quotes);
  if (!rows.length) return null;

  return (
    <div className="volume-block">
      <p className="volume-lead">Как снижается цена за штуку при росте тиража. Это ориентир, точный расчёт готовит менеджер.</p>
      <div className="volume-grid">
        {rows.map((row) => (
          <article key={row.qty}>
            <span>{row.qty} шт.</span>
            <strong>~ {row.unit}</strong>
            <em>за штуку</em>
          </article>
        ))}
      </div>
      <p className="volume-offer">Бесплатный макет при заказе от 5 000 шт. за тираж. Чем больше объём, тем ниже цена.</p>
    </div>
  );
}
