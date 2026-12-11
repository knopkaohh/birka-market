"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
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

/** Хиты продаж: ровная лента карточек, без наложения. */
export function MaterialGrid() {
  const materials = hits.flatMap(([slug]) => {
    const product = getProduct(slug);
    return product ? [product] : [];
  });
  const loop = [...materials, ...materials];
  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => {
      if (paused.current) return;
      setInstant(false);
      setIndex((value) => value + 1);
    }, 3800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (index < materials.length) return;
    const timer = window.setTimeout(() => {
      setInstant(true);
      setIndex(0);
    }, 620);
    return () => window.clearTimeout(timer);
  }, [index, materials.length]);

  return (
    <section className="section materials-section" id="materials">
      <div className="materials-heading">
        <h2>
          Хиты <em>продаж</em>
        </h2>
      </div>
      <div
        className="hits-window"
        onMouseEnter={() => {
          paused.current = true;
        }}
        onMouseLeave={() => {
          paused.current = false;
        }}
      >
        <div className={`hits-track${instant ? " is-instant" : ""}`} style={{ "--i": index } as CSSProperties}>
          {loop.map((product, itemIndex) => {
            const photo = importedPhotos[product.slug]?.[0];
            return (
              <Link className="hits-card" href={`/${product.slug}`} key={`${product.slug}-${itemIndex}`}>
                <figure>
                  <Image src={photo?.src ?? product.image} alt={product.name} fill sizes="(max-width: 900px) 46vw, 24vw" />
                  <em>Хит продаж</em>
                </figure>
                <strong>{product.shortName}</strong>
              </Link>
            );
          })}
        </div>
      </div>
      <MaterialRun groups={otherGroups} />
      <div className="section-ornament" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
