"use client";

import { useEffect, useRef, useState } from "react";
import type { LandingQuote } from "@/lib/landings/types";
import { volumePrices } from "@/lib/volume-prices";

const COUNT_MS = 1400;

function qtyTarget(label: string) {
  return Number(label.replace(/[\s\u00a0+]/g, "")) || 0;
}

function shownQty(label: string, progress: number, playing: boolean) {
  if (!playing || progress >= 1) return label;
  return new Intl.NumberFormat("ru-RU").format(Math.round(qtyTarget(label) * progress));
}

export function VolumePrices({
  quotes,
  caption = "Как снижается цена за штуку при росте тиража. Это ориентир, точный расчёт готовит менеджер.",
}: {
  quotes: LandingQuote[];
  caption?: string;
}) {
  const rows = volumePrices(quotes);
  const [active, setActive] = useState(2);
  const [progress, setProgress] = useState(1);
  const [playing, setPlaying] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !rows.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width: 760px)").matches;
    if (reduce || phone) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || node.classList.contains("is-in")) return;
        node.classList.add("is-in");
        const start = performance.now();
        setPlaying(true);
        setProgress(0);
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / COUNT_MS);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) raf = window.requestAnimationFrame(tick);
        };
        raf = window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [rows.length]);

  if (!rows.length) return null;
  const top = rows[0].value || 1;
  const current = rows[Math.min(active, rows.length - 1)];

  return (
    <div className="volume-block" ref={rootRef}>
      <p className="volume-lead">{caption}</p>
      <div className="volume-grid" role="list">
        {rows.map((row, index) => {
          const share = Math.max(22, Math.round((row.value / top) * 100));
          const selected = index === Math.min(active, rows.length - 1);
          return (
            <button
              key={row.qty}
              type="button"
              role="listitem"
              className={selected ? "is-active" : undefined}
              aria-pressed={selected}
              onClick={() => setActive(index)}
            >
              <span>{shownQty(row.qty, progress, playing)} шт.</span>
              <strong>~ {row.unit}</strong>
              <em>за штуку</em>
              <i className="volume-bar" aria-hidden="true">
                <b style={{ height: `${share}%` }} />
              </i>
            </button>
          );
        })}
      </div>
      <p className="volume-offer">
        {current.qty} шт. — около {current.unit} за штуку. Чем больше объём, тем ниже цена. Макет делает дизайнер, цена
        зависит от сложности; от 5 000 шт. за тираж — бесплатно.
      </p>
    </div>
  );
}
