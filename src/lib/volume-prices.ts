import type { LandingQuote } from "@/lib/landings/types";

const TIERS = [1000, 3000, 5000, 10000, 30000, 50000] as const;
/** Доля цены за штуку относительно тиража 1 000. 3 000 шт. ≈ 6,5 / 11,8. */
const RATIOS = [1, 0.551, 0.46, 0.38, 0.31, 0.26];

function digits(value: string) {
  const normalized = value.replace(/\s/g, "").replace(",", ".");
  const match = normalized.match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

function formatQty(qty: number) {
  const text = new Intl.NumberFormat("ru-RU").format(qty);
  return qty >= 50000 ? `${text}+` : text;
}

function formatUnit(value: number) {
  const rounded = value >= 100 ? Math.round(value) : Math.round(value * 10) / 10;
  return `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 }).format(rounded)} ₽`;
}

export type VolumePrice = { qty: string; unit: string; value: number };

export function volumePrices(quotes: LandingQuote[]): VolumePrice[] {
  const points = quotes
    .filter((quote) => quote.unit !== "за штуку")
    .map((quote) => {
      const qty = digits(quote.qty);
      const amount = digits(quote.price);
      if (!qty || !amount) return null;
      const unit = quote.unit === "за штуку" || amount <= qty ? amount : amount / qty;
      return { qty, unit };
    })
    .filter((item): item is { qty: number; unit: number } => Boolean(item));
  if (!points.length) return [];

  const anchor = points.reduce((best, point) =>
    Math.abs(Math.log(point.qty) - Math.log(1000)) < Math.abs(Math.log(best.qty) - Math.log(1000)) ? point : best,
  );
  const anchorIndex = TIERS.reduce((best, tier, index) => {
    return Math.abs(tier - anchor.qty) < Math.abs(TIERS[best] - anchor.qty) ? index : best;
  }, 0);
  const unitAtThousand = anchor.unit / RATIOS[anchorIndex];

  return TIERS.map((tier, index) => {
    const near = points.find((point) => Math.abs(point.qty - tier) / tier <= 0.2);
    const value = near ? near.unit : unitAtThousand * RATIOS[index];
    return {
      qty: formatQty(tier),
      unit: formatUnit(value),
      value,
    };
  });
}
