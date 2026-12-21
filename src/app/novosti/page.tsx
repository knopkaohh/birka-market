import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { isArticle } from "@/lib/articles";
import { formatNewsDate, newsPosts } from "@/lib/news";

export const metadata: Metadata = {
  title: "Новости производства бирок и упаковки в Москве",
  description:
    "Новости производства бирок и упаковки в Москве. Тираж от 50 шт., срок от 2 рабочих дней. Печать оптом, акции, выставки и кейсы с производства.",
  alternates: { canonical: "https://birka-market.ru/novosti" },
  openGraph: {
    title: "Новости производства бирок и упаковки в Москве | Бирка Маркет",
    description:
      "Новости производства бирок и упаковки в Москве. Тираж от 50 шт., срок от 2 рабочих дней. Печать оптом, акции, выставки и кейсы с производства.",
    url: "https://birka-market.ru/novosti",
    locale: "ru_RU",
    type: "website",
    images: [{ url: newsPosts.find((post) => !isArticle(post.slug))?.cover ?? newsPosts[0].cover, alt: "Новости производства" }],
  },
};

export default function NewsPage() {
  return (
    <>
      <div className="inner-page">
        <div className="inner-hero">
          <Breadcrumbs items={[{ label: "Новости" }]} />
          <span className="section-number">НОВОСТИ</span>
          <h1>
            Что происходит <br />
            <em>на производстве и в отрасли</em>
          </h1>
          <p>Акции, выставки и заметки с производства: что делаем и куда ездим.</p>
        </div>
        <div className="news-grid">
          {newsPosts.filter((post) => !isArticle(post.slug)).map((post) => (
            <Link key={post.slug} href={`/novosti/${post.slug}`} className="news-card">
              <span className="news-card-photo">
                <Image src={post.cover} alt={post.title} fill sizes="(max-width: 760px) 100vw, 33vw" />
              </span>
              <span className="news-card-copy">
                <time dateTime={post.date}>{formatNewsDate(post.date)}</time>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <em>Читать</em>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <CalculatorBlock />
    </>
  );
}
