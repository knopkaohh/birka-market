import type { Metadata } from "next";
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { faqItems } from "@/lib/site";

function renderFaqAnswer(item: (typeof faqItems)[number]) {
  if (!item.link) return item.a;
  const at = item.a.indexOf(item.link.phrase);
  if (at < 0) return item.a;
  return (
    <>
      {item.a.slice(0, at)}
      <Link href={item.link.href}>{item.link.phrase}</Link>
      {item.a.slice(at + item.link.phrase.length)}
    </>
  );
}

export const metadata: Metadata = {
  title: "Вопросы о бирках на заказ: тираж от 50 шт. и сроки",
  description:
    "Тираж, макет и сроки бирок от производителя в Москве. От 50 шт., срок от 2 дней. Цена по размеру и тиражу. Печать оптом, доставка по России.",
  alternates: { canonical: "https://birka-market.ru/faq" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="inner-page faq-page">
        <div className="inner-hero">
          <Breadcrumbs items={[{ label: "FAQ" }]} />
          <span className="section-number">ВОПРОСЫ</span>
          <h1>
            Вопросы <em>и ответы</em>
          </h1>
          <p>Тираж, макет, сроки, оплата, опт и доставка. Не нашли ответ — оставьте заявку, разберём за 10 минут.</p>
        </div>
        <Accordion className="faq-list audience-faq">
          {faqItems.map((item, index) => (
            <AccordionItem value={`item-${index}`} key={item.q} className="faq-item">
              <AccordionTrigger className="faq-trigger">
                <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="faq-q">{item.q}</span>
              </AccordionTrigger>
              <AccordionContent className="faq-content">{renderFaqAnswer(item)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <CalculatorBlock />
    </>
  );
}
