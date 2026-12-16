import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { MaterialChoices } from "@/components/offer-cards";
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
      titleEm="и нанесение"
      lead="Знак на ткани: полноцвет, объёмный перенос, вышивка и патч. Срок и тираж указаны на карточке."
    >
      <MaterialChoices
        groups={[
          {
            eyebrow: "НАНЕСЕНИЕ",
            title: "Как",
            titleEm: "поставить знак",
            slugs: ["directtofilm", "flextran", "embroideryprint", "rubber"],
          },
        ]}
      />
    </InfoPage>
  );
}
