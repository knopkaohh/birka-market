import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { pageTitle } from "@/lib/seo";

const title = pageTitle("Запуск бренда одежды: бирки, состав и пакет в Москве");
const description =
  "Комплект для нового бренда: жаккард или сатин, составник и пакет. Тираж от 50 шт., срок от 2 дней, производство в Москве. Печать оптом, доставка по России.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://birka-market.ru/zapusk-brenda" },
};

export default function BrandLaunchPage() {
  return (
    <InfoPage
      crumb="Запуск бренда"
      eyebrow="ЗАПУСК"
      title="Запуск бренда"
      titleEm="одежды"
      lead="Обычно хватает трёх позиций: фирменная бирка, составник и пакет. Цифры ниже — с карточек материалов, точный расчёт делает менеджер."
    >
      <section className="guide-section">
        <table className="jq-tech-table">
          <caption>С чего начинают тираж</caption>
          <tbody>
            <tr>
              <th>Фирменная бирка</th>
              <td>
                <Link href="/jacquard">Жаккард</Link> от 100 шт., 4–6 рабочих дней. Если нужен мягкий состав, берут <Link href="/satin">сатин</Link> от 50 шт.
              </td>
            </tr>
            <tr>
              <th>Состав и размер</th>
              <td>
                <Link href="/sostavniki">Составники</Link> и <Link href="/razmerniki">размерники</Link> на сатине или нейлоне, срок 2–3 рабочих дня.
              </td>
            </tr>
            <tr>
              <th>Упаковка</th>
              <td>
                <Link href="/zip-pack">ZIP Lock</Link> от 500 шт. или <Link href="/kraft">крафт</Link>. Для маркетплейса есть <Link href="/stati/upakovka-dlya-marketpleisov">отдельная статья</Link>.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Макет бесплатный от 5 000 штук за тираж. Селлерам Wildberries и Ozon удобнее начать со страницы <Link href="/wildberries">для селлеров</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
