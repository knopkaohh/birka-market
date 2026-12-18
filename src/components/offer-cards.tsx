import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/lib/site";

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

