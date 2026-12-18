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
      lead="Первая партия — это знак бренда, лента с составом и упаковка, в которой вещь уходит покупателю. Чем больше тираж, тем выгоднее штука."
    >
      <div className="guide-kit">
        <article>
          <span>01</span>
          <h2>
            Фирменная <em>бирка</em>
          </h2>
          <p>Знак на горловине или флаге. Жаккард ткут, сатин и нейлон печатают, силикон даёт объём, хлопок остаётся мягким.</p>
        </article>
        <article>
          <span>02</span>
          <h2>
            Состав и <em>размер</em>
          </h2>
          <p>Волокна, уход и размер — на отдельной ленте в шве. Она не заменяет фирменный знак, если логотип живёт отдельно.</p>
        </article>
        <article>
          <span>03</span>
          <h2>
            Пакет на <em>выдачу</em>
          </h2>
          <p>Крафт и бумага — для магазина. ZIP и ПВД закрывают вещь перед отправкой. Коробка защищает изделие в пути.</p>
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
    </InfoPage>
  );
}
