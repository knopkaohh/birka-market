import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { MaterialChoices } from "@/components/offer-cards";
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
      lead="Размер можно вшить в шов на мягкой ленте или повесить снаружи на ярлыке."
    >
      <MaterialChoices
        groups={[
          {
            eyebrow: "ВШИВНОЙ",
            title: "Размер",
            titleEm: "в шве",
            slugs: ["satin", "neylon", "cotton"],
          },
          {
            eyebrow: "НАВЕСНОЙ",
            title: "Размер",
            titleEm: "снаружи",
            slugs: ["birki-karton", "plastic", "tracing"],
          },
        ]}
      />
    </InfoPage>
  );
}
