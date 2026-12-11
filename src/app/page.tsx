import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalculatorBlock } from "@/components/calculator-block";
import { HomeHero } from "@/components/home-hero";
import { MaterialGrid } from "@/components/material-grid";
import { PartnersMarquee } from "@/components/partners-marquee";
import { SeasonNote } from "@/components/season-note";
import { YandexMap } from "@/components/yandex-map";
import { formatNewsDate, newsPosts } from "@/lib/news";
import { canonical } from "@/lib/seo";
import { company } from "@/lib/site";

const homeTitle =
  "Бирки для одежды с логотипом на заказ в Москве, печать этикеток оптом | Бирка Маркет";
const homeDescription =
  "Бирки для одежды с логотипом, этикетки, упаковка, ПВХ-патчи и мерч на заказ от производителя Бирка Маркет в Москве. Жаккард, сатин, хлопок, нейлон, силикон и светоотражающие. Печать оптом, доставка по России.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: canonical("/"),
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "https://birka-market.ru/",
  },
};

/** Главная: видео, команда, материалы, расчёт, партнёры, новости и офис. */
const homeNews = ["bee-together-2026", "intertkan-2026", "gazprom"]
  .map((slug) => newsPosts.find((post) => post.slug === slug))
  .filter((post): post is (typeof newsPosts)[number] => Boolean(post));

export default function Home() {

  return (
    <>
      <HomeHero />
      <SeasonNote />
      <section id="posle-hero" className="section home-intro">
        <h2>
          <span>Вас приветствует команда</span>
          <br />
          <em>Бирка Маркет!</em>
        </h2>
        <p>
          К нам обращаются те, кому важны ответственность и скорость. Уже более 10 лет партнёры приходят, чтобы бренд
          выглядел собранно: от размера и состава до вкладыша и упаковки.
        </p>
        <p>Полный цикл: бирки, упаковка, полиграфия, мерч, корпоративная продукция и сайт. С нуля сделаем ваш бренд.</p>
      </section>
      <MaterialGrid />
      <CalculatorBlock
        title={"Расчёт\nзаказа"}
        surface="material"
        bullets={["Быстрый расчёт", "Своё производство", "Бесплатный макет от 5 000 шт."]}
      />
      <section className="section home-trust">
        <div className="section-heading">
          <div>
            <span className="section-number">ПРОИЗВОДСТВО</span>
            <h2 className="type-title">
              Крупные тиражи и <em>живые заказы</em>
            </h2>
          </div>
        </div>
        <div className="trust-facts">
          <article>
            <strong>{company.labels}</strong>
            <span>бирок изготовлено на своём производстве</span>
          </article>
          <article>
            <strong>10+ лет</strong>
            <span>шьём и печатаем маркировку для брендов одежды</span>
          </article>
          <article>
            <strong>{company.legal}</strong>
            <span>
              ИНН {company.inn}
              <br />
              ОГРНИП {company.ogrnip}
            </span>
          </article>
        </div>
        <div className="cases-grid">
          <article className="case-card">
            <Link href="/novosti/gazprom" className="case-photo">
              <Image src="/images/jacquard/g5.jpg" alt="Жаккардовые бирки для Газпрома" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Крупный заказ</span>
              <h3>
                <Link href="/novosti/gazprom">Газпром — жаккардовые бирки</Link>
              </h3>
              <p>Точная передача логотипа и стойкая цветопередача, срок и корпоративные стандарты выдержаны.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/novosti/bee-together-2026" className="case-photo">
              <Image src="/images/news/bee-together-2026.jpg" alt="Стенд Бирка Маркет на выставке" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Выставки</span>
              <h3>
                <Link href="/novosti/bee-together-2026">BEE-TOGETHER, Интерткань, UPAKEXPO</Link>
              </h3>
              <p>Показываем материалы вживую и забираем тиражи брендов прямо с площадки.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/dlya-opta" className="case-photo">
              <Image src="/images/products/jacquard.jpg" alt="Производство жаккардовых бирок" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Для опта</span>
              <h3>
                <Link href="/dlya-opta">Производства и сети</Link>
              </h3>
              <p>Персональный менеджер, договор, отсрочка, складское хранение и повторные заказы.</p>
            </div>
          </article>
        </div>
      </section>
      <section className="section home-sites">
        <div>
          <span className="section-number">ДОПОЛНИТЕЛЬНО</span>
          <h2>
            Создание сайтов <em>и редизайн</em>
          </h2>
          <p>
            Если маркировка уже собрана, можем собрать сайт бренда: структура, стиль и понятный первый экран. Это
            дополнение к производству, не отдельная студия.
          </p>
          <Link className="text-link" href="/sozdanie-sajtov">
            Смотреть услугу
          </Link>
        </div>
      </section>
      <PartnersMarquee />

      <section className="section home-news">
        <div className="section-heading">
          <div>
            <span className="section-number">НОВОСТИ</span>
            <h2 className="type-title">
              Что происходит <em>сейчас</em>
            </h2>
          </div>
          <Link className="text-link" href="/novosti">
            Все новости
          </Link>
        </div>
        <div className="news-grid">
          {homeNews.map((post) => (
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
      </section>
      <YandexMap />
    </>
  );
}
