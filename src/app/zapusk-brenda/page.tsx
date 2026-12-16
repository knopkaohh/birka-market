import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { OfferCards } from "@/components/offer-cards";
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
      lead="Обычно хватает трёх позиций: фирменная бирка, составник и пакет."
    >
      <OfferCards
        items={[
          {
            href: "/jacquard",
            image: "/images/products/jacquard.jpg",
            alt: "Жаккардовая бирка для нового бренда",
            kicker: "Фирменная бирка",
            title: "Жаккард",
            text: "От 100 штук, срок 4–6 рабочих дней. Мягкий вариант — сатин от 50 штук.",
          },
          {
            href: "/sostavniki",
            image: "/images/products/satin.jpg",
            alt: "Сатиновый составник",
            kicker: "Состав и размер",
            title: "Составник",
            text: "Сатин или нейлон, от 50 штук, срок 2–3 рабочих дня.",
          },
          {
            href: "/zip-pack",
            image: "/images/products/zip-pack.jpg",
            alt: "Пакет ZIP Lock",
            kicker: "Упаковка",
            title: "ZIP Lock или крафт",
            text: "ZIP от 500 штук. Крафт — если пакет должен выглядеть как магазинный.",
          },
        ]}
      />
      <section className="guide-section">
        <p>
          Макет бесплатный от 5 000 штук за тираж. Селлерам Wildberries и Ozon удобнее страница{" "}
          <Link href="/wildberries">для селлеров</Link>. Про пакеты для маркетплейса —{" "}
          <Link href="/stati/upakovka-dlya-marketpleisov">статья</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
