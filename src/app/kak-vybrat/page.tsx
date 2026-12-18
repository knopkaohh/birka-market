import type { Metadata } from "next";
import { ChooseGuide } from "@/components/choose-guide";
import { pageTitle } from "@/lib/seo";

const guideTitle = pageTitle("Как выбрать бирки для одежды на заказ в Москве");
const guideDescription =
  "Как выбрать бирки для одежды: жаккард, сатин, хлопок, нейлон. Тираж от 50 шт., срок от 2 дней. Производство в Москве, печать оптом. Доставка по России.";

export const metadata: Metadata = {
  title: guideTitle,
  description: guideDescription,
  alternates: { canonical: "https://birka-market.ru/birki" },
  robots: { index: false, follow: true },
  openGraph: {
    title: guideTitle.absolute,
    description: guideDescription,
    url: "https://birka-market.ru/kak-vybrat",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/images/products/jacquard.jpg", alt: "Жаккардовые бирки" }],
  },
};

export default function GuidePage() {
  return <ChooseGuide />;
}
