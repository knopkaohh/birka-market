import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { isArticle } from "@/lib/articles";
import { formatNewsDate, newsPosts } from "@/lib/news";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Статьи о выборе бирок и упаковки одежды в Москве");
const description =
  "Статьи о выборе бирок, упаковки и нанесения. Тираж от 50 шт., срок от 2 дней, производство в Москве. Цена по размеру и тиражу. Печать оптом, доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/stati" },
  openGraph: {
    title: title.absolute,
    description,
    url: "https://birka-market.ru/stati",
    locale: "ru_RU",
    type: "website",
  },
};

export default function ArticlesPage() {
  const posts = newsPosts
    .filter((post) => isArticle(post.slug))
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <div className="inner-page">
        <div className="inner-hero">
          <Breadcrumbs items={[{ label: "Статьи" }]} />
          <span className="section-number">СТАТЬИ</span>
          <h1>
            Полезные материалы <br />
            <em>о бирках и упаковке</em>
          </h1>
          <p>Как выбрать материал, тираж и упаковку.</p>
        </div>
        <div className="news-grid">
          {posts.map((post) => (
            <Link key={post.slug} href={`/stati/${post.slug}`} className="news-card">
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
