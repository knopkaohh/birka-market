import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GoldEnd } from "@/components/gold-end";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { MaterialDetails } from "@/components/material-details";
import { MaterialIntro, MaterialNotes, MaterialProcess, MaterialReference } from "@/components/material-story";
import { YandexReviews } from "@/components/yandex-reviews";
import DriftWall from "@/components/fx/DriftWall";
import { MaterialPhotos } from "@/components/material-photos";
import { PhotoFrame } from "@/components/photo-frame";
import type { LandingContent, QuotePrefill } from "@/lib/landings/types";
import { quoteComment, quoteQuantity } from "@/lib/landings/types";
import { importedPhotos } from "@/lib/imported-photos";
import { photoKey } from "@/lib/photo-id";
import { takeUniquePhoto, usablePhoto } from "@/lib/photos";
import { MaterialCatalog } from "@/components/material-catalog";
import { WebsiteBand } from "@/components/website-band";
import { SeasonNote } from "@/components/season-note";
import { VolumePrices } from "@/components/volume-prices";
import { landingJsonLd } from "@/lib/seo";
import { isBirkiCategory } from "@/lib/birki-pages";
import { getCategory, getProduct, isSalesHit } from "@/lib/site";

function heroProof(item: { value: string; label: string }, showRunProof = false) {
  if (showRunProof) return item;
  const aboutRun = /^от\s/i.test(item.value) && /шт|тираж|макет|запуск|набор|издел/i.test(item.label);
  return aboutRun ? { value: "Скидки", label: "при больших тиражах" } : item;
}

function heroEyebrow(eyebrow: string) {
  const next = eyebrow
    .replace(/тираж от\s+[^•·|,]+/gi, "Скидки при больших тиражах")
    .replace(/\s*[•·]\s*[•·]\s*/g, " • ")
    .replace(/^[\s•·]+|[\s•·]+$/g, "")
    .trim();
  return next || "Скидки при больших тиражах";
}

function specRows(
  specs: { title: string; text: string }[],
  minQty: number,
  leadTime: string,
) {
  const rows = [...specs];
  const titles = rows.map((item) => item.title.toLowerCase()).join(" ");
  if (!/тира[жш]|запуск/.test(titles)) {
    rows.push({ title: "Минимальный тираж", text: `от ${minQty} шт.` });
  }
  if (!/срок/.test(titles)) {
    rows.push({ title: "Срок", text: leadTime });
  }
  return rows;
}

export function ProductLanding({
  content,
  variant,
  quote,
}: {
  content: LandingContent;
  variant?: string;
  quote?: QuotePrefill;
}) {
  const product = getProduct(content.slug);
  if (!product) return null;
  const category = getCategory(product.category);
  const path = `/${content.slug}`;
  const selectedVariant = variant ?? content.variants[0]?.id;
  const formKey = [selectedVariant, quote?.qty, quote?.size, quote?.spec, quote?.price].filter(Boolean).join("-");
  const prefillComment = quote ? quoteComment(quote) : "";
  const live = (importedPhotos[content.slug] ?? []).filter((item) => usablePhoto(item.src));
  const usedPhotos = new Set<string>();
  const heroFromLive = Boolean(live[0]?.src);
  const heroPhoto = live[0]?.src ?? takeUniquePhoto(content.hero[0], usedPhotos);
  const heroAlt = heroFromLive ? `${product.name}, пример с производства` : content.heroAlts[0];
  if (live[0]) usedPhotos.add(photoKey(live[0].src));
  const galleryPhotos = live.length
    ? live.map((item, index) => ({
        src: item.src,
        alt: item.alt ?? `${product.name}, пример с производства ${index + 1}`,
        title: product.shortName,
      }))
    : content.gallery
        .filter((item) => usablePhoto(item.src))
        .map((item) => ({
          src: item.src,
          alt: item.alt,
          title: product.shortName,
          subtitle: item.alt,
        }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd(content, product)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: content.faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
      <section className="jq-hero">
        <div className="jq-hero-copy">
          <Breadcrumbs
            items={
              isBirkiCategory(product.category)
                ? [{ href: "/birki", label: "Бирки" }, { label: product.shortName }]
                : [
                    { href: "/katalog", label: "Продукция" },
                    { href: `/katalog/${product.category}`, label: category?.name ?? "Категория" },
                    { label: product.shortName },
                  ]
            }
          />
          <span className="eyebrow">
            <span />
            {content.showRunProof ? content.eyebrow : heroEyebrow(content.eyebrow)}
          </span>
          <h1>
            <GoldEnd text={content.title} />
          </h1>
          {content.showRunProof ? (
            <div className="hero-proof hero-proof-lead">
              {content.proof.map((item) => (
                <div key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          ) : null}
          {content.heroText?.length ? (
            content.heroText.map((paragraph) => (
              <p className="jq-material-line" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))
          ) : (
            <p className="jq-material-line">{product.summary}</p>
          )}
          <div className="hero-actions">
            <a className="primary-cta" href="#calc">
              Рассчитать заказ
              <ArrowRight size={19} />
            </a>
            <a className="ghost-cta" href="#variants">
              Подобрать вариант
            </a>
          </div>
          {content.showRunProof ? null : (
            <div className="hero-proof">
              {content.proof.map((item) => {
                const proof = heroProof(item);
                return (
                  <div key={item.label}>
                    <strong>{proof.value}</strong>
                    <span>{proof.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="jq-hero-visual">
          {isSalesHit(product.slug) ? <span className="jq-hit">Хит продаж</span> : null}
          {galleryPhotos.length ? (
            <DriftWall
              className="jq-hero-wall"
              ariaLabel={`Фото работ: ${product.shortName}`}
              items={galleryPhotos.map((item) => ({
                image: item.src,
                title: item.alt || product.shortName,
              }))}
              columns={3}
              tileWidth={300}
              tileHeight={276}
              gap={18}
              tilt={-1}
              turn={-1}
              perspective={1200}
              depth={120}
              speed={36}
              direction="up"
              variance={0.45}
              parallax={0.6}
              lift={64}
              fade={0.06}
              dim={1}
              overlayColor="#fffdf8"
              overlayOpacity={0}
              radius={17}
              roll={0}
              pauseOnHover={false}
              grayscale={false}
            />
          ) : (
            <PhotoFrame
              src={heroPhoto}
              alt={heroAlt}
              width={1400}
              height={1600}
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
              cover
            />
          )}
        </div>
      </section>

      <MaterialIntro content={content} />

      {content.technology?.length ? (
        <section className="jq-section" id="technology">
          <div className="jq-heading">
            <span className="section-number">ТЕХНОЛОГИЯ</span>
            <h2>
              <GoldEnd text={content.technologyTitle ?? "Особенности производства"} />
            </h2>
          </div>
          <div className="material-about">
            {content.technology.map((paragraph) => (
              <p key={paragraph.slice(0, 28)}>{paragraph}</p>
            ))}
          </div>
        </section>
      ) : null}

      <section className="jq-section" id="variants">
        <div className="jq-heading">
          <span className="section-number">{content.variantLabel}</span>
          <h2>
            <GoldEnd text={content.variantTitle} />
          </h2>
          <p>{content.variantIntro}</p>
        </div>
        <div className="jq-variants">
          {content.variants.map((item, index) => (
            <Link
              href={item.href ?? `${path}?variant=${item.id}#calc`}
              prefetch={false}
              className={`jq-variant is-${item.tone}`}
              key={item.id}
            >
              <span className="jq-variant-mark">{String(index + 1).padStart(2, "0")}</span>
              <span className="jq-variant-fold">{item.fold}</span>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="jq-section" id="works">
        <div className="jq-heading">
          <span className="section-number">РАБОТЫ</span>
          <h2>
            <GoldEnd text={content.galleryTitle} />
          </h2>
          <p>{content.galleryIntro}</p>
        </div>
        <MaterialPhotos items={galleryPhotos} />
      </section>

      <section className="jq-section" id="orientir">
        <div className="jq-heading">
          <span className="section-number">РАСЧЁТ</span>
          <h2>
            <GoldEnd text={content.quotesTitle} />
          </h2>
          <p>{content.quotesIntro}</p>
        </div>
        <div className="jq-spec-grid">
          {specRows(content.specs, product.minQty, product.leadTime).map((item) => (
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
        {content.minOrder ? <p className="jq-price-note">{content.minOrder}</p> : null}
        <VolumePrices quotes={content.quotes} />
        <SeasonNote />
        {(content.quoteGroups ?? [{ title: "", unit: content.quoteUnit, quotes: content.quotes }]).map((group) => (
          <div key={group.title || "quotes"}>
            {group.title ? <h3 className="jq-quote-group">{group.title}</h3> : null}
            <div className="jq-quotes">
          {group.quotes.map((item) => (
            <article className="jq-quote" key={`${group.title}-${item.qty}-${item.size}-${item.spec}`}>
              <strong>{item.price}</strong>
              <span className="jq-quote-unit">{item.unit ?? group.unit ?? content.quoteUnit ?? "за штуку"}</span>
              <dl>
                <div>
                  <dt>Тираж</dt>
                  <dd>{item.qty}</dd>
                </div>
                <div>
                  <dt>Размер</dt>
                  <dd>{item.size}</dd>
                </div>
                <div>
                  <dt>Параметр</dt>
                  <dd>{item.spec}</dd>
                </div>
                <div>
                  <dt>Срок</dt>
                  <dd>{item.time}</dd>
                </div>
              </dl>
            </article>
          ))}
            </div>
          </div>
        ))}
        <p className="jq-price-note">
          Цифры — ориентир, точный расчёт готовит менеджер. Если файла нет, макет делает наш дизайнер: цена зависит от
          сложности. При заказе от 5 000 шт. за тираж макет бесплатный.
        </p>
      </section>

      <MaterialCatalog slug={content.slug} title={content.catalogTitle} />

      <MaterialProcess content={content} />

      <CalculatorBlock
        key={formKey || "default"}
        defaultProduct={content.slug}
        defaultComment={prefillComment}
        defaultQuantity={quote?.qty ? quoteQuantity(quote.qty) : undefined}
        defaultVariant={selectedVariant}
        variants={content.variants.map((item) => ({ id: item.id, name: item.name }))}
        title={content.calcHeading ?? "Расчёт\nзаказа"}
      />

      <YandexReviews />

      <MaterialNotes content={content} />

      <MaterialReference content={content} />

      <MaterialDetails content={content} />
      {product.category === "vshivnye-birki" ||
      product.category === "navesnye-birki" ||
      product.category === "upakovka" ? null : (
        <WebsiteBand />
      )}
    </>
  );
}
