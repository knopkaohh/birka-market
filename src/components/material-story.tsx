import Link from "next/link";
import { GoldEnd } from "@/components/gold-end";
import type { LandingContent } from "@/lib/landings/types";
import { materialPortraits } from "@/lib/landings/material-portraits";
import { getProduct, type Product } from "@/lib/site";

function fact(slug: string) {
  const item = getProduct(slug);
  return item ? `${item.shortName} — от ${item.minQty} шт., ${item.leadTime}` : "";
}

function companionGroups(product: Product) {
  const sew = [fact("satin"), fact("neylon"), fact("cotton"), fact("jacquard")].filter(Boolean).join(". ");
  const hang = [fact("birki-karton"), fact("tracing")].filter(Boolean).join(". ");
  const pack = [fact("zip-pack"), fact("kraft"), fact("paper")].filter(Boolean).join(". ");
  const same =
    product.category === "navesnye-birki"
      ? "Вшивная бирка в шве остаётся отдельно: навес её не заменяет."
      : product.category === "upakovka"
        ? "Бирка на одежде остаётся своей. Пакет её не заменяет."
        : product.category === "nanesenie"
          ? "Знак на ткани не заменяет составник в шве."
          : "Состав и размер можно поставить на эту же ленту или на соседнюю.";
  return [
    { title: "В шве", text: `${same} ${sew}.` },
    { title: "Снаружи", text: hang },
    { title: "На выдачу", text: pack },
  ];
}

const orderNotes = [
  {
    title: "Макет",
    text: "Файл согласуют до старта. Если его нет, макет собирает дизайнер: цена зависит от сложности. От 5 000 штук за тираж макет бесплатный.",
  },
  {
    title: "Тираж и срок",
    text: "Сумму называют по размеру и тиражу. Срок на карточке — рабочие дни после макета, доставка в него не входит. Несколько размеров считают отдельными тиражами.",
  },
  {
    title: "Отгрузка",
    text: "Перед отправкой сверяют размер, цвет и комплект. Повтор идёт по тому же файлу. Производство в Москве, самовывоз со склада, доставка по России.",
  },
];

/** Коротко о самом материале: сразу после главного экрана. */
export function MaterialIntro({ content }: { content: LandingContent }) {
  const paragraphs = materialPortraits[content.slug] ?? [content.lead];
  return (
    <section className="jq-section" id="about-material">
      <div className="jq-heading">
        <span className="section-number">МАТЕРИАЛ</span>
        <h2>
          <GoldEnd text={content.title} />
        </h2>
        <p>{content.lead}</p>
      </div>
      <div className="material-about">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

/** Сравнение, посадка и прочие подробности — ниже заявки. */
export function MaterialStory({ content }: { content: LandingContent }) {
  return (
    <>
      <section className="jq-section" id="technology">
        <div className="jq-heading">
          <span className="section-number">{content.reasonsLabel}</span>
          <h2>
            <GoldEnd text={content.reasonsTitle} />
          </h2>
        </div>
        <div className="jq-reasons">
          {content.reasons.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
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
    </>
  );
}

/** Одинаковые для материалов вещи: комплект, макет, ход заказа. Ниже цен. */
export function MaterialReference({ content }: { content: LandingContent }) {
  const product = getProduct(content.slug);
  const groups = product ? companionGroups(product) : [];

  return (
    <>
      <section className="jq-section" id="companions">
        <div className="jq-heading">
          <span className="section-number">КОМПЛЕКТ</span>
          <h2>
            <GoldEnd text="Что берут рядом" />
          </h2>
          <p>
            Запуск от {product?.minQty} шт., срок {product?.leadTime} после макета. Соседние позиции считают отдельно.
          </p>
        </div>
        <div className="jq-reasons">
          {groups.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        {content.complement.length ? (
          <p className="jq-story-links">
            {content.complementIntro}{" "}
            {content.complement.map((slug, index) => {
              const item = getProduct(slug);
              if (!item) return null;
              return (
                <span key={slug}>
                  <Link href={`/${item.slug}`}>{item.shortName}</Link>
                  {index < content.complement.length - 1 ? ", " : "."}
                </span>
              );
            })}
          </p>
        ) : null}
        <div className="jq-reasons jq-order-notes">
          {orderNotes.map((item) => (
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
