import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { LabelMaterials } from "@/components/offer-cards";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Размерники на заказ в Москве, тираж от 50 шт.");
const description =
  "Размерники для одежды на любом материале бирки: сатин, нейлон, жаккард, хлопок или навесная бирка. Тираж от 50 шт., срок от 2 дней. Производство в Москве, доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/razmerniki" },
};

const marks = [
  { mark: "S", name: "Буква", text: "XS, S, M, L, XL. Размер читается сразу, даже на короткой ленте." },
  { mark: "42", name: "Цифра", text: "42, 44, 46. Цифру ставят так, чтобы её было видно в шве." },
  { mark: "44", name: "Вилка", text: "44–46 и другие пары. Два размера на одной ленте, если изделие садится на диапазон." },
  { mark: "OS", name: "Один размер", text: "One size. Короткая пометка на том же материале, что и состав." },
];

const lines = [
  {
    slug: "satin",
    line: "Цифра печатается ровно. Ленту вшивают в шов или ставят рядом с составом.",
  },
  {
    slug: "neylon",
    line: "Тонкая размерная лента для узкого шва: цифра не тонет в фактуре.",
  },
  {
    slug: "cotton",
    line: "Размер на мягкой ленте. Подходит, когда вся маркировка должна быть хлопковой.",
  },
  {
    slug: "jacquard",
    line: "Размер вплетают в фирменную бирку. Отдельная лента тогда не нужна.",
  },
  {
    slug: "silikon",
    line: "Объёмная цифра. Её видно на спортивной и верхней одежде.",
  },
  {
    slug: "reflective",
    line: "Размер на светоотражающей ленте: читается и при направленном свете.",
  },
  {
    slug: "birki-karton",
    line: "Размер крупно на навесной бирке. Покупатель видит его до того, как возьмёт вещь.",
  },
  {
    slug: "tracing",
    line: "Размер на лёгком ярлыке. Полупрозрачный слой не закрывает светлую ткань.",
  },
];

export default function SizeLabelsPage() {
  return (
    <InfoPage
      crumb="Размерники"
      parent={{ href: "/birki", label: "Бирки" }}
      eyebrow="РАЗМЕР"
      title="Размерники"
      titleEm="для одежды"
      lead="Размер ставят на любой материал бирки: отдельной лентой, на фирменной бирке или на навесной бирке. Состав можно напечатать рядом."
    >
      <section className="guide-section" aria-label="Как пишут размер">
        <div className="guide-folds">
          {marks.map((item) => (
            <article key={item.mark}>
              <div className="guide-fold-mark" aria-hidden="true">
                {item.mark}
              </div>
              <span>Как пишут</span>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="guide-section">
        <div className="jq-heading">
          <span className="section-number">МАТЕРИАЛ</span>
          <h2>
            На чём поставить <em>размер</em>
          </h2>
          <p>Тот же каталог, что и у составников. Меняется задача: здесь важна цифра, а не строка состава.</p>
        </div>
        <LabelMaterials lines={lines} />
      </section>
    </InfoPage>
  );
}
