import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { MaterialChoices } from "@/components/offer-cards";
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
      lead="Состав, фирменная бирка, навес, упаковка и нанесение для карточки товара. Тираж и срок — с карточки материала."
    >
      <MaterialChoices
        groups={[
          {
            eyebrow: "ВШИВНЫЕ",
            title: "Бирка",
            titleEm: "на изделии",
            slugs: ["jacquard", "satin", "neylon", "cotton", "silikon", "reflective"],
          },
          {
            eyebrow: "НАВЕСНЫЕ",
            title: "Ярлык",
            titleEm: "снаружи",
            slugs: ["birki-karton", "tracing", "plastic"],
          },
          {
            eyebrow: "УПАКОВКА",
            title: "Пакет",
            titleEm: "и коробка",
            slugs: ["zip-pack", "kraft", "paper", "ldpebag", "cardboardbox"],
          },
          {
            eyebrow: "НАНЕСЕНИЕ",
            title: "Знак",
            titleEm: "на ткани",
            slugs: ["directtofilm", "flextran", "embroideryprint", "rubber"],
          },
        ]}
      />
      <p>
        Макет бесплатный от 5 000 штук за тираж. Первая партия целиком — на странице{" "}
        <Link href="/zapusk-brenda">запуска бренда</Link>.
      </p>
    </InfoPage>
  );
}
