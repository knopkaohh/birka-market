import type { NextConfig } from "next";
import { articleSlugs } from "./src/lib/articles";
import { catalogPathRedirects } from "./src/lib/catalog-seo";

const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  // Обычная сборка — сервер для VPS. STATIC_EXPORT=1 собирает HTML-файлы
  // для распаковки в ispmanager: в корне архива лежит index.html.
  ...(staticExport
    ? { output: "export" as const, trailingSlash: true }
    : { output: "standalone" as const }),
  images: {
    qualities: [90],
    ...(staticExport ? { unoptimized: true } : {}),
  },
  devIndicators: false,
  allowedDevOrigins: [
    "127.0.0.1",
    "*.trycloudflare.com",
    "**.trycloudflare.com",
    "*.cursor.com",
    "**.cursor.com",
    "*.cursor.sh",
    "**.cursor.sh",
    "*.cursor.app",
    "**.cursor.app",
    "*.on-cursor.com",
    "**.on-cursor.com",
    "*.ngrok.io",
    "**.ngrok.io",
    "*.ngrok-free.app",
    "**.ngrok-free.app",
    "*.loca.lt",
    "**.loca.lt",
    ...(process.env.ALLOWED_DEV_ORIGINS?.split(",").map((item) => item.trim()).filter(Boolean) ?? []),
  ],
};

const hostRedirects = [
  { source: "/plastic/tproduct/:path*", destination: "/satin/tproduct/:path*", permanent: true },
  { source: "/zip-pack/tproduct/374732634432-zip-lock-paket-dumed", destination: "/zip-pack", permanent: true },
  { source: "/page143553596.html", destination: "/", permanent: true },
  { source: "/page185433209.html", destination: "/", permanent: true },
  { source: "/page274943709.html", destination: "/", permanent: true },
  { source: "/katalog/sajty", destination: "/sozdanie-sajtov", permanent: true },
  { source: "/sajty", destination: "/sozdanie-sajtov", permanent: true },
  { source: "/blog/bjcudtf2r1-aktsiya-sentyabrya-besplatnii-maket-na-v", destination: "/novosti", permanent: true },
  { source: "/products", destination: "/katalog", permanent: true },
  { source: "/info", destination: "/o-kompanii", permanent: true },
  { source: "/delivery", destination: "/dostavka", permanent: true },
  { source: "/payment", destination: "/oplata", permanent: true },
  { source: "/contacts", destination: "/kontakty", permanent: true },
  { source: "/news", destination: "/novosti", permanent: true },
  { source: "/news/:path*", destination: "/novosti", permanent: true },
  { source: "/thanks", destination: "/spasibo", permanent: true },
  { source: "/sayty", destination: "/katalog", permanent: true },
  { source: "/razrabotka-saytov", destination: "/katalog", permanent: true },
  { source: "/lending", destination: "/katalog", permanent: true },
  { source: "/internet-magazin", destination: "/katalog", permanent: true },
  { source: "/korporativnyy-sayt", destination: "/katalog", permanent: true },
  { source: "/landing", destination: "/katalog", permanent: true },
  { source: "/landing-page", destination: "/katalog", permanent: true },
  { source: "/guide", destination: "/birki", permanent: true },
  { source: "/podbor", destination: "/birki", permanent: true },
  ...catalogPathRedirects,
  { source: "/printing", destination: "/katalog/poligrafiya", permanent: true },
  ...articleSlugs.map((slug) => ({
    source: `/novosti/${slug}`,
    destination: `/stati/${slug}`,
    permanent: true,
  })),
];

if (!staticExport) {
  nextConfig.redirects = async () => hostRedirects;
  nextConfig.rewrites = async () => [{ source: "/lead.php", destination: "/api/lead" }];
}

export default nextConfig;
