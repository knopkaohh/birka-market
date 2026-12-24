import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { BrandRun } from "@/components/brand-run";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { LabelGuide } from "@/components/label-guide";
import { YandexReviews } from "@/components/yandex-reviews";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { birkiFaq, birkiOrderExamples, birkiPriceRows } from "@/lib/birki-pages";
import { catalogHref } from "@/lib/catalog";
import { colorRules, folds, materials, qtyRules } from "@/lib/guide";
import { company, faqItems, getProduct, products } from "@/lib/site";

const labelMaterials = products.filter(
  (item) => item.category === "vshivnye-birki" || item.category === "navesnye-birki",
);

export function ChooseGuide({ mode = "guide" }: { mode?: "guide" | "birki" }) {
  const birki = mode === "birki";
  const guideFaq = birki ? birkiFaq : faqItems.slice(0, 6);
  const priceRows = birki ? birkiPriceRows() : [];
  const priceGroups = priceRows.reduce<{ slug: string; name: string; rows: typeof priceRows }[]>((groups, row) => {
    const current = groups[groups.length - 1];
    if (current?.slug === row.slug) current.rows.push(row);
    else groups.push({ slug: row.slug, name: row.name, rows: [row] });
    return groups;
  }, []);
  const orderExamples = birki ? birkiOrderExamples() : [];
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
                  Изготавливаем вшивные и навесные бирки для одежды, обуви и аксессуаров по вашему макету. Собственное
                  производство в Москве. Работаем с брендами одежды, дизайнерами, ателье и швейными предприятиями.
                </p>
                <p>
                  Производим жаккардовые, сатиновые, хлопковые, нейлоновые, силиконовые и картонные бирки. Поможем
                  подобрать материал, размер и способ нанесения логотипа.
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

        <div className={birki ? "guide-kit audience-steps" : "guide-kit"}>
          <article id="brend">
            <span>01</span>
            <h2>
              {birki ? (
                <>
                  Брендовые бирки <em>с логотипом</em>
                </>
              ) : (
                <>
                  Брендовая <em>бирка</em>
                </>
              )}
            </h2>
            <p>
              Это лицо бренда. Обычно её ставят на горловину или на флаг изделия. Чаще выбирают жаккард, иногда сатин или
              силикон. Такие знаки относятся к{" "}
              <Link href="/katalog/vshivnye-birki">вшивным биркам</Link>.
            </p>
          </article>
          <article id="sostav">
            <span>02</span>
            <h2>
              {birki ? (
                <>
                  Вшивные этикетки с составом <em>и правилами ухода</em>
                </>
              ) : (
                <>
                  Состав и <em>уход</em>
                </>
              )}
            </h2>
            <p>
              Здесь состав ткани и правила ухода. Почти всегда сатин или нейлон, один цвет и боковой шов. Это{" "}
              <Link href="/katalog/vshivnye-birki">вшивные бирки</Link> для одежды.
            </p>
          </article>
          <article id="naves">
            <span>03</span>
            <h2>
              {birki ? (
                <>
                  Навесные бирки <em>для одежды</em>
                </>
              ) : (
                <>
                  Навесная бирка, если <em>нужна</em>
                </>
              )}
            </h2>
            <p>
              Картон или калька снаружи изделия.{" "}
              <Link href="/katalog/navesnye-birki">Навесная бирка</Link> не заменяет{" "}
              <Link href="/katalog/vshivnye-birki">вшивную</Link>: это первое впечатление в зале.
            </p>
          </article>
        </div>

        <LabelGuide birki={birki} />

        {birki ? (
          <>
            <section className="guide-section" aria-labelledby="birki-ship-title">
              <div className="jq-heading">
                <span className="section-number">ПОЛУЧЕНИЕ</span>
                <h2 id="birki-ship-title">
                  Доставка, оплата <em>и документы</em>
                </h2>
                <p>
                  Готовый тираж можно забрать самим или отправить по России. Для юрлиц готовим счёт и договор, реквизиты
                  открыты на странице документов.
                </p>
              </div>
              <div className="birki-ship">
                <article>
                  <h3>Самовывоз</h3>
                  <p>
                    {company.address}. {company.hours}. После готовности придёт SMS.
                  </p>
                </article>
                <article>
                  <h3>Доставка по России</h3>
                  <p>
                    СДЭК, Почта России и Яндекс Доставка, в том числе в пункты выдачи. После отгрузки присылаем
                    трек-номер. Подробнее — на странице <Link href="/dostavka">доставки</Link>.
                  </p>
                </article>
                <article>
                  <h3>Оплата</h3>
                  <p>
                    Работаем с юридическими и физическими лицами. Для юрлиц — расчётный счёт без НДС, для оперативной
                    оплаты — электронный платёж. Условия — на странице <Link href="/oplata">оплаты</Link>.
                  </p>
                </article>
                <article>
                  <h3>Документы для юрлиц</h3>
                  <p>
                    Счёт и договор сверяют по реквизитам: {company.legal}, ИНН {company.inn}, ОГРНИП {company.ogrnip}.
                    Реквизиты — на странице <Link href="/dokumenty">документов</Link>.
                  </p>
                </article>
              </div>
            </section>

            <section className="guide-section" aria-labelledby="birki-order-title">
              <div className="jq-heading">
                <span className="section-number">ЗАКАЗ</span>
                <h2 id="birki-order-title">
                  Как проходит <em>заказ</em>
                </h2>
              </div>
              <ol className="birki-order">
                <li>
                  <span>01</span>
                  <h3>Заявка</h3>
                  <p>Оставляете телефон и задачу. Менеджер собирает комплект: материал, сгиб, цвета и тираж.</p>
                </li>
                <li>
                  <span>02</span>
                  <h3>Макет</h3>
                  <p>Присылаете файл. Если готового макета нет, его делает дизайнер. Файл сверяем до станка.</p>
                </li>
                <li>
                  <span>03</span>
                  <h3>Образец</h3>
                  <p>По желанию печатаем образец до основного тиража, чтобы проверить посадку на изделии.</p>
                </li>
                <li>
                  <span>04</span>
                  <h3>Производство</h3>
                  <p>Тираж запускаем после вашего подтверждения макета, материала и срока.</p>
                </li>
                <li>
                  <span>05</span>
                  <h3>Получение</h3>
                  <p>Готовый заказ забираете самовывозом в Москве или получаете доставкой по России.</p>
                </li>
              </ol>
            </section>

            <section className="guide-section" aria-labelledby="birki-mark-title">
              <div className="jq-heading">
                <span className="section-number">МАРКИРОВКА</span>
                <h2 id="birki-mark-title">
                  Что указать <em>на бирке</em>
                </h2>
                <p>
                  На вшивной бирке обычно стоят бренд, состав ткани, размер, символы ухода и производитель. Для карточки
                  на маркетплейсе эти строки должны совпадать с описанием товара.
                </p>
                <p>
                  Комплект для карточки — на странице{" "}
                  <Link href="/wildberries">для селлеров Wildberries и Ozon</Link>. Что ставить на вещь и на фото,
                  разобрано в статье{" "}
                  <Link href="/stati/birki-dlya-wildberries-i-ozon">Бирки для Wildberries и Ozon</Link>.
                </p>
              </div>
            </section>
          </>
        ) : null}

        <section className="guide-section" aria-labelledby="guide-table-title">
          <div className="jq-heading">
            <span className="section-number">СВОДКА</span>
            <h2 id="guide-table-title">
              {birki ? (
                <>
                  Цены и сроки <em>изготовления бирок</em>
                </>
              ) : (
                <>
                  Материалы, тираж <em>и срок</em>
                </>
              )}
            </h2>
          </div>
          {birki ? (
            <div className="birki-price-frame">
              <p className="birki-price-note">
                Все суммы ниже примерные. Актуальную цену уточняйте у менеджера: она зависит от размера, цветов и сгиба.
                У вшивных бирок указана стоимость тиража, у навесных — цена за единицу. Чем больше тираж, тем выгоднее цена
                за штуку. Оставьте заявку, и с вами сразу свяжутся.
              </p>
              <div className="birki-price-groups">
                {priceGroups.map((group) => (
                  <article key={group.slug}>
                    <h3>
                      <Link href={`/${group.slug}`}>{group.name}</Link>
                    </h3>
                    <ul>
                      {group.rows.map((row) => (
                        <li key={`${row.qty}-${row.size}-${row.spec}`}>
                          <p className="birki-price-sum">
                            <strong>{row.price}</strong>
                            <span>{row.unit}</span>
                          </p>
                          <p>
                            {row.qty}, {row.size}
                          </p>
                          <p>{row.spec}</p>
                          <em>{row.time}</em>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <div className="birki-price-squares">
                {priceGroups.map((group) => (
                  <Link key={group.slug} href={`/${group.slug}`} className="birki-price-square">
                    <strong>{group.name}</strong>
                    <em>
                      {group.rows.every((row) => row.unit === group.rows[0]?.unit)
                        ? group.rows[0]?.unit
                        : "тираж и шт."}
                    </em>
                    {group.rows.map((row) => (
                      <span key={`${row.qty}-${row.size}-${row.spec}`}>
                        <b>{row.price}</b>
                        <i>{row.qty}</i>
                      </span>
                    ))}
                  </Link>
                ))}
              </div>
              <div className="birki-price-foot">
                <p>Оставьте заявку — менеджер назовёт актуальную стоимость и сразу свяжется с вами.</p>
                <Link className="primary-cta" href="#calc">
                  Оставить заявку
                  <ArrowDownRight size={18} />
                </Link>
              </div>
            </div>
          ) : (
            <table className="jq-tech-table">
              <caption>Ориентир с карточек материалов. Срок и назначение зависят от материала.</caption>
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
          )}
        </section>

        <section className="guide-section" aria-labelledby="guide-faq-title">
          <div className="jq-heading">
            <span className="section-number">ВОПРОСЫ</span>
            <h2 id="guide-faq-title">
              {birki ? (
                <>
                  Частые вопросы <em>об изготовлении бирок</em>
                </>
              ) : (
                <>
                  Коротко <em>перед заявкой</em>
                </>
              )}
            </h2>
          </div>
          <Accordion className={birki ? "faq-list audience-faq birki-faq" : "faq-list"} keepMounted={birki}>
            {guideFaq.map((item, index) => (
              <AccordionItem value={`guide-${index}`} key={item.q} className="faq-item">
                <AccordionTrigger className="faq-trigger">
                  <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="faq-q">{item.q}</span>
                </AccordionTrigger>
                <AccordionContent className="faq-content">
                  <p>{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="guide-section" aria-labelledby="guide-materials-title">
          <div className="jq-heading">
            <span className="section-number">МАТЕРИАЛЫ</span>
            <h2 id="guide-materials-title">
              {birki ? (
                <>
                  Виды и материалы <em>бирок для одежды</em>
                </>
              ) : (
                <>
                  Какой материал выбрать <em>и зачем</em>
                </>
              )}
            </h2>
            <p>
              Преимущество каждого материала — не «красивое слово», а задача. Если задача не совпадает, бирка будет
              либо колоться, либо выглядеть дешевле изделия.
              {birki ? (
                <>
                  {" "}
                  Чем отличаются ленты, разобрано в статье{" "}
                  <Link href="/stati/zhakkard-satin-hlopok-neylon">Жаккард, сатин, хлопок и нейлон</Link>.
                </>
              ) : null}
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

        {birki ? (
          <section className="guide-section" aria-labelledby="birki-care-title">
            <div className="jq-heading">
              <span className="section-number">УХОД</span>
              <h2 id="birki-care-title">
                Уход за бирками: температура стирки <em>и срок службы</em>
              </h2>
              <p>
                Бирки переносят разное число стирок в зависимости от материала. Ниже — рекомендации по уходу, чтобы
                бирка служила как можно дольше.
              </p>
            </div>
            <div className="birki-care">
              <article>
                <h3>Жаккардовые бирки</h3>
                <p>
                  Рисунок выткан прямо в структуру ткани, поэтому не выцветает и не смывается. Бирка выдерживает более
                  200 циклов стирки и переживает само изделие, на котором висит.
                </p>
              </article>
              <article>
                <h3>Сатиновые бирки</h3>
                <p>
                  Оптимальная температура стирки — 40–60 °C. Бирки печатаются термотрансферным способом, поэтому печать
                  держится прочно: сатиновая бирка выдерживает 50 и более стирок. Гладить изделие с биркой нужно только с
                  изнанки или через ткань, чтобы не повредить надпись.
                </p>
              </article>
              <article>
                <h3>Силиконовые бирки</h3>
                <p>
                  Стирать при 30–40 °C. На силиконе используется термотрансферная печать. При спокойной стирке надпись
                  обычно сохраняется, но стойкость зависит от режима и от того, как часто бирка трётся. Силикон нельзя
                  отбеливать, замачивать, гладить и отпаривать.
                </p>
              </article>
              <article>
                <h3>Хлопковые бирки</h3>
                <p>
                  Безопасная температура — 40–60 °C. На хлопке применяется ротационная печать: краска проникает глубже в
                  волокно, поэтому печать держится дольше среднего — бирка выдерживает порядка 30–50 стирок. Хлопковые
                  бирки не предназначены для промышленной стирки: край ткани может осыпаться.
                </p>
              </article>
              <article>
                <h3>Нейлоновые бирки</h3>
                <p>
                  Самый стойкий вариант из печатных: выдерживают более 50 стирок и переносят температуру до 60–80 °C.
                  Нейлон не боится щёлочи, поэтому это стандартный выбор для спецодежды и одежды, которую стирают часто и
                  жёстко.
                </p>
              </article>
              <article>
                <h3>Светоотражающие бирки</h3>
                <p>
                  Стирать при температуре до 40 °C, в среднем выдерживают 20–30 циклов. Отражающий слой чувствителен к
                  трению и агрессивной химии, поэтому стирать изделие лучше наизнанку и без отбеливателя.
                </p>
              </article>
              <article>
                <h3>Бирки из картона и кальки</h3>
                <p>
                  Это навесные бирки — их снимают перед стиркой. Вода размачивает и деформирует материал, поэтому таких
                  бирок правило стирки не касается: просто уберите их до машинной стирки и храните в сухом месте.
                </p>
              </article>
            </div>
          </section>
        ) : null}

        <section className="guide-section" aria-labelledby="guide-folds-title">
          <div className="jq-heading">
            <span className="section-number">ВИД И ПОДГИБКА</span>
            <h2 id="guide-folds-title">
              {birki ? (
                <>
                  Варианты сгиба <em>вшивных бирок</em>
                </>
              ) : (
                <>
                  Какой сгиб поставить <em>в изделие</em>
                </>
              )}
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
              {birki ? (
                <>
                  Цвета и способы <em>нанесения логотипа</em>
                </>
              ) : (
                <>
                  Сколько цветов <em>закладывать</em>
                </>
              )}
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
              {birki ? (
                <>
                  Минимальные тиражи <em>и оптовые заказы</em>
                </>
              ) : (
                <>
                  Сколько штук <em>заказывать</em>
                </>
              )}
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

        {birki ? null : (
          <>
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
          </>
        )}
        {birki ? (
          <>
          <section className="guide-section" id="raboty" aria-labelledby="birki-orders-title">
            <div className="jq-heading">
              <span className="section-number">РАБОТЫ</span>
              <h2 id="birki-orders-title">
                Примеры изготовленных бирок <em>с логотипом</em>
              </h2>
              <p>Заказы из каталога: тираж и характеристики каждой бирки указаны в карточке примера.</p>
            </div>
            <div className="cases-grid">
              {orderExamples.map(({ item, run }) => {
                const href = catalogHref(item);
                const material = getProduct(item.material);
                const facts = item.characteristics.map((fact) => `${fact.title}: ${fact.value}`).join(". ");
                return (
                  <article key={item.uid} className="case-card">
                    <Link href={href} className="case-photo">
                      <Image
                        src={item.image}
                        alt={item.alt ?? item.title}
                        fill
                        sizes="(max-width: 700px) 90vw, 33vw"
                      />
                    </Link>
                    <div className="case-copy">
                      <span>{material?.shortName ?? item.material}</span>
                      <h3>
                        <Link href={href}>{item.description.replace(/\s*[-–]\s*\d[\d\s]*шт\.?\s*$/i, "")}</Link>
                      </h3>
                      <p>
                        Тираж {run.replace(/\.$/, "")}. {facts}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          </>
        ) : null}
        <YandexReviews />
      </div>
      <CalculatorBlock
        title={birki ? "Рассчитать стоимость\nизготовления бирок" : "Расчёт\nкомплекта"}
        lead="Оставьте телефон. Менеджер соберёт комплект: материал, сгиб, цвета и тираж."
      />
    </>
  );
}
