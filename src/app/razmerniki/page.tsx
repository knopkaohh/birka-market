import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { OfferCards } from "@/components/offer-cards";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Размерники на заказ в Москве, тираж от 50 шт.");
const description =
  "Размерники для одежды на сатине и нейлоне. Тираж от 50 шт. на макет, срок 2–3 рабочих дня. Производство в Москве, печать оптом, доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/razmerniki" },
};

export default function SizeLabelsPage() {
  return (
    <InfoPage
      crumb="Размерники"
      eyebrow="РАЗМЕР"
      title="Размерники"
      titleEm="для одежды"
      lead="Размер печатают на той же мягкой ленте, что и состав. Чаще это боковой шов, чтобы бирка не натирала."
    >
      <OfferCards
        items={[
          {
            href: "/satin",
            image: "/images/products/satin.jpg",
            alt: "Сатиновый размерник",
            kicker: "Сатин",
            title: "Размер на сатине",
            text: "От 50 штук на макет, срок 2–3 рабочих дня.",
          },
          {
            href: "/neylon",
            image: "/images/products/neylon.jpg",
            alt: "Нейлоновый размерник",
            kicker: "Нейлон",
            title: "Размер на нейлоне",
            text: "Тот же тираж и срок, если нужна более тонкая лента.",
          },
        ]}
      />
      <section className="guide-section">
        <p>
          Состав на этой же бирке — на странице <Link href="/sostavniki">составников</Link>. Навесной размер снаружи —{" "}
          <Link href="/birki-karton">картон</Link> от 1 000 штук, он не заменяет вшивной размерник.
        </p>
      </section>
    </InfoPage>
  );
}
