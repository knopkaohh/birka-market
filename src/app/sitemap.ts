import type { MetadataRoute } from "next";
import { isArticle } from "@/lib/articles";
import { newsPosts } from "@/lib/news";
import { categories, products } from "@/lib/site";

export const dynamic = "force-static";

const updated = new Date("2026-12-16T12:00:00+03:00");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://birka-market.ru";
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
    "/kategorii-tovarov",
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
    ...staticPages.map((path) => ({ url: `${base}${path || "/"}`, lastModified: updated })),
    ...categories
      .filter((item) => item.slug !== "sajty")
      .map((item) => ({ url: `${base}/katalog/${item.slug}`, lastModified: updated })),
    ...products
      .filter((item) => item.category !== "sajty")
      .map((item) => ({ url: `${base}/${item.slug}`, lastModified: updated })),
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
