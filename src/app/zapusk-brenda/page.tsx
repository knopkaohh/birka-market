import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { MaterialChoices } from "@/components/offer-cards";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Запуск бренда одежды: бирки, состав и пакет в Москве");
const description =
  "Комплект для нового бренда: жаккард или сатин, составник и пакет. Тираж от 50 шт., срок от 2 дней, производство в Москве. Печать оптом, доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/zapusk-brenda" },
};

export default function BrandLaunchPage() {
  return (
    <InfoPage
      crumb="Запуск бренда"
      eyebrow="ЗАПУСК"
      title="Запуск бренда"
      titleEm="одежды"
      lead="Для первой партии обычно берут фирменную бирку, состав с размером и пакет. Материалы можно выбрать по тиражу и сроку."
    >
      <MaterialChoices
        groups={[
          {
            eyebrow: "БИРКА",
            title: "Лицо",
            titleEm: "бренда",
            slugs: ["jacquard", "satin", "cotton", "silikon", "neylon", "reflective"],
          },
          {
            eyebrow: "СОСТАВ И РАЗМЕР",
            title: "Мягкая",
            titleEm: "лента",
            slugs: ["satin", "neylon", "cotton"],
          },
          {
            eyebrow: "УПАКОВКА",
            title: "Пакет",
            titleEm: "для выдачи",
            slugs: ["zip-pack", "kraft", "paper", "ldpebag", "cardboardbox"],
          },
        ]}
      />
      <p>Макет бесплатный от 5 000 штук за тираж.</p>
    </InfoPage>
  );
}
