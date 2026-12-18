import Link from "next/link";
import { PhotoFrame } from "@/components/photo-frame";
import { catalogByMaterial, catalogHref, type CatalogItem } from "@/lib/catalog";

function strongExamples(items: CatalogItem[]) {
  const ranked = items
    .map((item) => {
      const description = item.description.trim();
      const hasRun = /\d/.test(description) && description !== item.title.trim();
      const detailed = description.length > item.title.trim().length + 12;
      const pictured = (item.images?.length ?? 0) > 1;
      return { item, score: (hasRun ? 2 : 0) + (detailed ? 1 : 0) + (pictured ? 2 : 0) };
    })
    .sort((a, b) => b.score - a.score);
  const strong = ranked.filter((entry) => entry.score >= 2).map((entry) => entry.item);
  return (strong.length >= 6 ? strong : ranked.filter((entry) => entry.score > 0).map((entry) => entry.item)).slice(0, 8);
}

export function catalogBlurb(item: CatalogItem) {
  if (item.description && item.description !== item.title) return item.description;
  const facts = item.characteristics.map((fact) => `${fact.title}: ${fact.value}`).join(". ");
  return facts || item.text || item.title;
}

export function MaterialCatalog({
  slug,
  except,
  title = "Каталог примеров",
  intro = "Готовые комплекты с производства: фото, описание и тираж.",
}: {
  slug: string;
  except?: string;
  title?: string;
  intro?: string;
}) {
  const items = strongExamples(catalogByMaterial(slug).filter((item) => item.path !== except));
  if (!items.length) return null;

  return (
    <section className="jq-section" id="katalog-primerov">
      <div className="jq-heading">
        <span className="section-number">КАТАЛОГ</span>
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>
      <div className="catalog-grid">
        {items.map((item) => (
          <article className="catalog-card" key={item.uid}>
            <Link href={catalogHref(item)} className="catalog-photo">
              <PhotoFrame
                src={item.image}
                alt={item.alt || item.title}
                width={900}
                height={900}
                sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw"
                cover
              />
            </Link>
            <div className="catalog-body">
              <h3>
                <Link href={catalogHref(item)}>{item.title}</Link>
              </h3>
              <p>{catalogBlurb(item)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
