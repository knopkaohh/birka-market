import Link from "next/link";
import { siteUrl } from "@/lib/seo";

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  const crumbs = [{ href: "/", label: "Главная" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${siteUrl}${item.href === "/" ? "/" : item.href}` } : {}),
    })),
  };
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/">Главная</Link>
      {items.map((item) => (
        <span key={item.label}>
          <i>/</i>
          {item.href ? <Link href={item.href}>{item.label}</Link> : <strong>{item.label}</strong>}
        </span>
      ))}
    </nav>
  );
}
