import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Бирки и упаковка для селлеров Wildberries и Ozon");
const description =
  "Комплект для карточки на Wildberries и Ozon: бирка на вещи, ярлык для фото и упаковка до пункта выдачи. Производство в Москве, доставка по России.";

const story = [
  {
    image: "/images/satin/sakrato-01.jpg",
    alt: "Вшивная бирка с составом и размером",
    kicker: "На вещи",
    title: "Карточка и изделие совпадают",
    text: "Покупатель видит фото, а в пункте выдачи берёт вещь. Бирка с составом и размером остаётся на изделии после того, как ярлык сняли.",
  },
  {
    image: "/images/birki-karton/g1.jpg",
    alt: "Навесная бирка для фото карточки",
    kicker: "На фото",
    title: "Ярлык для карточки",
    text: "Навес читают до примерки и на снимке. Он не заменяет вшивную бирку: дома его обычно снимают.",
  },
  {
    image: "/images/zip-pack/g2.jpg",
    alt: "Пакет с замком для отправки на маркетплейс",
    kicker: "В пути",
    title: "Упаковка до выдачи",
    text: "Вещь проходит склад и пункт выдачи. Пакет должен держать форму и печать, а не разъехаться по дороге.",
  },
];

const steps = [
  {
    title: "Один комплект на артикул",
    text: "Знак, состав и упаковка собираются под карточку товара, а не тремя разными заказами.",
  },
  {
    title: "Сетка размеров",
    text: "Размер печатают на той же ленте, что и состав, или отдельной короткой. На фото и на вещи он читается одинаково.",
  },
  {
    title: "Повтор артикула",
    text: "Следующая партия идёт по согласованному макету. Чем больше тираж, тем выгоднее штука.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/wildberries" },
};

export default function SellersPage() {
  return (
    <InfoPage
      crumb="Для селлеров"
      eyebrow="МАРКЕТПЛЕЙСЫ"
      title="Для селлеров"
      titleEm="Wildberries и Ozon"
      lead="Для тех, кто продаёт на маркетплейсе. Карточка продаёт фото, а вещь должна совпасть с ним в пункте выдачи. Собираем бирку, ярлык и упаковку одним комплектом."
    >
      <div className="cases-grid">
        {story.map((item) => (
          <article className="case-card" key={item.title}>
            <span className="case-photo">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
            </span>
            <div className="case-copy">
              <span>{item.kicker}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="jq-heading">
        <span className="section-number">КАК РАБОТАЕМ</span>
        <h2>
          Комплект <em>под карточку</em>
        </h2>
        <p>Селлеру не нужно собирать маркировку по разным производствам. Артикул закрывается целиком.</p>
      </div>
      <div className="guide-kit">
        {steps.map((item, index) => (
          <article key={item.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <p className="inner-note">
        Если это первая коллекция, начните с <Link href="/zapusk-brenda">запуска бренда</Link>. Регулярные большие
        партии — в разделе <Link href="/dlya-opta">для опта</Link>.
      </p>
    </InfoPage>
  );
}
