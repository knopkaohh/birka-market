import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Запуск бренда одежды: бирки, состав и пакет в Москве");
const description =
  "Комплект для нового бренда: знак, состав, размер и упаковка. Один менеджер ведёт макет и тираж. Производство в Москве, доставка по России.";

const story = [
  {
    image: "/images/jacquard/the-burst-01.jpg",
    alt: "Тканая бирка с логотипом на одежде",
    kicker: "Знак",
    title: "Бренд на вещи",
    text: "Логотип на горловине или флаге. Покупатель видит его, когда снимает вещь, и узнаёт марку без упаковки.",
  },
  {
    image: "/images/satin/tebe-idet-01.jpg",
    alt: "Лента с составом, размером и символами ухода",
    kicker: "Состав",
    title: "Лента в шве",
    text: "Волокна, уход и размер живут отдельно от знака. Лента уходит в шов и не заменяет фирменную бирку.",
  },
  {
    image: "/images/kraft/g1.jpg",
    alt: "Крафтовый пакет с логотипом",
    kicker: "Выдача",
    title: "Упаковка первой партии",
    text: "В магазине пакет выглядит как часть бренда. Если вещь уезжает покупателю, её закрывают так, чтобы она доехала целой.",
  },
];

const steps = [
  {
    title: "Что присылаете",
    text: "Логотип, состав ткани, размерную сетку и куда уходит вещь: в магазин, в шоурум или покупателю.",
  },
  {
    title: "Макет комплекта",
    text: "Собираем знак, ленту и упаковку в одном виде. Правите один раз, а не по каждой детали отдельно.",
  },
  {
    title: "Тираж",
    text: "Запускаем партию целиком. Чем больше объём, тем выгоднее штука. Повтор коллекции идёт по тому же макету.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/zapusk-brenda" },
};

export default function BrandLaunchPage() {
  return (
    <InfoPage
      crumb="Запуск бренда"
      eyebrow="ЗАПУСК"
      title="Запуск бренда"
      titleEm="одежды"
      lead="Для тех, кто выпускает первую коллекцию. Собираем знак, состав, размер и упаковку так, чтобы бренд выглядел собранным с первой партии. Один менеджер ведёт весь комплект."
    >
      <div className="cases-grid">
        {story.map((item) => (
          <article className="case-card" key={item.title}>
            <span className="case-photo">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
            </span>
            <div className="case-copy">
              <span>{item.kicker}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="jq-heading">
        <span className="section-number">КАК ИДЁМ</span>
        <h2>
          От брифа <em>до партии</em>
        </h2>
        <p>Не нужно отдельно искать бирку, составник и пакет. Комплект собирается вместе.</p>
      </div>
      <div className="guide-kit">
        {steps.map((item, index) => (
          <article key={item.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <p className="inner-note">
        Если коллекция сразу идёт на маркетплейс, смотрите раздел <Link href="/wildberries">для селлеров</Link>. Если
        шьёте регулярно и большими партиями — <Link href="/dlya-opta">для опта</Link>.
      </p>
    </InfoPage>
  );
}
