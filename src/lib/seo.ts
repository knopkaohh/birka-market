import type { Metadata } from "next";
import type { LandingContent } from "@/lib/landings/types";
import { company, type Product } from "@/lib/site";

export const siteUrl = "https://birka-market.ru";

export function canonical(path: string) {
  return { canonical: path === "/" ? `${siteUrl}/` : `${siteUrl}${path}` };
}

/** Title без шаблона сайта, чтобы бренд не дублировался. */
export function pageTitle(title: string): { absolute: string } {
  const clean = title.replace(/\s+/g, " ").trim().replace(/\s*\|\s*Бирка Маркет\s*$/i, "");
  return { absolute: `${clean} | Бирка Маркет` };
}

/** Уникальный title карточки: материал, «на заказ», город и бренд. */
export function offerTitle(subject: string): { absolute: string } {
  return pageTitle(`${subject} на заказ в Москве`);
}

/** Description с материалом, производителем, городом и печатью оптом. */
export function offerDescription(subject: string, detail: string) {
  const text = detail.replace(/\s+/g, " ").trim();
  const body = `${subject} на заказ от производителя Бирка Маркет в Москве. Печать оптом. ${text} Доставка по России.`;
  return body.length > 200 ? `${body.slice(0, 197).trimEnd()}…` : body;
}

const brandSuffix = " | Бирка Маркет";

/** Title 60–70 знаков вместе с брендом: имя материала, город и минимальный тираж. */
export function commercialTitle(name: string, minQty: number) {
  const options = [
    `${name} для одежды на заказ в Москве, тираж от ${minQty} шт.`,
    `${name} для одежды на заказ в Москве, от ${minQty} шт.`,
    `${name} на заказ в Москве, от ${minQty} шт.`,
    `${name} на заказ, от ${minQty} шт.`,
    `${name}, от ${minQty} шт.`,
  ];
  const fitting = options.filter((item) => item.length + brandSuffix.length <= 70);
  const inBand = fitting.filter((item) => item.length + brandSuffix.length >= 60);
  let head = inBand[0] ?? fitting[0] ?? options[options.length - 1];
  while (head.length + brandSuffix.length > 70 && head.includes(" ")) {
    head = head.slice(0, head.lastIndexOf(" ")).trim();
  }
  return pageTitle(head);
}

/** Description 140–160 знаков: тираж, срок и город. Цену за штуку называет менеджер. */
export function commercialDescription(name: string, minQty: number, leadTime: string) {
  let text = `${name} на заказ от производителя в Москве. Тираж от ${minQty} шт., срок ${leadTime}. Цена по размеру и тиражу. Печать оптом.`;
  if (text.length < 140) text = `${text} Доставка по России.`;
  if (text.length > 160) text = `${text.slice(0, 157).trimEnd()}…`;
  return text;
}

export function landingMetadata(landing: LandingContent, product: Product): Metadata {
  const description = landing.customSeo
    ? landing.seoDescription
    : commercialDescription(product.name, product.minQty, product.leadTime);
  const title = landing.customSeo ? pageTitle(landing.seoTitle) : commercialTitle(product.name, product.minQty);
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/${landing.slug}` },
    openGraph: {
      title: title.absolute,
      description,
      url: `${siteUrl}/${landing.slug}`,
      locale: "ru_RU",
      type: "website",
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export function landingJsonLd(landing: LandingContent, product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: offerDescription(product.name, product.summary || landing.seoDescription),
    image: `${siteUrl}${product.image}`,
    brand: { "@type": "Brand", name: company.name },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "RUB",
      url: `${siteUrl}/${landing.slug}`,
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        minValue: product.minQty,
        unitText: "шт",
      },
    },
  };
}
