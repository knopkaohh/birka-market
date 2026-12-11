"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CircularCarousel from "@/components/fx/CircularCarousel";
import { importedPhotos } from "@/lib/imported-photos";
import { categories, getProduct, productsByCategory } from "@/lib/site";

const hits = [
  ["jacquard", "Жаккард"],
  ["satin", "Сатин"],
  ["silikon", "Силикон"],
  ["neylon", "Нейлон"],
  ["birki-karton", "Картон"],
  ["zip-pack", "ZIP-пакеты"],
] as const;

const hitSlugs = new Set<string>(hits.map(([slug]) => slug));

const otherGroups = categories
  .filter((category) => category.slug !== "sajty")
  .map((category) => ({
    category,
    products: productsByCategory(category.slug).filter((product) => !hitSlugs.has(product.slug)),
  }))
  .filter((group) => group.products.length > 0);

/** Кольцо только из хитов: листается, перетаскивается и открывается по клику. */
export function MaterialGrid() {
  const router = useRouter();
  const [front, setFront] = useState(0);
  const materials = hits.flatMap(([slug]) => {
    const product = getProduct(slug);
    return product ? [product] : [];
  });
  const items = materials.map((product) => {
    const photo = importedPhotos[product.slug]?.[0];
    return {
      src: photo?.src ?? product.image,
      alt: product.name,
      title: product.shortName,
      subtitle: product.summary,
      badge: "Хит продаж",
    };
  });
  const current = materials[front] ?? materials[0];

  return (
    <section className="section materials-section" id="materials">
      <div className="materials-heading">
        <h2>
          Хиты <em>продаж</em>
        </h2>
        <p>В кольце то, что заказывают чаще всего. Остальные материалы рядом — каждый открывает свой раздел.</p>
      </div>
      <div className="materials-stage">
      <div className="materials-main">
      <div className="materials-carousel">
        <CircularCarousel
          items={items}
          preset="cylinder"
          intro="rise"
          cardWidth={320}
          aspectRatio={1}
          speed={7}
          captions={false}
          gap={68}
          pin="top"
          tilt={-5}
          curve={0.53}
          perspective={3020}
          autoplay="drift"
          interval={3}
          direction="left"
          momentum={0.51}
          snap
          pauseOnHover
          focusOnClick
          draggable
          parallax={0.3}
          stretch={0.5}
          fadeColor="#000000"
          depthFade={0.55}
          innerShade={0.6}
          cornerRadius={12}
          onChange={setFront}
          onItemClick={(_item, index) => {
            const product = materials[index];
            if (product) router.push(`/${product.slug}`);
          }}
        />
      </div>
      {current ? (
        <Link className="materials-current" href={`/${current.slug}`}>
          <em className="materials-hit">Хит продаж</em>
          <strong>{current.shortName}</strong>
          <span>{current.summary}</span>
        </Link>
      ) : null}
      </div>
      <aside className="materials-more" aria-label="Другие материалы">
        <h3>Другие материалы</h3>
        {otherGroups.map((group) => (
          <div className="materials-group" key={group.category.slug}>
            <Link href={`/katalog/${group.category.slug}`}>{group.category.name}</Link>
            <ul>
              {group.products.map((product) => (
                <li key={product.slug}>
                  <Link href={`/${product.slug}`}>{product.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link className="text-link" href="/katalog">
          Весь каталог
        </Link>
      </aside>
      </div>
      <div className="section-ornament" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
