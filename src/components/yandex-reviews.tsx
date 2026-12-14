import Script from "next/script";
import { company } from "@/lib/site";

const WIDGET_SRC = "https://res.smartwidgets.ru/app.js";
const WIDGET_APP = "02ffb175ce276db79d40cbdd537b55c8";

export function YandexReviews() {
  return (
    <section className="reviews-block" aria-labelledby="otzyvy-title">
      <div className="reviews-head">
        <div>
          <span className="section-number">ОТЗЫВЫ</span>
          <h2 id="otzyvy-title">
            Живые отзывы
            <br />
            <em>с Яндекс Карт</em>
          </h2>
        </div>
        <p>
          Оценки и тексты с карточки офиса в Москве. Мы их не переписываем: блок подгружает отзывы Яндекс Карт.
        </p>
      </div>
      <div className="reviews-stage">
        <div className="sw-app" data-app={WIDGET_APP} data-sw-type="review_all" />
      </div>
      <a className="reviews-more" href={company.map.reviews} target="_blank" rel="noreferrer">
        Все отзывы на Яндекс Картах
      </a>
      <Script src={WIDGET_SRC} strategy="afterInteractive" />
    </section>
  );
}
