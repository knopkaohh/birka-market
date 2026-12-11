import { Check } from "lucide-react";
import { GoldEnd } from "@/components/gold-end";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PhotoFrame } from "@/components/photo-frame";
import { ProductCard } from "@/components/product-card";
import type { LandingContent } from "@/lib/landings/types";
import { photoKey } from "@/lib/photo-id";
import { firstUniquePhoto } from "@/lib/photos";
import { getProduct } from "@/lib/site";

export function MaterialDetails({
  content,
  usedPhotos,
}: {
  content: LandingContent;
  usedPhotos?: Set<string>;
}) {
  const related = content.complement.map((slug) => getProduct(slug)).filter(Boolean);
  const seen = usedPhotos ?? new Set<string>();
  const onProductPhoto = firstUniquePhoto(
    content.onProduct.map((item) => ({ src: item.image, alt: item.title })),
    seen,
  );

  return (
    <section className="jq-section jq-more" id="details">
      <div className="jq-heading">
        <span className="section-number">05 / ПОДРОБНЕЕ</span>
        <h2>
          <GoldEnd text={content.detailsTitle ?? "Подробнее о материале"} />
        </h2>
        <p>{content.detailsIntro ?? "Техника, условия и ответы — по желанию, после расчёта."}</p>
      </div>
      <Accordion className="jq-more-list" multiple defaultValue={[]}>
        <AccordionItem value="material" className="jq-more-item">
          <AccordionTrigger className="jq-more-trigger">
            <span>01</span>
            Материал и задача
          </AccordionTrigger>
          <AccordionContent className="jq-more-panel">
            <div className="jq-reasons">
              {content.reasons.map((item, index) => (
                <article key={item.title}>
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="jq-specs">
              {content.specs.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>
                    {item.text.split("\n").map((line, index) => (
                      <span className="spec-line" key={`${item.title}-${index}`}>
                        {line}
                      </span>
                    ))}
                  </p>
                </article>
              ))}
            </div>
            <div className="jq-fit">
              {content.fit.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="making" className="jq-more-item">
          <AccordionTrigger className="jq-more-trigger">
            <span>02</span>
            На изделии и в производстве
          </AccordionTrigger>
          <AccordionContent className="jq-more-panel">
            <p className="jq-more-lead">{content.onProductIntro}</p>
            <div className="section-photo">
              <PhotoFrame
                src={onProductPhoto?.src}
                alt={onProductPhoto?.alt ?? content.onProductTitle}
                width={1200}
                height={900}
                sizes="(max-width: 700px) 90vw, 720px"
                cover
              />
            </div>
            <div className="jq-fit">
              {content.onProduct.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="jq-more-dark">
              <div className="jq-steps">
                {content.steps.map(([title, text], index) => (
                  <article key={title}>
                    <span>0{index + 1}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="terms" className="jq-more-item">
          <AccordionTrigger className="jq-more-trigger">
            <span>03</span>
            Условия, проверка и комплект
          </AccordionTrigger>
          <AccordionContent className="jq-more-panel">
            <div className="jq-more-dark">
              <div className="jq-term-grid">
                {content.terms.map((item) => (
                  <article key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </article>
                ))}
              </div>
            </div>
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
              {related.map((item, index) => {
                if (!item) return null;
                let image = item.image;
                if (seen.has(photoKey(image))) {
                  const alt = `/images/${item.slug}/g5.jpg`;
                  image = seen.has(photoKey(alt)) ? image : alt;
                }
                if (seen.has(photoKey(image)) && image === item.image) return null;
                seen.add(photoKey(image));
                return <ProductCard key={item.slug} product={item} index={index} image={image} order={false} />;
              })}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="faq" className="jq-more-item">
          <AccordionTrigger className="jq-more-trigger">
            <span>04</span>
            Вопросы и ответы
          </AccordionTrigger>
          <AccordionContent className="jq-more-panel">
            <div className="jq-more-faq">
              {content.faq.map((item) => (
                <article key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </article>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
