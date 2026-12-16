import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { MaterialChoices } from "@/components/offer-cards";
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
      lead="Состав и уход печатают на мягкой ленте. Выберите материал по тиражу и сроку."
    >
      <MaterialChoices
        groups={[
          {
            eyebrow: "ЛЕНТА",
            title: "Материал",
            titleEm: "составника",
            slugs: ["satin", "neylon", "cotton"],
          },
        ]}
      />
    </InfoPage>
  );
}
