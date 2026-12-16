import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { OfferCards } from "@/components/offer-cards";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Термобирки на заказ в Москве, тираж от 10 шт.");
const description =
  "Термобирки: DTF от 10 шт. за 3–6 дней и FlexTran от 50 шт. за 7–10 дней. Производство в Москве, печать оптом и доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/termobirki" },
};

export default function ThermalLabelsPage() {
  return (
    <InfoPage
      crumb="Термобирки"
      eyebrow="ТЕРМО"
      title="Термобирки"
      titleEm="и термоперенос"
      lead="Знак припекают к ткани, а не вшивают. Наверху два рабочих способа из каталога."
    >
      <OfferCards
        items={[
          {
            href: "/directtofilm",
            image: "/images/products/directtofilm.jpg",
            alt: "DTF-печать на ткани",
            kicker: "Полноцвет",
            title: "DTF",
            text: "От 10 штук, срок 3–6 рабочих дней. Фото, градиенты и мелкий текст.",
          },
          {
            href: "/flextran",
            image: "/images/products/flextran.jpg",
            alt: "Объёмный термоперенос FlexTran",
            kicker: "Объём",
            title: "FlexTran",
            text: "От 50 штук, срок 7–10 рабочих дней. Гибкий знак на ткани.",
          },
        ]}
      />
      <section className="guide-section">
        <p>
          Вшивная бирка состава остаётся отдельно: <Link href="/sostavniki">составники</Link>. Сравнение нанесений — в статье{" "}
          <Link href="/stati/dtf-vyshivka-ili-shelkografiya">DTF, вышивка или шелкография</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
