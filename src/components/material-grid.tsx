import Link from "next/link";
import { PhotoFrame } from "@/components/photo-frame";
import { getProduct } from "@/lib/site";

const hits = [
  ["jacquard", "Жаккард"],
  ["satin", "Сатин"],
  ["silikon", "Силикон"],
  ["neylon", "Нейлон"],
  ["birki-karton", "Картон"],
  ["zip-pack", "ZIP-пакеты"],
] as const;

/** Главные материалы сеткой, без кольца. */
export function MaterialGrid() {
  const items = hits.flatMap(([slug, title]) => {
    const product = getProduct(slug);
    return product ? [{ product, title }] : [];
  });

  return (
    <section className="section materials-section" id="materials">
      <div className="materials-heading">
        <h2>
          Наши <em>материалы</em>
        </h2>
        <p>Шесть позиций, с которых чаще всего начинают заказ.</p>
      </div>
      <div className="hit-grid">
        {items.map(({ product, title }) => (
          <Link key={product.slug} className="hit-card" href={`/${product.slug}`}>
            <span className="hit-photo">
              <PhotoFrame
                src={product.image}
                alt={product.name}
                width={900}
                height={700}
                sizes="(max-width: 700px) 50vw, 33vw"
                cover
              />
              <em>Хит продаж</em>
            </span>
            <strong>{title}</strong>
            <span>{product.leadTime}</span>
          </Link>
        ))}
      </div>
      <Link className="text-link materials-all" href="/katalog">
        Вся продукция
      </Link>
    </section>
  );
}
