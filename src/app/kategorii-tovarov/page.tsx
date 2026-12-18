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
    text: "Состав и символы ухода на ленте: сатин, нейлон, хлопок, жаккард или навесная бирка. Строка должна читаться, даже если лента узкая.",
  },
  {
    href: "/razmerniki",
    title: "Размерники",
    text: "Буква, цифра или вилка размеров. Их печатают на той же ленте, что и состав, или ставят отдельной короткой.",
  },
  {
    href: "/termobirki",
    title: "Термобирки",
    text: "Знак прямо на ткани, без вшива: DTF, FlexTran, вышивка или ПВХ-патч. Берут, когда лента в шве не нужна.",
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
      lead="Состав, размер и бирка на ткани — отдельные задачи. Ниже они, а следом разделы каталога."
    >
      <div className="guide-kit audience-steps">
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
        <div>
          <h2>
            Разделы <em>каталога</em>
          </h2>
          <p>Вшивные и навесные бирки, упаковка, мерч, фурнитура и нанесение. В каждом разделе свои материалы.</p>
        </div>
      </div>
      <div className="category-grid">
        {groups.map((category, index) => (
          <CategoryTile key={category.slug} category={category} index={index} />
        ))}
      </div>
    </InfoPage>
  );
}
