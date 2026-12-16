import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProduct } from "@/lib/site";

export function OfferCards({
  items,
}: {
  items: { href: string; image: string; alt: string; kicker: string; title: string; text: string }[];
}) {
  return (
    <div className={`cases-grid${items.length === 2 ? " is-pair" : ""}`}>
      {items.map((item) => (
        <article className="case-card" key={item.href + item.title}>
          <Link href={item.href} className="case-photo">
            <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
          </Link>
          <div className="case-copy">
            <span>{item.kicker}</span>
            <h3>
              <Link href={item.href}>{item.title}</Link>
            </h3>
            <p>{item.text}</p>
            <Link href={item.href} className="case-cta">
              Смотреть материал
              <ArrowRight size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function LabelMaterials({
  lines,
}: {
  lines: { slug: string; line: string }[];
}) {
  return (
    <div className="guide-materials">
      {lines.map(({ slug, line }) => {
        const product = getProduct(slug);
        if (!product) return null;
        return (
          <article key={slug}>
            <Link href={`/${product.slug}`} className="guide-material-photo">
              <Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 100vw, 180px" />
            </Link>
            <div>
              <h3>
                <Link href={`/${product.slug}`}>{product.shortName}</Link>
              </h3>
              <p className="guide-advantage">{line}</p>
              <ul>
                <li>от {product.minQty} шт.</li>
                <li>{product.leadTime}</li>
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function MaterialChoices({
  groups,
}: {
  groups: { eyebrow: string; title: string; titleEm: string; slugs: string[] }[];
}) {
  return (
    <>
      {groups.map((group) => {
        const items = group.slugs.flatMap((slug) => {
          const product = getProduct(slug);
          if (!product) return [];
          return [
            {
              href: `/${product.slug}`,
              image: product.image,
              alt: product.name,
              kicker: `от ${product.minQty} шт.`,
              title: product.shortName,
              text: product.leadTime,
            },
          ];
        });
        if (!items.length) return null;
        return (
          <section className="guide-section" key={group.eyebrow}>
            <div className="jq-heading">
              <span className="section-number">{group.eyebrow}</span>
              <h2>
                {group.title} <em>{group.titleEm}</em>
              </h2>
            </div>
            <OfferCards items={items} />
          </section>
        );
      })}
    </>
  );
}
