"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { company } from "@/lib/site";

const WIDGET_SRC = "https://res.smartwidgets.ru/app.js";
const WIDGET_APP = "02ffb175ce276db79d40cbdd537b55c8";

function paintReviews(root: HTMLElement | null) {
  const node = root?.querySelector<HTMLElement>(".sw-app");
  if (!node || node.querySelector(".sw-review-item, .sw-review-list")) return;
  node.removeAttribute("id");
  node.removeAttribute("data-sw-state");
  const refresh = (window as Window & { swAppRefresh?: () => void }).swAppRefresh;
  refresh?.();
}

export function YandexReviews() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tick = () => paintReviews(rootRef.current);
    tick();
    const timer = window.setInterval(tick, 500);
    const stop = window.setTimeout(() => window.clearInterval(timer), 10000);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(stop);
    };
  }, []);

  return (
    <section className="reviews-slot" aria-labelledby="otzyvy-title" ref={rootRef}>
      <h2 className="block-title" id="otzyvy-title">
        Отзывы <em>с Яндекс Карт</em>
      </h2>
      <div className="sw-app" data-app={WIDGET_APP} data-sw-type="review_all" />
      <a className="reviews-source" href={company.map.reviews} target="_blank" rel="noreferrer">
        Все отзывы на Яндекс Картах
      </a>
      <Script src={WIDGET_SRC} strategy="afterInteractive" onLoad={() => paintReviews(rootRef.current)} />
    </section>
  );
}
