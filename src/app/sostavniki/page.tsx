import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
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
      lead="Бирка состава и ухода почти всегда сатиновая или нейлоновая: один цвет и боковой шов. Она не заменяет фирменную бирку на горловине."
    >
      <section className="guide-section">
        <p>
          <Link href="/satin">Сатин</Link> и <Link href="/neylon">нейлон</Link>: тираж от 50 штук на макет, срок 2–3 рабочих дня. Образец можно сделать до тиража.
        </p>
        <p>
          Размер на той же ленте — это <Link href="/razmerniki">размерники</Link>. Если нужен тканый логотип, его делают отдельно на <Link href="/jacquard">жаккарде</Link>, от 100 штук.
        </p>
      </section>
    </InfoPage>
  );
}
