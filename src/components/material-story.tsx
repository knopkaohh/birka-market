import Link from "next/link";
import { GoldEnd } from "@/components/gold-end";
import type { LandingContent } from "@/lib/landings/types";
import { materialPortraits } from "@/lib/landings/material-portraits";
import { getProduct } from "@/lib/site";

function fact(slug: string) {
  const item = getProduct(slug);
  return item ? `${item.shortName} — от ${item.minQty} шт., ${item.leadTime}` : "";
}

/** Короткий рассказ о материале: сразу после главного экрана, до фото работ. */
export function MaterialIntro({ content }: { content: LandingContent }) {
  const paragraphs = content.story ?? materialPortraits[content.slug] ?? [content.lead];
  return (
    <section className="jq-section" id="about-material">
      <div className="jq-heading">
        <span className="section-number">{content.reasonsLabel}</span>
        <h2>
          <GoldEnd text={content.storyTitle ?? content.reasonsTitle} />
        </h2>
      </div>
      <div className="material-about">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

/** Зачем берут и куда ставят. Ниже заявки. */
export function MaterialNotes({ content }: { content: LandingContent }) {
  return (
    <section className="jq-section" id="fit">
      <div className="jq-heading">
        <span className="section-number">ПОДРОБНЕЕ</span>
        <h2>
          <GoldEnd text={content.fitTitle} />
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
      <div className="jq-fit material-next">
        {content.fit.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Ход заказа этого материала. Стоит перед заявкой. */
export function MaterialProcess({ content }: { content: LandingContent }) {
  return (
    <section className="jq-process" id="process">
      <div className="jq-heading">
        <span className="section-number">ЗАКАЗ</span>
        <h2>
          <GoldEnd text={content.processTitle ?? "Как проходит заказ"} />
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
  );
}

/** Соседние позиции этого материала. Ниже заявки. */
export function MaterialReference({ content }: { content: LandingContent }) {
  const related = content.complement.map((slug) => getProduct(slug)).filter((item) => item != null);

  return (
    <section className="jq-section" id="companions">
        <div className="jq-heading">
          <span className="section-number">РЯДОМ</span>
          <h2>
            <GoldEnd text={content.complementTitle ?? "Что заказывают вместе"} />
          </h2>
          <p>{content.complementIntro}</p>
        </div>
        <div className="jq-reasons">
          {related.map((item) => (
            <article key={item.slug}>
              <h3>
                <Link href={`/${item.slug}`}>{item.shortName}</Link>
              </h3>
              <p>
                {item.description} {fact(item.slug)}.
              </p>
            </article>
          ))}
        </div>
    </section>
  );
}
