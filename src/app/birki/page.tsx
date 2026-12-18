import type { Metadata } from "next";
import { ChooseGuide } from "@/components/choose-guide";

const title = "Бирки для одежды на заказ с логотипом, печать бирок от производителя - Birka-Market";
const description =
  "Бирки для одежды на заказ с логотипом. Изготовление и печать по вашему макету от 50 шт. для одежды, обуви, сумок и т.д. Расчет комплекта. Доставка по России - Birka-Market";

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
