import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/zayavki", "/api/lead-file"] },
    sitemap: "https://birka-market.ru/sitemap.xml",
  };
}
