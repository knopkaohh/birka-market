import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
