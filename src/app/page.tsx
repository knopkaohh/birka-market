import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BusinessSolutions } from "@/components/business-solutions";
import { CalculatorBlock } from "@/components/calculator-block";
import { HomeHero } from "@/components/home-hero";
import { MaterialGrid } from "@/components/material-grid";
import { PartnersMarquee } from "@/components/partners-marquee";
import { WebsiteBand } from "@/components/website-band";
import { YandexMap } from "@/components/yandex-map";
import { canonical } from "@/lib/seo";
import { company } from "@/lib/site";

const homeTitle = "Производство бирок, пакетов, упаковки, мерча и полиграфии в Москве - Бирка Маркет";
const homeDescription =
  "Бирки и этикетки на заказ от производителя в Москве. Тираж от 50 шт., срок от 2 рабочих дней. Цена по размеру и тиражу. Печать оптом, доставка по России.";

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
      <BusinessSolutions />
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
            <Link href="/jacquard/tproduct/izgotovlenie-zhakkardovykh-birok" className="case-photo">
              <Image src="/images/jacquard/the-burst-02.jpg" alt="Изготовление жаккардовых бирок — бренд THE BURST" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Жаккард</span>
              <h3>
                <Link href="/jacquard/tproduct/izgotovlenie-zhakkardovykh-birok">THE BURST</Link>
              </h3>
              <p>Тканая бирка с цветочным раппортом и строкой made to stand out.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/jacquard/tproduct/zhakkardovye-birki-s-nadpisyu" className="case-photo">
              <Image src="/images/jacquard/napominanie-01.jpg" alt="Жаккардовые бирки с надписью — бренд Napominanie" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Жаккард</span>
              <h3>
                <Link href="/jacquard/tproduct/zhakkardovye-birki-s-nadpisyu">Napominanie</Link>
              </h3>
              <p>Белые тканые бирки с короткими фразами и подписью бренда.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/jacquard/tproduct/zhakkardovye-birki-chernye-i-belye" className="case-photo">
              <Image src="/images/jacquard/aeroflot-02.jpg" alt="Жаккардовые бирки чёрные и белые — бренд Аэрофлот" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Жаккард</span>
              <h3>
                <Link href="/jacquard/tproduct/zhakkardovye-birki-chernye-i-belye">Аэрофлот</Link>
              </h3>
              <p>Чёрные и белые тканые бирки с текстом и логотипом.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/jacquard/tproduct/zhakkardovye-birki-s-risunkom" className="case-photo">
              <Image src="/images/jacquard/citydrive-01.jpg" alt="Жаккардовые бирки с рисунком — бренд Ситидрайв" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Жаккард</span>
              <h3>
                <Link href="/jacquard/tproduct/zhakkardovye-birki-s-risunkom">Ситидрайв</Link>
              </h3>
              <p>Зелёные тканые бирки с рисунком и названием бренда.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/jacquard/tproduct/tsvetnye-zhakkardovye-birki" className="case-photo">
              <Image src="/images/jacquard/megafon-01.jpg" alt="Цветные жаккардовые бирки — бренд Мегафон" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Жаккард</span>
              <h3>
                <Link href="/jacquard/tproduct/tsvetnye-zhakkardovye-birki">Мегафон</Link>
              </h3>
              <p>Тканые бирки в зелёном, белом и сером цвете с логотипом.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/satin/tproduct/satinovye-birki-v-dvukh-tsvetakh" className="case-photo">
              <Image src="/images/satin/teddy-02.jpg" alt="Сатиновые бирки в двух цветах — бренд TEDDY'S treasures" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Сатин</span>
              <h3>
                <Link href="/satin/tproduct/satinovye-birki-v-dvukh-tsvetakh">TEDDY&apos;S treasures</Link>
              </h3>
              <p>Сатиновые бирки на чёрной и белой ленте с названием бренда.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/satin/tproduct/satinovye-birki-dlya-odezhdy-na-zakaz" className="case-photo">
              <Image src="/images/satin/sakrato-01.jpg" alt="Сатиновые бирки для одежды на заказ — бренд SAKRATO" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Сатин</span>
              <h3>
                <Link href="/satin/tproduct/satinovye-birki-dlya-odezhdy-na-zakaz">SAKRATO</Link>
              </h3>
              <p>Белые сатиновые составники с логотипом, размером и знаками ухода.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/satin/tproduct/satinovye-birki-s-sostavom" className="case-photo">
              <Image src="/images/satin/tebe-idet-01.jpg" alt="Сатиновые бирки с составом — фраза «Тебе идет быть собой»" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Сатин</span>
              <h3>
                <Link href="/satin/tproduct/satinovye-birki-s-sostavom">Тебе идет быть собой</Link>
              </h3>
              <p>Сатиновая лента с составом, уходом и короткой фразой.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/satin/tproduct/chernye-satinovye-birki" className="case-photo">
              <Image src="/images/satin/rada-mama-01.jpg" alt="Чёрные сатиновые бирки — бренд РАДА МАМА ЧАДА" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Сатин</span>
              <h3>
                <Link href="/satin/tproduct/chernye-satinovye-birki">РАДА МАМА ЧАДА</Link>
              </h3>
              <p>Чёрные сатиновые бирки со светлой печатью названия.</p>
            </div>
          </article>
          <article className="case-card">
            <Link href="/satin/tproduct/satinovye-birki-s-tsvetnoy-pechatyu" className="case-photo">
              <Image src="/images/satin/satin-color-01.jpg" alt="Сатиновые бирки с цветной печатью — бренды Katya Derogina, main form и другие" fill sizes="(max-width: 700px) 90vw, 33vw" />
            </Link>
            <div className="case-copy">
              <span>Сатин</span>
              <h3>
                <Link href="/satin/tproduct/satinovye-birki-s-tsvetnoy-pechatyu">Цветная печать</Link>
              </h3>
              <p>Белые сатиновые бирки с цветными названиями разных брендов.</p>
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
      <WebsiteBand />
      <YandexMap />
    </>
  );
}
