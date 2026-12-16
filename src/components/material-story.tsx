import Link from "next/link";
import { GoldEnd } from "@/components/gold-end";
import type { LandingContent } from "@/lib/landings/types";
import { materialPortraits } from "@/lib/landings/material-portraits";
import { getProduct, type Product } from "@/lib/site";

function fact(slug: string) {
  const item = getProduct(slug);
  return item ? `${item.shortName} — от ${item.minQty} шт., ${item.leadTime}` : "";
}

function relatedCopy(product: Product) {
  const name = product.name;
  const run = `Запуск от ${product.minQty} шт., срок ${product.leadTime} после согласованного макета.`;
  const layout =
    "Свой файл присылают к заявке и согласуют до старта: без подтверждённого макета тираж не начинается. Если файла нет, его собирает дизайнер, цена зависит от сложности. От 5 000 штук за тираж макет бесплатный. Сумму называют по размеру и тиражу, отдельную цену за штуку на витрину не ставим. В заявке достаточно материала, размера в миллиметрах, тиража и места, куда встанет знак. Срок на карточке — рабочие дни после макета. Крупный тираж и сложный рисунок менеджер подтверждает отдельно. Перед отгрузкой партию сверяют с файлом: размер, цвет и комплектность. Повтор идёт по тому же макету. Производство в Москве, доставку собирают по России, самовывоз — со склада. К заявке прикладывают логотип и пишут, на каком изделии будет знак. Если размеров несколько, каждый размер считают своим тиражом. Цвета сверяют по макету. Когда партия уходит частями, повтор не рисуют заново: остаётся утверждённый файл. Вопросы по сроку лучше закрыть до запуска. Доставка в срок производства не входит. Если в комплекте бирка и упаковка, срок считают по самой долгой позиции. Пустой комментарий заявку не отменяет: менеджер добирает размер по телефону.";
  const sew = [fact("satin"), fact("neylon"), fact("cotton"), fact("jacquard")].filter(Boolean).join(". ");
  const hang = [fact("birki-karton"), fact("tracing")].filter(Boolean).join(". ");
  const pack = [fact("zip-pack"), fact("kraft"), fact("paper")].filter(Boolean).join(". ");

  if (product.category === "vshivnye-birki") {
    return [
      `${name} ставят в шов: на горловину, в бок или на флаг. ${run} Ленту выбирают по задаче. Фирменный знак может быть тканым или печатным, состав и размер — на этой же полосе или на отдельной, более мягкой.`,
      `С чем это стыкуется. ${sew}. Навес снаружи не заменяет вшивную бирку: ${hang}. На выдачу добавляют пакет: ${pack}.`,
      layout,
    ];
  }
  if (product.category === "navesnye-birki") {
    return [
      `${name} работает снаружи изделия. Её видят до примерки и могут снять после покупки. ${run} Вшивную бирку она не заменяет: состав и фирменный знак остаются в шве.`,
      `Вшивной ряд рядом: ${sew}. Другой навес, если нужен иной характер: ${hang}. Упаковка, в которой вещь отдают: ${pack}.`,
      layout,
    ];
  }
  if (product.category === "upakovka") {
    return [
      `${name} — это то, в чём вещь уходит покупателю: из магазина, шоурума или с пункта выдачи. ${run} Размер пакета или коробки подбирают под изделие, логотип печатают на той стороне, которую видно при получении.`,
      `Бирка внутри комплекта остаётся своей. В шов: ${sew}. Снаружи: ${hang}. Соседняя упаковка, если партии разные: ${pack}.`,
      layout,
    ];
  }
  if (product.category === "nanesenie") {
    return [
      `${name} ставят на саму ткань, а не вшивают отдельной лентой. ${run} Картинку, объём и нить не мешают в одном заказе: под задачу берут свой способ, а не один на всю коллекцию.`,
      `Рядом остаются бирки. Состав и размер: ${sew}. Навес: ${hang}. Пакет на выдачу: ${pack}.`,
      layout,
    ];
  }
  if (product.category === "furnitura") {
    return [
      `${name} держит бирку или становится частью изделия. ${run} Крепление подбирают под ткань и под то, снимает ли покупатель ярлык.`,
      `Сама бирка заказывается отдельно. Вшивная: ${sew}. Навесная: ${hang}. Упаковка: ${pack}.`,
      layout,
    ];
  }
  if (product.category === "merch") {
    return [
      `${name} собирают как комплект, а не как одну позицию. ${run} В набор входят изделие, нанесение, бирка и упаковка — что именно нужно, фиксируют в заявке.`,
      `Бирки для комплекта: ${sew}. Навес: ${hang}. Упаковка: ${pack}.`,
      layout,
    ];
  }
  return [
    `${name} печатают под задачу бренда: тираж, формат и срок видны на карточке. ${run}`,
    `Если к печати нужна маркировка одежды, её берут отдельно. В шов: ${sew}. Навес: ${hang}. Пакет: ${pack}.`,
    layout,
  ];
}

/** Тексты, которые уже написаны для материала: технология, посадка, ход заказа и соседние позиции. */
export function MaterialStory({ content }: { content: LandingContent }) {
  const product = getProduct(content.slug);
  const description = product?.description.trim();
  const showDescription = description && description !== content.lead.trim() && description !== product?.summary.trim();
  const related = content.complement.flatMap((slug) => {
    const item = getProduct(slug);
    return item ? [item] : [];
  });

  return (
    <>
      <section className="jq-section" id="technology">
        <div className="jq-heading">
          <span className="section-number">{content.reasonsLabel}</span>
          <h2>
            <GoldEnd text={content.reasonsTitle} />
          </h2>
          <p>{content.lead}</p>
          {showDescription ? <p>{description}</p> : null}
          {(materialPortraits[content.slug] ?? []).map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          {product ? relatedCopy(product).map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>) : null}
        </div>
        <div className="jq-reasons">
          {content.reasons.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        {related.length ? (
          <p className="jq-story-links">
            {content.complementIntro}{" "}
            {related.map((item, index) => (
              <span key={item.slug}>
                <Link href={`/${item.slug}`}>{item.shortName}</Link>
                {index < related.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        ) : null}
      </section>

      <section className="jq-section" id="fit">
        <div className="jq-heading">
          <span className="section-number">ПОСАДКА</span>
          <h2>
            <GoldEnd text={content.fitTitle} />
          </h2>
        </div>
        <div className="jq-fit">
          {content.fit.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="jq-process" id="process">
        <div className="jq-heading">
          <span className="section-number">ЗАКАЗ</span>
          <h2>
            <GoldEnd text="Как проходит заказ" />
          </h2>
        </div>
        <div className="jq-steps">
          {content.steps.map(([title, text], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="jq-term-grid">
          {content.terms.map((item) => (
            <article key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
