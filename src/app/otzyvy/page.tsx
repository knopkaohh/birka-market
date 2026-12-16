import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { YandexReviews } from "@/components/yandex-reviews";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Отзывы и работы по биркам и упаковке в Москве");
const description =
  "Отзывы с Яндекс Карт и примеры работ по биркам. Тираж от 50 шт., производство в Москве, печать оптом и доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/otzyvy" },
};

const works = [
  {
    href: "/novosti/gazprom",
    src: "/images/jacquard/g5.jpg",
    alt: "Жаккардовые бирки для Газпрома",
    kicker: "Крупный заказ",
    title: "Газпром — жаккардовые бирки",
    text: "Точная передача логотипа и стойкая цветопередача, срок и корпоративные стандарты выдержаны.",
  },
  {
    href: "/novosti/bee-together-2026",
    src: "/images/news/bee-together-2026.jpg",
    alt: "Стенд Бирка Маркет на выставке",
    kicker: "Выставки",
    title: "BEE-TOGETHER, Интерткань, UPAKEXPO",
    text: "Показываем материалы вживую и забираем тиражи брендов прямо с площадки.",
  },
  {
    href: "/dlya-opta",
    src: "/images/products/jacquard.jpg",
    alt: "Производство жаккардовых бирок",
    kicker: "Для опта",
    title: "Производства и сети",
    text: "Персональный менеджер, договор, отсрочка, складское хранение и повторные заказы.",
  },
];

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
          <p>Тексты отзывов подгружаются с карточки офиса в Яндекс Картах. Ниже три работы, которые уже есть на сайте.</p>
        </div>
        <div className="cases-grid">
          {works.map((item) => (
            <article className="case-card" key={item.href}>
              <Link href={item.href} className="case-photo">
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 90vw, 33vw" />
              </Link>
              <div className="case-copy">
                <span>{item.kicker}</span>
                <h2>
                  <Link href={item.href}>{item.title}</Link>
                </h2>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <YandexReviews />
      <CalculatorBlock />
    </>
  );
}
