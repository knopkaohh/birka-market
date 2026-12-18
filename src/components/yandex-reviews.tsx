"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { company } from "@/lib/site";

const WIDGET_SRC = "https://res.smartwidgets.ru/app.js";
const WIDGET_APP = "02ffb175ce276db79d40cbdd537b55c8";

function paintReviews(root: HTMLElement | null, reset = false) {
  const node = root?.querySelector<HTMLElement>(".sw-app");
  if (!node || node.querySelector(".sw-review-item")) return false;
  const refresh = (window as Window & { swAppRefresh?: () => void }).swAppRefresh;
  if (!refresh) return false;
  if (node.id && !reset) return false;
  document.querySelectorAll(`#sw-app-${WIDGET_APP}`).forEach((el) => {
    if (el !== node) el.removeAttribute("id");
  });
  node.removeAttribute("id");
  node.removeAttribute("data-sw-state");
  refresh();
  return true;
}

export function YandexReviews() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let resets = 0;
    const tick = () => {
      const node = rootRef.current?.querySelector(".sw-app");
      if (node?.querySelector(".sw-review-item")) {
        window.clearInterval(timer);
        return;
      }
      const reset = Boolean(node?.id) && resets < 1;
      if (reset) resets += 1;
      paintReviews(rootRef.current, reset);
    };
    const timer = window.setInterval(tick, 700);
    const stop = window.setTimeout(() => window.clearInterval(timer), 12000);
    tick();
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
