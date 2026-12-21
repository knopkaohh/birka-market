import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { LabelMaterials } from "@/components/offer-cards";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Составники на заказ в Москве, тираж от 50 шт.");
const description =
  "Составники для одежды на любом материале бирки: сатин, нейлон, жаккард, хлопок или навесная бирка. Тираж от 50 шт., срок от 2 дней. Производство в Москве, доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/sostavniki" },
};

const lines = [
  {
    slug: "satin",
    line: "Ровная печать состава и символов ухода. Мягкая лента уходит в боковой шов.",
  },
  {
    slug: "neylon",
    line: "Тонкая лента: состав читается и не натирает в узком шве.",
  },
  {
    slug: "cotton",
    line: "Состав на хлопковой ленте, если ткань тоже должна быть мягкой на ощупь.",
  },
  {
    slug: "jacquard",
    line: "Состав вплетают вместе с логотипом. Одна бирка закрывает и бренд, и уход.",
  },
  {
    slug: "silikon",
    line: "Объёмный знак. Состав ставят сюда, когда лента должна держать влагу.",
  },
  {
    slug: "reflective",
    line: "Состав на светоотражающей ленте для спорта и рабочей одежды.",
  },
  {
    slug: "birki-karton",
    line: "Состав снаружи, на ярлыке. Его читают до примерки и снимают после покупки.",
  },
  {
    slug: "tracing",
    line: "Состав на полупрозрачном ярлыке: светлая ткань остаётся видна.",
  },
];

export default function CompositionLabelsPage() {
  return (
    <InfoPage
      crumb="Составники"
      parent={{ href: "/birki", label: "Бирки" }}
      eyebrow="СОСТАВ"
      title="Составники"
      titleEm="для одежды"
      lead="Состав, уход и производителя ставят на тот материал, который выберете вы. Размер можно напечатать на этой же ленте."
    >
      <div className="guide-kit audience-steps">
        <article>
          <span>01</span>
          <h2>
            Состав <em>ткани</em>
          </h2>
          <p>Хлопок, полиэстер, эластан и доли в процентах. Строка должна читаться, даже если лента узкая.</p>
        </article>
        <article>
          <span>02</span>
          <h2>
            Символы <em>ухода</em>
          </h2>
          <p>Стирка, глажка, сушка. Их печатают одним цветом рядом с составом или отдельной строкой.</p>
        </article>
        <article>
          <span>03</span>
          <h2>
            Кто <em>сшил</em>
          </h2>
          <p>Страна, производитель и артикул. Это та же лента: материал не меняется из-за лишней строки.</p>
        </article>
      </div>
      <section className="guide-section">
        <div className="jq-heading">
          <span className="section-number">МАТЕРИАЛ</span>
          <h2>
            На чём написать <em>состав</em>
          </h2>
          <p>Любая бирка из каталога. Отличается только то, как текст сидит на материале.</p>
        </div>
        <LabelMaterials lines={lines} />
      </section>
    </InfoPage>
  );
}
