import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { CategoryTile } from "@/components/category-tile";
import { pageTitle } from "@/lib/seo";
import { categories } from "@/lib/site";

const title = pageTitle("Категории товаров: бирки и упаковка, от 50 шт.");
const description =
  "Категории бирок и упаковки от производителя в Москве. Тираж от 50 шт., срок от 2 дней. Цена по размеру и тиражу. Печать оптом, доставка по России.";

const kinds = [
  {
    href: "/sostavniki",
    title: "Составники",
    text: "Состав и символы ухода на ленте. Сатин, нейлон, хлопок, жаккард или навес. От 50 штук, срок от 2 дней.",
  },
  {
    href: "/razmerniki",
    title: "Размерники",
    text: "Буква, цифра или вилка размеров в том же шве, что и состав. От 50 штук, срок от 2 дней.",
  },
  {
    href: "/termobirki",
    title: "Термобирки",
    text: "Знак на ткани без вшива: DTF, FlexTran, вышивка или ПВХ-патч. От 10 штук, срок от 3 дней.",
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/kategorii-tovarov" },
};

export default function ProductCategoriesPage() {
  const groups = categories.filter((category) => category.slug !== "sajty");

  return (
    <InfoPage
      crumb="Категории товаров"
      eyebrow="КАТАЛОГ"
      title="Категории"
      titleEm="товаров"
      lead="Маркировку собирают из нескольких задач: фирменная бирка, навес, состав, размер и знак на ткани. Ниже — составники, размерники, термобирки и разделы каталога."
    >
      <div className="guide-kit">
        {kinds.map((item, index) => (
          <article key={item.href}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>
              <Link href={item.href}>{item.title}</Link>
            </h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <div className="catalog-toolbar">
        <h2>
          Разделы <em>каталога</em>
        </h2>
      </div>
      <div className="category-grid">
        {groups.map((category, index) => (
          <CategoryTile key={category.slug} category={category} index={index} />
        ))}
      </div>
    </InfoPage>
  );
}
