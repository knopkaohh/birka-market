import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { SeasonNote } from "@/components/season-note";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Для производств и сетей — оптовые бирки и упаковка от производителя",
  description:
    "Опт для производств и сетей: персональный менеджер, договор, отсрочка платежа, хранение тиража, повторные заказы и фиксированные сроки на больших объёмах. Бесплатный макет от 5 000 шт.",
  alternates: { canonical: "https://birka-market.ru/dlya-opta" },
};

const points = [
  {
    title: "Персональный менеджер",
    text: "Один человек ведёт материал, макет, тираж и повтор. Не нужно заново объяснять задачу каждому отделу.",
  },
  {
    title: "Работа по договору",
    text: "Закрывающие документы, спецификация и понятные условия до запуска. Реквизиты производства указаны на сайте.",
  },
  {
    title: "Отсрочка платежа",
    text: "Для постоянных объёмов обсуждаем отсрочку. Условия фиксируем в договоре, не в переписке.",
  },
  {
    title: "Хранение тиража",
    text: "Готовый тираж может лежать на нашем складе. Отгружаем частями, когда производство или сеть забирает партию.",
  },
  {
    title: "Повторные заказы",
    text: "Макет и параметры уже в деле. Повтор запускается быстрее: размер, цвет и состав не собираются с нуля.",
  },
  {
    title: "Сроки на больших объёмах",
    text: "На крупном тираже фиксируем срок до запуска. В пиковый сезон он может сдвинуться только из-за загрузки цеха.",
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
          Бирки, упаковка и фурнитура для тех, кто шьёт и продаёт регулярно. Скидка растёт вместе с тиражом, макет при
          заказе от 5 000 шт. за тираж готовим бесплатно.
        </p>
        <SeasonNote />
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
        <h2>Бесплатный макет и скидка от объёма</h2>
        <p>
          От 5 000 шт. за тираж макет не тарифицируем. На сетке 1 000 / 3 000 / 5 000 / 10 000 / 30 000 / 50 000+ шт.
          цена за штуку снижается. Точную цифру считаем по материалу и размеру.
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
    </div>
    <CalculatorBlock
      title={"Оптовый\nрасчёт"}
      surface="material"
      bullets={["Договор и спецификация", "Бесплатный макет от 5 000 шт.", "Повтор без нового брифа"]}
    />
    </>
  );
}
