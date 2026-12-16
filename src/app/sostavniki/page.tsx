import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { OfferCards } from "@/components/offer-cards";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Составники на заказ в Москве, тираж от 50 шт.");
const description =
  "Составники для одежды на сатине и нейлоне. Тираж от 50 шт. на макет, срок 2–3 рабочих дня. Производство в Москве, печать оптом, доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/sostavniki" },
};

export default function CompositionLabelsPage() {
  return (
    <InfoPage
      crumb="Составники"
      eyebrow="СОСТАВ"
      title="Составники"
      titleEm="для одежды"
      lead="Бирка состава и ухода почти всегда сатиновая или нейлоновая. Она не заменяет фирменную бирку на горловине."
    >
      <OfferCards
        items={[
          {
            href: "/satin",
            image: "/images/products/satin.jpg",
            alt: "Сатиновый составник",
            kicker: "Сатин",
            title: "Мягкая лента",
            text: "От 50 штук на макет, срок 2–3 рабочих дня. Один цвет, боковой шов.",
          },
          {
            href: "/neylon",
            image: "/images/products/neylon.jpg",
            alt: "Нейлоновый составник",
            kicker: "Нейлон",
            title: "Тонкая и прочная",
            text: "Тот же тираж и срок. Берут, когда лента должна быть тоньше сатина.",
          },
        ]}
      />
      <section className="guide-section">
        <p>
          Размер на той же ленте — это <Link href="/razmerniki">размерники</Link>. Тканый логотип делают отдельно, на{" "}
          <Link href="/jacquard">жаккарде</Link>, от 100 штук.
        </p>
      </section>
    </InfoPage>
  );
}
