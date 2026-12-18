import type { Metadata } from "next";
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
      lead="Для карточки на маркетплейсе: бирка на вещи, ярлык для фото и упаковка, которая доезжает до пункта выдачи."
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
    </InfoPage>
  );
}
