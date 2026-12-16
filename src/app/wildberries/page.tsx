import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { OfferCards } from "@/components/offer-cards";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Бирки для селлеров Wildberries и Ozon, от 50 шт.");
const description =
  "Бирки и упаковка для селлеров Wildberries и Ozon. Составник от 50 шт., срок 2–3 дня. Производство в Москве, печать оптом, доставка по России.";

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
      lead="На карточке товара нужны состав, фирменная бирка и упаковка, которая доезжает до пункта выдачи."
    >
      <OfferCards
        items={[
          {
            href: "/satin",
            image: "/images/products/satin.jpg",
            alt: "Сатиновая бирка состава",
            kicker: "Состав и размер",
            title: "Сатин или нейлон",
            text: "От 50 штук на макет, срок 2–3 рабочих дня.",
          },
          {
            href: "/jacquard",
            image: "/images/products/jacquard.jpg",
            alt: "Жаккардовая бирка с логотипом",
            kicker: "Фирменный знак",
            title: "Жаккард",
            text: "От 100 штук, срок 4–6 рабочих дней.",
          },
          {
            href: "/zip-pack",
            image: "/images/products/zip-pack.jpg",
            alt: "ZIP-пакет с бегунком",
            kicker: "Упаковка",
            title: "ZIP Lock",
            text: "От 500 штук, срок 5–7 рабочих дней.",
          },
        ]}
      />
      <section className="guide-section">
        <p>
          Макет бесплатный от 5 000 штук за тираж. Если бренд только запускается, комплект собран на странице{" "}
          <Link href="/zapusk-brenda">запуск бренда одежды</Link>. Разбор печати для карточки товара — в статье{" "}
          <Link href="/stati/birki-dlya-wildberries-i-ozon">про бирки для Wildberries и Ozon</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
