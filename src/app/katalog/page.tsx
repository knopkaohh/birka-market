import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { CatalogBrowser } from "@/components/catalog-browser";
import { YandexReviews } from "@/components/yandex-reviews";

export const metadata: Metadata = {
  title: "Каталог бирок и упаковки на заказ в Москве, от 50 шт.",
  description:
    "Каталог бирок и упаковки: тираж от 50 шт., срок от 2 дней. Цена по размеру и тиражу. Производство в Москве, печать оптом, доставка по России.",
  alternates: { canonical: "https://birka-market.ru/katalog" },
  openGraph: {
    title: "Каталог бирок и упаковки на заказ в Москве, от 50 шт. | Бирка Маркет",
    description:
      "Каталог бирок и упаковки: тираж от 50 шт., срок от 2 дней. Цена по размеру и тиражу. Производство в Москве, печать оптом, доставка по России.",
    url: "https://birka-market.ru/katalog",
  },
};

export default function CatalogPage() {
  return (
    <>
    <div className="inner-page">
      <div className="inner-hero">
        <Breadcrumbs items={[{ label: "Каталог" }]} />
        <span className="section-number">КАТАЛОГ</span>
        <h1>
          Вся продукция <br />
          <em>в одном месте</em>
        </h1>
        <p>
          Семь направлений производства: бирки, упаковка, полиграфия, мерч и фурнитура. Выберите раздел или оставьте заявку — посчитаем тираж.
        </p>
      </div>
      <div className="guide-banner">
        <p>Не уверены в материале и сгибе? Три вопроса подскажут, что выбрать: жаккард или сатин, подгибку, число цветов и тираж.</p>
        <Link href="/birki">
          Как выбрать бирки
          <ArrowDownRight size={16} />
        </Link>
      </div>
      <CatalogBrowser />
      <YandexReviews />
    </div>
    <CalculatorBlock title={"Расчёт\nзаказа"} />
    </>
  );
}
