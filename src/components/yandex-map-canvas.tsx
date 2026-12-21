"use client";

import { useEffect, useRef } from "react";

type YandexMapCanvasProps = {
  lat: number;
  lng: number;
  zoom: number;
  height: number;
};

type YandexMaps = {
  ready: (callback: () => void) => void;
  Map: new (
    element: HTMLElement,
    state: { center: number[]; zoom: number; controls: string[] },
    options?: { suppressMapOpenBlock?: boolean },
  ) => {
    geoObjects: { add: (item: unknown) => void };
    behaviors: { enable: (names: string[]) => void };
    destroy: () => void;
  };
  Placemark: new (coords: number[], properties?: Record<string, string>) => unknown;
};

declare global {
  interface Window {
    ymaps?: YandexMaps;
  }
}

let loader: Promise<YandexMaps> | null = null;

function loadYandexMaps(apiKey: string) {
  if (window.ymaps) return Promise.resolve(window.ymaps);
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const key = apiKey ? `&apikey=${encodeURIComponent(apiKey)}` : "";
    script.src = `https://api-maps.yandex.ru/2.1/?lang=ru_RU${key}`;
    script.async = true;
    script.onload = () => {
      if (!window.ymaps) {
        reject(new Error("Yandex Maps did not start"));
        return;
      }
      window.ymaps.ready(() => resolve(window.ymaps as YandexMaps));
    };
    script.onerror = () => reject(new Error("Yandex Maps failed to load"));
    document.head.appendChild(script);
  });
  return loader;
}

export function YandexMapCanvas({ lat, lng, zoom, height }: YandexMapCanvasProps) {
  const nodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;
    let map: { destroy: () => void } | null = null;
    let cancelled = false;
    fetch("/api/map-key")
      .then((response) => (response.ok ? response.json() : { key: "" }))
      .catch(() => ({ key: "" }))
      .then((payload: { key?: string }) => loadYandexMaps(payload.key?.trim() ?? ""))
      .then((ymaps) => {
        if (cancelled || !nodeRef.current) return;
        const next = new ymaps.Map(
          nodeRef.current,
          { center: [lat, lng], zoom, controls: ["zoomControl"] },
          { suppressMapOpenBlock: true },
        );
        next.geoObjects.add(new ymaps.Placemark([lat, lng], { hintContent: "Бирка Маркет" }));
        next.behaviors.enable(["drag", "scrollZoom", "dblClickZoom", "multiTouch"]);
        map = next;
      })
      .catch(() => {
        if (nodeRef.current) nodeRef.current.dataset.failed = "1";
      });
    return () => {
      cancelled = true;
      map?.destroy();
    };
  }, [lat, lng, zoom]);

  return <div ref={nodeRef} className="map-canvas" style={{ height }} />;
}
