import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { BrandRun } from "@/components/brand-run";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { CasesSection } from "@/components/cases-section";
import { LabelGuide } from "@/components/label-guide";
import { YandexReviews } from "@/components/yandex-reviews";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { colorRules, folds, materials, qtyRules } from "@/lib/guide";
import { company, faqItems, products } from "@/lib/site";

const labelMaterials = products.filter(
  (item) => item.category === "vshivnye-birki" || item.category === "navesnye-birki",
);

export function ChooseGuide({ mode = "guide" }: { mode?: "guide" | "birki" }) {
  const guideFaq = faqItems.slice(0, 6);
  const birki = mode === "birki";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guideFaq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="inner-page">
        <div className={birki ? "inner-hero birki-hero" : "inner-hero"}>
          <div>
            <Breadcrumbs items={[{ label: birki ? "Бирки" : "Как выбрать" }]} />
            <span className="section-number">{birki ? "БИРКИ" : "КАК ВЫБРАТЬ"}</span>
            <h1>
              {birki ? (
                <>
                  Бирки для одежды <em>на заказ</em>
                </>
              ) : (
                <>
                  Как выбрать <br />
                  <em>бирки для одежды</em>
                </>
              )}
            </h1>
            {birki ? (
              <>
                <p>
                  Печатаем и ткём бирки по вашему макету: для одежды, обуви и сумок. Своё производство в Москве, один
                  менеджер на весь комплект.
                </p>
                <ul className="birki-facts">
                  <li>
                    <strong>Опт выгоднее</strong>
                    <span>чем больше тираж, тем ниже цена</span>
                  </li>
                  <li>
                    <strong>Москва</strong>
                    <span>своё производство</span>
                  </li>
                  <li>
                    <strong>10+ лет</strong>
                    <span>шьём и печатаем маркировку</span>
                  </li>
                  <li>
                    <strong>{company.replyIn}</strong>
                    <span>на расчёт комплекта</span>
                  </li>
                </ul>
                <div className="birki-actions">
                  <Link className="primary-cta" href="#calc">
                    Рассчитать комплект
                    <ArrowDownRight size={18} />
                  </Link>
                  <Link className="ghost-cta" href="#raboty">
                    Примеры работ
                  </Link>
                </div>
                <nav className="birki-materials" aria-label="Материалы бирок">
                  {labelMaterials.map((item) => (
                    <Link key={item.slug} href={`/${item.slug}`} className="birki-material">
                      <span className="birki-material-photo">
                        <Image src={item.image} alt="" fill sizes="88px" />
                      </span>
                      {item.shortName}
                    </Link>
                  ))}
                </nav>
              </>
            ) : (
              <p>
                Обычно нужен комплект: фирменная бирка и составник. Ниже три коротких вопроса, затем материалы, сгибы, цвета
                и тиражи. Если сомневаетесь, оставьте телефон — разберём за {company.replyIn}.
              </p>
            )}
          </div>
        </div>
        {birki ? <BrandRun /> : null}

        <div className="guide-kit">
          <article id="brend">
            <span>01</span>
            <h2>
              Брендовая <em>бирка</em>
            </h2>
            <p>Это лицо бренда. Обычно её ставят на горловину или на флаг изделия. Чаще выбирают жаккард, иногда сатин или силикон.</p>
          </article>
          <article id="sostav">
            <span>02</span>
            <h2>
              Состав и <em>уход</em>
            </h2>
            <p>Здесь состав ткани и правила ухода. Почти всегда сатин или нейлон, один цвет и боковой шов.</p>
          </article>
          <article id="naves">
            <span>03</span>
            <h2>
              Навес, если <em>нужен</em>
            </h2>
            <p>Картон или калька снаружи изделия. Навес не заменяет вшивную бирку: это первое впечатление в зале.</p>
          </article>
        </div>

        <LabelGuide />

        <section className="guide-section" aria-labelledby="guide-table-title">
          <div className="jq-heading">
            <span className="section-number">СВОДКА</span>
            <h2 id="guide-table-title">
              Материалы, тираж <em>и срок</em>
            </h2>
          </div>
          <table className="jq-tech-table">
            <caption>Ориентир с карточек материалов. Цена за штуку зависит от размера и цветов.</caption>
            <tbody>
              {materials.map((item) => (
                <tr key={item.slug}>
                  <th>
                    <Link href={`/${item.slug}`}>{item.name}</Link>
                  </th>
                  <td>
                    {item.minQty}, {item.time}. {item.bestFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="guide-section" aria-labelledby="guide-faq-title">
          <div className="jq-heading">
            <span className="section-number">ВОПРОСЫ</span>
            <h2 id="guide-faq-title">
              Коротко <em>перед заявкой</em>
            </h2>
          </div>
          <Accordion className="faq-list">
            {guideFaq.map((item, index) => (
              <AccordionItem value={`guide-${index}`} key={item.q} className="faq-item">
                <AccordionTrigger className="faq-trigger">
                  <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="faq-q">{item.q}</span>
                </AccordionTrigger>
                <AccordionContent className="faq-content">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="guide-section" aria-labelledby="guide-materials-title">
          <div className="jq-heading">
            <span className="section-number">МАТЕРИАЛЫ</span>
            <h2 id="guide-materials-title">
              Какой материал выбрать <em>и зачем</em>
            </h2>
            <p>
              Преимущество каждого материала — не «красивое слово», а задача. Если задача не совпадает, бирка будет
              либо колоться, либо выглядеть дешевле изделия.
            </p>
          </div>
          <div className="guide-materials">
            {materials.map((item) => (
              <article key={item.slug}>
                <Link href={`/${item.slug}`} className="guide-material-photo">
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 760px) 100vw, 25vw" />
                </Link>
                <div>
                  <h3>
                    <Link href={`/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p className="guide-advantage">{item.advantage}</p>
                  <p>
                    <strong>Когда брать.</strong> {item.bestFor}.
                  </p>
                  <p>
                    <strong>Когда не брать.</strong> {item.skip.replace(/^если /, "Если ")}.
                  </p>
                  <ul>
                    <li>{item.minQty}</li>
                    <li>{item.time}</li>
                    <li>{item.colors}</li>
                    <li>{item.folds}</li>
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="guide-section" aria-labelledby="guide-folds-title">
          <div className="jq-heading">
            <span className="section-number">ВИД И ПОДГИБКА</span>
            <h2 id="guide-folds-title">
              Какой сгиб поставить <em>в изделие</em>
            </h2>
            <p>
              Подгибка задаёт, как бирку возьмут на производстве. Верный сгиб сидит ровно: не торчит, не натирает и не
              закрывает размер.
            </p>
          </div>
          <div className="guide-folds">
            {folds.map((item, index) => (
              <article key={item.id}>
                <div className="guide-fold-mark" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <span>{item.fold}</span>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <em>{item.use}</em>
              </article>
            ))}
          </div>
        </section>

        <section className="guide-section guide-two" aria-labelledby="guide-colors-title">
          <div>
            <span className="section-number">ЦВЕТА</span>
            <h2 id="guide-colors-title">
              Сколько цветов <em>закладывать</em>
            </h2>
            <div className="guide-notes">
              {colorRules.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <span className="section-number">ТИРАЖ</span>
            <h2 id="guide-qty-title">
              Сколько штук <em>заказывать</em>
            </h2>
            <div className="guide-notes">
              {qtyRules.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <strong>{item.qty}</strong>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <p className="inner-note">
          Уже поняли материал? Откройте{" "}
          <Link href="/katalog/vshivnye-birki">вшивные бирки</Link> или сразу{" "}
          <Link href="/raschet">оставьте заявку</Link>.
          <span className="guide-note-link">
            <Link href="/jacquard">
              Жаккард
              <ArrowDownRight size={14} />
            </Link>
            <Link href="/satin">
              Сатин
              <ArrowDownRight size={14} />
            </Link>
            <Link href="/silikon">
              Силикон
              <ArrowDownRight size={14} />
            </Link>
          </span>
        </p>
        <p className="guide-handoff">
          Если после подбора всё ещё сомневаетесь — внизу форма: менеджер соберёт комплект за 10 минут.
        </p>
        {birki ? (
          <>
            <section className="guide-section" aria-labelledby="birki-company-title">
            <div className="jq-heading">
              <span className="section-number">КОМПАНИЯ</span>
              <h2 id="birki-company-title">
                Своё производство <em>в Москве</em>
              </h2>
              <p>
                Бирка Маркет больше 10 лет делает маркировку и упаковку на своём производстве в Москве. Один менеджер
                ведёт заказ целиком: бирки, состав, ярлыки, пакеты, фурнитура и мерч. {company.brands} брендов,{" "}
                {company.labels} бирок и этикеток, {company.kinds} видов продукции.
              </p>
            </div>
            <p className="inner-note">
              <Link href="/o-kompanii">Подробнее о компании</Link>
            </p>
          </section>
          <div id="raboty">
            <CasesSection eyebrow="РАБОТЫ" compact />
          </div>
          <div className="cases-grid">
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
          </div>
            <YandexReviews />
          </>
        ) : null}
      </div>
      <CalculatorBlock
        title={"Расчёт\nкомплекта"}
        lead="Оставьте телефон. Менеджер соберёт комплект: материал, сгиб, цвета и тираж."
      />
    </>
  );
}
