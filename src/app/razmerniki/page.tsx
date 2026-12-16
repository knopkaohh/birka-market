import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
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
      lead="Размер печатают на той же мягкой ленте, что и состав. Чаще это сатин или нейлон в боковом шве, чтобы бирка не натирала."
    >
      <section className="guide-section">
        <p>
          <Link href="/satin">Сатин</Link> и <Link href="/neylon">нейлон</Link>: от 50 штук на макет, 2–3 рабочих дня. Состав на этой же бирке описан на странице <Link href="/sostavniki">составников</Link>.
        </p>
        <p>
          Навесной размер снаружи — <Link href="/birki-karton">картон</Link> от 1 000 штук. Он не заменяет вшивной размерник.
        </p>
      </section>
    </InfoPage>
  );
}
