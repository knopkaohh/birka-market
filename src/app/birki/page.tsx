import type { Metadata } from "next";
import { ChooseGuide } from "@/components/choose-guide";

const title = "Бирки для одежды на заказ с логотипом в Москве, от 50 шт. | Бирка Маркет";
const description =
  "Вшивные и навесные бирки для одежды с вашим логотипом: жаккард, сатин, силикон, хлопок, нейлон, картон. Тираж от 50 шт., срок от 2 рабочих дней. Цены на странице, доставка по России.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://birka-market.ru/birki" },
  openGraph: {
    title,
    description,
    url: "https://birka-market.ru/birki",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/images/products/jacquard.jpg", alt: "Бирки для одежды на заказ" }],
  },
};

export default function BirkiPage() {
  return <ChooseGuide mode="birki" />;
}
