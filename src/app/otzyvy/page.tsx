import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { YandexReviews } from "@/components/yandex-reviews";
import { pageTitle } from "@/lib/seo";
import { cases } from "@/lib/site";

const title = pageTitle("Отзывы и работы по биркам и упаковке в Москве");
const description =
  "Отзывы с Яндекс Карт и примеры работ по биркам. Тираж от 50 шт., производство в Москве, печать оптом и доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/otzyvy" },
};

export default function ReviewsPage() {
  return (
    <>
      <div className="inner-page">
        <div className="inner-hero">
          <Breadcrumbs items={[{ label: "Отзывы и работы" }]} />
          <span className="section-number">РАБОТЫ</span>
          <h1>
            Отзывы <em>и работы</em>
          </h1>
          <p>Примеры тиражей с производства. Отзывы покупателей — с карточки офиса в Яндекс Картах, ниже.</p>
        </div>
        <div className="cases-grid">
          {cases.map((item) => (
            <article className="case-card" key={item.slug}>
              <Link href={`/${item.slug}`} className="case-photo">
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 90vw, 33vw" />
              </Link>
              <div className="case-copy">
                <span>{item.tag}</span>
                <h3>
                  <Link href={`/${item.slug}`}>{item.title}</Link>
                </h3>
                <p>{item.text}</p>
                <Link href={`/${item.slug}#calc`} className="case-cta">
                  Рассчитать заказ
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <YandexReviews />
      </div>
      <CalculatorBlock />
    </>
  );
}
