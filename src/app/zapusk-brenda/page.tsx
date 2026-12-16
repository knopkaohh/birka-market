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
      lead="Первая партия — бирка с логотипом, лента с составом и пакет, в котором вещь отдают покупателю."
    >
      <div className="guide-kit">
        <article>
          <span>01</span>
          <h2>
            Фирменная <em>бирка</em>
          </h2>
          <p>
            Её ставят на горловину или на флаг. Жаккард ткут: от 100 штук, 4–6 дней. Сатин и нейлон печатают от 50 штук
            за 2–3 дня. Силикон берут, когда нужен объём. Хлопок — мягкая лента, от 100 штук, 6–8 дней.
          </p>
        </article>
        <article>
          <span>02</span>
          <h2>
            Состав и <em>размер</em>
          </h2>
          <p>
            Состав, уход и размер ставят на любой материал бирки и вшивают в шов. Лента не заменяет фирменный знак, если
            логотип живёт отдельно.
          </p>
        </article>
        <article>
          <span>03</span>
          <h2>
            Пакет на <em>выдачу</em>
          </h2>
          <p>
            Крафт и бумага — для магазина, от 100 штук, 5–8 дней. ZIP и ПВД закрывают вещь перед отправкой, от 500 штук,
            5–7 дней. Коробка защищает изделие: от 100 штук, 7–12 дней.
          </p>
        </article>
      </div>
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
            slugs: ["satin", "neylon", "cotton", "jacquard", "silikon", "reflective", "birki-karton", "tracing"],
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
