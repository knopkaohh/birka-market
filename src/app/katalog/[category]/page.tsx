import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GoldEnd } from "@/components/gold-end";
import { CalculatorBlock } from "@/components/calculator-block";
import { ProductCard } from "@/components/product-card";
import { YandexReviews } from "@/components/yandex-reviews";
import { canonical, commercialDescription, commercialTitle, offerDescription, pageTitle } from "@/lib/seo";
import { isBirkiCategory } from "@/lib/birki-pages";
import { categories, getCategory, productsByCategory } from "@/lib/site";

type Params = { category: string };

export function generateStaticParams() {
  return categories.map((item) => ({ category: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const item = getCategory(category);
  if (!item) return {};
  if (item.slug === "sajty") {
    return {
      title: pageTitle("Создание сайтов для брендов одежды с логотипом на заказ в Москве — бирки и этикетки"),
      description: offerDescription(item.name, item.intro),
      alternates: canonical("/sozdanie-sajtov"),
    };
  }
  const list = productsByCategory(item.slug);
  const minQty = Math.min(...list.map((product) => product.minQty));
  const leadTime = [...list].sort(
    (a, b) => Number(a.leadTime.match(/\d+/)?.[0] ?? 99) - Number(b.leadTime.match(/\d+/)?.[0] ?? 99),
  )[0]?.leadTime;
  return {
    title: commercialTitle(item.name, minQty),
    description: commercialDescription(item.name, minQty, leadTime || "по согласованию"),
    alternates: canonical(`/katalog/${item.slug}`),
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  const item = getCategory(category);
  if (!item) notFound();
  const list = productsByCategory(item.slug);

  return (
    <>
      <div className="inner-page">
        <div className="catalog-section-head catalog-page-head">
          <div>
            <Breadcrumbs
              items={
                isBirkiCategory(item.slug)
                  ? [{ href: "/birki", label: "Бирки" }, { label: item.name }]
                  : [{ href: "/katalog", label: "Каталог" }, { label: item.name }]
              }
            />
            <span className="section-number">КАТЕГОРИЯ</span>
            <h1>
              <GoldEnd text={item.name} />
            </h1>
            <p>{item.intro}</p>
          </div>
          <div className="catalog-section-photo">
            <Image src={item.image} alt={item.name} fill sizes="(max-width: 760px) 100vw, 420px" priority />
          </div>
        </div>
        <div className="product-grid">
          {list.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} />
          ))}
        </div>
        <YandexReviews />
      </div>
      <CalculatorBlock title={`Рассчитать\n${item.name.toLowerCase()}`} />
    </>
  );
}
