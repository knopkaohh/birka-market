import type { Metadata, Viewport } from "next";
import { MobileBar } from "@/components/mobile-bar";
import { SiteChrome } from "@/components/site-chrome";
import { Footer } from "@/components/Footer";
import { UiFallbackScript } from "@/components/ui-fallback-script";
import { YandexMetrika } from "@/components/yandex-metrika";
import { company } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1c1917",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://birka-market.ru"),
  title: {
    default: "Производство бирок, пакетов, упаковки, мерча и полиграфии в Москве - Бирка Маркет",
    template: "%s | Бирка Маркет",
  },
  description:
    "Бирки, упаковка и мерч на заказ от производителя в Москве. Тираж от 50 шт., срок от 2 рабочих дней. Цена по размеру и тиражу. Печать оптом. Доставка по России.",
  verification: { yandex: "778b0edaaf074370" },
  openGraph: {
    title: "Производство бирок, пакетов, упаковки, мерча и полиграфии в Москве - Бирка Маркет",
    description:
      "Бирки, упаковка и мерч на заказ от производителя в Москве. Тираж от 50 шт., срок от 2 рабочих дней. Цена по размеру и тиражу. Печать оптом. Доставка по России.",
    type: "website",
    locale: "ru_RU",
    images: [{ url: "/images/products/jacquard.jpg", alt: "Жаккардовые бирки Бирка Маркет" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    url: "https://birka-market.ru",
    telephone: [company.phoneHref.replace("tel:", ""), company.phone2Href.replace("tel:", "")],
    email: company.email,
    image: "https://birka-market.ru/images/products/jacquard.jpg",
    priceRange: "₽₽",
    openingHours: "Mo-Fr 10:00-18:00",
    areaServed: ["RU", "Москва"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Москва",
      streetAddress: company.address,
      addressCountry: "RU",
    },
  };

  return (
    <html lang="ru">
      <body>
        <a className="skip-link" href="#top">
          К содержанию
        </a>
        <SiteChrome>
          <main id="top" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <MobileBar />
        </SiteChrome>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <YandexMetrika />
        <UiFallbackScript />
      </body>
    </html>
  );
}
