import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { SeasonNote } from "@/components/season-note";
import { VolumePrices } from "@/components/volume-prices";
import { YandexReviews } from "@/components/yandex-reviews";
import { jacquardLanding } from "@/lib/landings/vshivnye";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Для производств и сетей — оптовые бирки и упаковка от производителя",
  description:
    "Опт для производств и сетей: персональный менеджер, договор и ЭДО, отсрочка, бесплатное хранение тиража, приоритетный запуск и бесплатный макет от 5 000 шт.",
  alternates: { canonical: "https://birka-market.ru/dlya-opta" },
};

const points = [
  {
    title: "Бесплатный макет",
    text: "От 5 000 шт. за тираж макет не тарифицируем: размер, сгиб и место под состав собираем до запуска.",
  },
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
    title: "Приоритет и сроки",
    text: "Регулярные и крупные заказы ставим в приоритет. Срок на большом объёме фиксируем до старта производства.",
  },
];

export default function WholesalePage() {
  return (
    <>
      <div className="inner-page">
        <div className="inner-hero">
          <Breadcrumbs items={[{ label: "Для производств и сетей" }]} />
          <span className="section-number">ДЛЯ ОПТА</span>
          <h1>
            Для производств <br />
            <em>и сетей</em>
          </h1>
          <p>
            Бирки, упаковка и фурнитура для тех, кто шьёт и продаёт регулярно. Цена за штуку падает вместе с тиражом,
            макет от 5 000 шт. готовим бесплатно, повтор запускаем по уже согласованным параметрам.
          </p>
        </div>
        <VolumePrices
          quotes={jacquardLanding.quotes}
          caption="Пример на жаккарде: как падает цена за штуку. На других материалах кривая такая же — точную цифру считаем по размеру и цвету."
        />
        <SeasonNote />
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
            Образец отправляем индивидуально и только тем, кто готов к серьёзному тиражу. Это проверка материала перед
            запуском, не витрина «на посмотреть».
          </p>
          <p>
            {company.phoneLabel}: <a href={company.phoneHref}>{company.phone}</a>
            <br />
            {company.phone2Label}: <a href={company.phone2Href}>{company.phone2}</a>
          </p>
          <Link className="text-link" href="/katalog">
            Смотреть материалы
          </Link>
        </section>
        <YandexReviews />
      </div>
      <CalculatorBlock
        title={"Оптовый\nрасчёт"}
        surface="material"
        bullets={["Договор и ЭДО", "Бесплатный макет от 5 000 шт.", "Повтор без нового брифа"]}
      />
    </>
  );
}
