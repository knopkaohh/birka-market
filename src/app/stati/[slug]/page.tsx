import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { GoldEnd } from "@/components/gold-end";
import { articleSlugs, isArticle } from "@/lib/articles";
import { linkBirkiMentions } from "@/lib/link-birki";
import { formatNewsDate, getNewsPost, newsPosts } from "@/lib/news";
import { pageTitle } from "@/lib/seo";
import { company } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post || !isArticle(slug)) return {};
  const plain = post.title.replace(/\p{Extended_Pictographic}/gu, "").replace(/\s+/g, " ").trim();
  const title = pageTitle(plain.length > 54 ? `${plain.slice(0, 51).trimEnd()}…` : plain);
  const description = `${post.excerpt} Тираж от 50 шт., производство в Москве.`.replace(/\s+/g, " ").trim().slice(0, 160);
  return {
    title,
    description,
    alternates: { canonical: `https://birka-market.ru/stati/${post.slug}` },
    openGraph: {
      title: title.absolute,
      description,
      url: `https://birka-market.ru/stati/${post.slug}`,
      locale: "ru_RU",
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.cover, alt: post.title }],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post || !isArticle(slug)) notFound();
  const posts = newsPosts
    .filter((item) => isArticle(item.slug))
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
  const index = posts.findIndex((item) => item.slug === slug);
  const prev = posts[index + 1];
  const next = posts[index - 1];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    dateModified: post.date,
    description: post.excerpt,
    image: `https://birka-market.ru${post.cover}`,
    mainEntityOfPage: `https://birka-market.ru/stati/${post.slug}`,
    author: { "@type": "Organization", name: company.name },
    publisher: { "@type": "Organization", name: company.name },
  };

  return (
    <>
      <article className="inner-page news-article">
        <div className="inner-hero">
          <Breadcrumbs items={[{ href: "/stati", label: "Статьи" }, { label: post.title }]} />
          <span className="section-number">СТАТЬИ</span>
          <time dateTime={post.date}>{formatNewsDate(post.date)}</time>
          <h1>
            <GoldEnd text={post.title} />
          </h1>
        </div>
        <figure className="news-cover">
          <Image src={post.cover} alt={post.title} fill sizes="(max-width: 900px) 100vw, 860px" priority />
        </figure>
        <div className="news-body" dangerouslySetInnerHTML={{ __html: linkBirkiMentions(post.html) }} />
        <nav className="news-pager" aria-label="Другие статьи">
          {prev ? (
            <Link href={`/stati/${prev.slug}`}>
              <span>Ранее</span>
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/stati/${next.slug}`}>
              <span>Позднее</span>
              {next.title}
            </Link>
          ) : (
            <span />
          )}
        </nav>
        <p className="inner-note">
          Нужен расчёт тиража? Оставьте заявку — менеджер свяжется за {company.replyIn}.
        </p>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorBlock />
    </>
  );
}
