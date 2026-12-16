import type { MetadataRoute } from "next";
import { isArticle } from "@/lib/articles";
import { newsPosts } from "@/lib/news";
import { categories, products } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://birka-market.ru";
  const now = new Date();
  const staticPages = [
    "",
    "/katalog",
    "/kak-vybrat",
    "/o-kompanii",
    "/dlya-opta",
    "/rabota",
    "/novosti",
    "/stati",
    "/zapusk-brenda",
    "/wildberries",
    "/sostavniki",
    "/razmerniki",
    "/termobirki",
    "/otzyvy",
    "/dostavka",
    "/oplata",
    "/kontakty",
    "/faq",
    "/dokumenty",
    "/privacy",
    "/raschet",
  ];
  return [
    ...staticPages.map((path) => ({ url: `${base}${path || "/"}`, lastModified: now })),
    ...categories.map((item) => ({ url: `${base}/katalog/${item.slug}`, lastModified: now })),
    ...products.map((item) => ({ url: `${base}/${item.slug}`, lastModified: now })),
    ...newsPosts.filter((item) => !isArticle(item.slug)).map((item) => ({
      url: `${base}/novosti/${item.slug}`,
      lastModified: new Date(`${item.date}T12:00:00+03:00`),
    })),
    ...newsPosts.filter((item) => isArticle(item.slug)).map((item) => ({
      url: `${base}/stati/${item.slug}`,
      lastModified: new Date(`${item.date}T12:00:00+03:00`),
    })),
  ];
}
