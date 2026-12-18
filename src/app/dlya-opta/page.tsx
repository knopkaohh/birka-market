import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { YandexReviews } from "@/components/yandex-reviews";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Для опта — бирки и упаковка для производств и сетей",
  description:
    "Опт для производств, сетей и оптовых закупок: персональный менеджер, договор и ЭДО, отсрочка, хранение тиража и приоритетный запуск.",
  alternates: { canonical: "https://birka-market.ru/dlya-opta" },
};

const who = [
  {
    image: "/images/jacquard/aeroflot-02.jpg",
    alt: "Партия тканых бирок для регулярного пошива",
    kicker: "Производства",
    title: "Кто шьёт постоянно",
    text: "Бирка, состав и фурнитура приходят к тому же крою снова. Повтор не начинают с нуля: макет и параметры уже согласованы.",
  },
  {
    image: "/images/kraft/g6.jpg",
    alt: "Фирменные пакеты для сети магазинов",
    kicker: "Сети",
    title: "Один стандарт на магазины",
    text: "Сеть получает одинаковый комплект на точки. Отгрузку можно делить: готовое храним и отдаём частями.",
  },
  {
    image: "/images/zip-pack/live-01.jpg",
    alt: "Оптовая партия упаковки",
    kicker: "Опт",
    title: "Закупка комплектом",
    text: "Оптовик берёт бирки и упаковку вместе. Чем больше тираж, тем выгоднее штука, а следующий сезон идёт быстрее.",
  },
];

const points = [
  {
    title: "Персональный менеджер",
    text: "За заказом закреплена команда. Один менеджер ведёт материал, макет, тираж и повтор — задачу не объясняют заново.",
  },
  {
    title: "Договор и ЭДО",
    text: "Работаем по официальному договору. Спецификация, счёт и закрывающие документы отправляем, в том числе через ЭДО.",
  },
  {
    title: "Отсрочка платежа",
    text: "Постоянным партнёрам обсуждаем отсрочку. Условия фиксируем в договоре до запуска, не в переписке после факта.",
  },
  {
    title: "Хранение тиража",
    text: "Готовый тираж храним на складе бесплатно и отгружаем частями, когда производство или сеть забирает партию.",
  },
  {
    title: "Макет на крупном тираже",
    text: "На серьёзном объёме макет не тарифицируем: размер, сгиб и место под состав собираем до запуска.",
  },
  {
    title: "Приоритет",
    text: "Регулярные и крупные заказы ставим в приоритет. Срок на большом объёме фиксируем до старта производства.",
  },
];

export default function WholesalePage() {
  return (
    <>
      <div className="inner-page">
        <div className="inner-hero">
          <Breadcrumbs items={[{ label: "Для опта" }]} />
          <span className="section-number">ДЛЯ ОПТА</span>
          <h1>
            Для опта <br />
            <em>и сетей</em>
          </h1>
          <p>
            Для производств, сетей и тех, кто закупает регулярно. Один менеджер, договор, хранение партии и приоритет
            на запуске. Чем больше тираж, тем выгоднее штука.
          </p>
        </div>
        <div className="cases-grid">
          {who.map((item) => (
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
          <span className="section-number">УСЛОВИЯ</span>
          <h2>
            Как устроен <em>опт</em>
          </h2>
          <p>Крупный заказ ведём иначе, чем разовую партию. Условия фиксируем до запуска.</p>
        </div>
        <div className="opt-grid">
          {points.map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <section className="opt-offer">
          <h2>Образец — по запросу</h2>
          <p>
            Образец отправляем тем, кто готов к серьёзному тиражу: так материал проверяют до запуска партии.
          </p>
          <p>
            {company.phoneLabel}: <a href={company.phoneHref}>{company.phone}</a>
            <br />
            {company.phone2Label}: <a href={company.phone2Href}>{company.phone2}</a>
          </p>
          <p>
            Первая коллекция — в разделе <Link href="/zapusk-brenda">запуска бренда</Link>. Продажи на маркетплейсе —{" "}
            <Link href="/wildberries">для селлеров</Link>.
          </p>
        </section>
        <YandexReviews />
      </div>
      <CalculatorBlock
        title={"Оптовый\nрасчёт"}
        surface="material"
        bullets={["Договор и ЭДО", "Макет на крупном тираже", "Повтор без нового брифа"]}
      />
    </>
  );
}
