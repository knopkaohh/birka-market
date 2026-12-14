import Script from "next/script";
import { company } from "@/lib/site";

const WIDGET_SRC = "https://res.smartwidgets.ru/app.js";
const WIDGET_APP = "02ffb175ce276db79d40cbdd537b55c8";

export function YandexReviews() {
  return (
    <section className="reviews-slot" aria-labelledby="otzyvy-title">
      <h2 className="block-title" id="otzyvy-title">
        Отзывы <em>с Яндекс Карт</em>
      </h2>
      <p className="team-intro">Оценки и тексты с карточки офиса, как они опубликованы в Яндекс Картах.</p>
      <div className="sw-app" data-app={WIDGET_APP} data-sw-type="review_all" />
      <a className="reviews-source" href={company.map.reviews} target="_blank" rel="noreferrer">
        Все отзывы на Яндекс Картах
      </a>
      <Script src={WIDGET_SRC} strategy="afterInteractive" />
    </section>
  );
}
