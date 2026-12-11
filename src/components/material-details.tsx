import { Check } from "lucide-react";
import { GoldEnd } from "@/components/gold-end";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProductCard } from "@/components/product-card";
import type { LandingContent } from "@/lib/landings/types";
import { getProduct } from "@/lib/site";

function isSpecRepeat(question: string) {
  return /минимальн|сколько занимает|почему минимум|хватит ли \d/i.test(question);
}

export function MaterialDetails({ content }: { content: LandingContent }) {
  const related = content.complement.map((slug) => getProduct(slug)).filter(Boolean);
  const questions = content.faq.filter((item) => !isSpecRepeat(item.q));

  return (
    <section className="jq-section jq-more" id="details">
      <div className="jq-heading">
        <span className="section-number">05 / ПОДРОБНЕЕ</span>
        <h2>
          <GoldEnd text={content.detailsTitle ?? "Подробнее о материале"} />
        </h2>
        <p>Макет, проверка перед отгрузкой и что обычно заказывают комплектом. Параметры материала — в таблице выше.</p>
      </div>

      <div className="jq-mockup">
        <article>
          <h3>Файл уже есть</h3>
          <p>Пришлите макет к заявке. Согласуем его до запуска: без подтверждённого файла тираж не стартует.</p>
        </article>
        <article>
          <h3>Файла нет</h3>
          <p>
            Макет делает наш дизайнер. Цена зависит от сложности. При заказе от 5 000 шт. за тираж макет бесплатный.
          </p>
        </article>
      </div>

      <Accordion className="jq-more-list" multiple defaultValue={[]}>
        <AccordionItem value="checks" className="jq-more-item">
          <AccordionTrigger className="jq-more-trigger">
            <span>01</span>
            Проверка и комплект
          </AccordionTrigger>
          <AccordionContent className="jq-more-panel">
            <div className="jq-checks">
              {content.checks.map((item) => (
                <article key={item.title}>
                  <Check />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <p className="jq-more-lead">{content.complementIntro}</p>
            <div className="product-grid">
              {related.map((item, index) =>
                item ? <ProductCard key={item.slug} product={item} index={index} order={false} /> : null,
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        {questions.length > 0 ? (
          <AccordionItem value="faq" className="jq-more-item">
            <AccordionTrigger className="jq-more-trigger">
              <span>02</span>
              Вопросы и ответы
            </AccordionTrigger>
            <AccordionContent className="jq-more-panel">
              <div className="jq-more-faq">
                {questions.map((item) => (
                  <article key={item.q}>
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </article>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ) : null}
      </Accordion>
    </section>
  );
}
