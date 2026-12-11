import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalculatorBlock } from "@/components/calculator-block";
import { HomeHero } from "@/components/home-hero";
import { MaterialGrid } from "@/components/material-grid";
import { PartnersMarquee } from "@/components/partners-marquee";
import { YandexMap } from "@/components/yandex-map";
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

/** Главная: производство, хиты, расчёт, партнёры и офис. */
export default function Home() {
  return (
    <>
      <HomeHero />
      <section id="posle-hero" className="section home-intro">
        <h2>
          <span>Вас приветствует команда</span>
          <br />
          <em>Бирка Маркет!</em>
        </h2>
        <p>
          К нам обращаются те, кому важны ответственность и скорость. Уже более 10 лет партнёры приходят, чтобы маркировка
          выглядела собранно: от размера и состава до вкладыша и упаковки.
        </p>
        <p>Полный цикл на своём производстве: бирки, пакеты, упаковка, полиграфия и мерч.</p>
      </section>
      <MaterialGrid />
      <CalculatorBlock
        title={"Расчёт\nзаказа"}
        surface="material"
        band
        bullets={["Быстрый расчёт", "Своё производство", "Бесплатный макет от 5 000 шт."]}
      />
      <section className="section home-trust">
        <div className="section-heading">
          <div>
            <span className="section-number">ПРОИЗВОДСТВО</span>
            <h2 className="type-title">
              Крупные тиражи и <em>свой цех</em>
            </h2>
          </div>
        </div>
        <div className="trust-facts">
          <article>
            <strong>{company.labels}</strong>
            <span>бирок изготовлено на своём производстве</span>
          </article>
          <article>
            <strong>Полный цикл</strong>
            <span>Собственное производство в Москве: от макета до отгрузки</span>
          </article>
          <article>
            <strong>Контроль</strong>
            <span>Качество проверяем на каждом этапе, до того как тираж уедет</span>
          </article>
          <article>
            <strong>Мощности</strong>
            <span>Цех рассчитан на крупные и регулярные тиражи</span>
          </article>
          <article>
            <strong>10+ лет</strong>
            <span>Шьём и печатаем маркировку для брендов одежды</span>
          </article>
          <article>
            <strong>Для опта</strong>
            <span>Договор, менеджер и повторный запуск без нового брифа</span>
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
      <PartnersMarquee />
      <YandexMap />
      <section className="home-sites" aria-labelledby="home-sites-title">
        <div className="home-sites-photos" aria-hidden="true">
          <div className="home-sites-photo">
            <Image src="/images/websites/site-02.jpg" alt="" fill sizes="(max-width: 980px) 46vw, 18vw" />
          </div>
          <div className="home-sites-photo">
            <Image src="/images/websites/site-05.jpg" alt="" fill sizes="(max-width: 980px) 46vw, 18vw" />
          </div>
        </div>
        <div className="home-sites-copy">
          <span className="section-number">ДОПОЛНИТЕЛЬНО</span>
          <h2 id="home-sites-title">
            Создание сайтов <em>и редизайн</em>
          </h2>
          <p>
            Если маркировка уже собрана, можем собрать сайт бренда: структура, стиль и понятный первый экран. Это
            дополнение к производству.
          </p>
          <Link className="home-sites-cta" href="/sozdanie-sajtov">
            Смотреть услугу
          </Link>
        </div>
        <div className="home-sites-photos" aria-hidden="true">
          <div className="home-sites-photo">
            <Image src="/images/websites/site-01.jpg" alt="" fill sizes="(max-width: 980px) 46vw, 18vw" />
          </div>
          <div className="home-sites-photo">
            <Image src="/images/websites/site-03.jpg" alt="" fill sizes="(max-width: 980px) 46vw, 18vw" />
          </div>
        </div>
      </section>
    </>
  );
}
