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
    "/birki",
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
  const loc = (path: string) => {
    if (!path || path === "/") return `${base}/`;
    return `${base}${path.endsWith("/") ? path : `${path}/`}`;
  };
  return [
    ...staticPages.map((path) => ({ url: loc(path || "/"), lastModified: updated })),
    ...categories
      .filter((item) => item.slug !== "sajty")
      .map((item) => ({ url: loc(`/katalog/${item.slug}`), lastModified: updated })),
    ...products
      .filter((item) => item.category !== "sajty")
      .map((item) => ({ url: loc(`/${item.slug}`), lastModified: updated })),
    ...newsPosts.filter((item) => !isArticle(item.slug)).map((item) => ({
      url: loc(`/novosti/${item.slug}`),
      lastModified: new Date(`${item.date}T12:00:00+03:00`),
    })),
    ...newsPosts.filter((item) => isArticle(item.slug)).map((item) => ({
      url: loc(`/stati/${item.slug}`),
      lastModified: new Date(`${item.date}T12:00:00+03:00`),
    })),
  ];
}
