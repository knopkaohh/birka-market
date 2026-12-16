import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { LabelMaterials } from "@/components/offer-cards";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Термобирки на заказ в Москве, тираж от 10 шт.");
const description =
  "Термобирки и нанесение на ткань: DTF от 10 шт. за 3–6 дней, FlexTran, вышивка и ПВХ-патч. Производство в Москве, доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/termobirki" },
};

const ways = [
  {
    mark: "DTF",
    name: "Полноцвет",
    text: "Фото, градиент и мелкий знак без ограничения по цветам. От 10 штук, 3–6 дней.",
  },
  {
    mark: "3D",
    name: "Объём",
    text: "FlexTran: гибкий рельеф из ПВХ или силикона. Логотип и номер. От 50 штук, 7–10 дней.",
  },
  {
    mark: "Шов",
    name: "Нить",
    text: "Вышивка держится дольше печати. Шелкография — для яркого тиража. От 10 штук, 5–10 дней.",
  },
  {
    mark: "ПВХ",
    name: "Патч",
    text: "Объёмная нашивка на одежду, сумку или кепку. Вшив, клей или липучка. От 100 штук, 10–14 дней.",
  },
];

const lines = [
  {
    slug: "directtofilm",
    line: "Бесконтурный перенос. Берут, когда на ткани нужна картинка, а не один цвет.",
  },
  {
    slug: "flextran",
    line: "Знак толще печати и мягче патча. Его припекают, ткань остаётся гибкой.",
  },
  {
    slug: "embroideryprint",
    line: "Нить — для знака, который носят годами. Печать — когда нужен цвет и скорость.",
  },
  {
    slug: "rubber",
    line: "Отдельная эмблема с контуром. Её можно снять, если крепление на липучке.",
  },
];

export default function ThermalLabelsPage() {
  return (
    <InfoPage
      crumb="Термобирки"
      eyebrow="ТЕРМО"
      title="Термобирки"
      titleEm="и нанесение"
      lead="Знак ставят прямо на ткань. Сначала выбирают, каким он должен быть: плоской картинкой, объёмом или нитью."
    >
      <section className="guide-section" aria-label="Способы нанесения">
        <div className="guide-folds">
          {ways.map((item) => (
            <article key={item.mark}>
              <div className="guide-fold-mark" aria-hidden="true">
                {item.mark}
              </div>
              <span>Способ</span>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="guide-section">
        <div className="jq-heading">
          <span className="section-number">НА ТКАНИ</span>
          <h2>
            Чем поставить <em>знак</em>
          </h2>
          <p>Четыре рабочих способа с производства. Тираж и срок — на материале, цену считают по размеру и тиражу.</p>
        </div>
        <LabelMaterials lines={lines} />
      </section>
    </InfoPage>
  );
}
