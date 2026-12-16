import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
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
      lead="На карточке товара нужна читаемая бирка состава и упаковка, которая доезжает до пункта выдачи. Тиражи и сроки — те же, что на страницах материалов."
    >
      <section className="guide-section">
        <p>
          Состав и размер: <Link href="/satin">сатин</Link> или <Link href="/neylon">нейлон</Link>, от 50 штук на макет, 2–3 рабочих дня. Фирменный знак: <Link href="/jacquard">жаккард</Link> от 100 штук.
        </p>
        <p>
          Упаковка: <Link href="/zip-pack">ZIP Lock</Link> от 500 штук, срок 5–7 рабочих дней. Как выбрать печать, написано в статье <Link href="/stati/birki-dlya-wildberries-i-ozon">про бирки для WB и Ozon</Link>.
        </p>
        <p>
          Если бренд только запускается, комплект собран на странице <Link href="/zapusk-brenda">запуск бренда одежды</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
