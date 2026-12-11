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

function MaterialRun({ groups }: { groups: typeof otherGroups }) {
  const items = groups.flatMap((group) => [
    {
      key: `c-${group.category.slug}`,
      href: `/katalog/${group.category.slug}`,
      label: group.category.name,
      kind: "group" as const,
    },
    ...group.products.map((product) => ({
      key: product.slug,
      href: `/${product.slug}`,
      label: product.shortName,
      kind: "product" as const,
    })),
  ]);
  const mid = Math.ceil(items.length / 2);
  const rows = [items.slice(0, mid), items.slice(mid)].filter((row) => row.length > 0);

  return (
    <div className="materials-run">
      <div className="materials-run-head">
        <h3>Другие материалы</h3>
        <Link className="text-link" href="/katalog">
          Весь каталог
        </Link>
      </div>
      {rows.map((row, index) => (
        <div className="materials-run-line" key={index}>
          <div className={`materials-track${index === 1 ? " is-back" : ""}`}>
            {[0, 1].map((copy) => (
              <div className="materials-run-group" key={copy} aria-hidden={copy === 1 || undefined}>
                {row.map((item) => (
                  <Link
                    key={`${copy}-${item.key}`}
                    href={item.href}
                    className={item.kind === "group" ? "materials-kind" : "materials-chip"}
                    tabIndex={copy === 1 ? -1 : undefined}
                  >
                    {item.label}
                    <i aria-hidden="true">✦</i>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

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
        <p>В кольце то, что заказывают чаще всего. Остальные материалы идут строкой ниже — каждый открывает свой раздел.</p>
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
      </div>
      <MaterialRun groups={otherGroups} />
      <div className="section-ornament" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
