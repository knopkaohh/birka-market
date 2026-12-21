"use client";

import { useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import { MobileMessengers } from "@/components/messengers";
import { openQuickCalc } from "@/components/quick-calc";
import { company } from "@/lib/site";

export function MobileBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let frame = 0;
    const pin = () => {
      frame = 0;
      const view = window.visualViewport;
      if (!view) {
        bar.style.top = "";
        bar.style.bottom = "0px";
        return;
      }
      const top = view.offsetTop + view.height - bar.offsetHeight;
      bar.style.top = `${Math.round(top)}px`;
      bar.style.bottom = "auto";
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(pin);
    };
    pin();
    window.visualViewport?.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("scroll", schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("orientationchange", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.visualViewport?.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("orientationchange", schedule);
    };
  }, []);

  return (
    <div className="mobile-bottom" ref={barRef}>
      <a className="mobile-call" href={company.phoneHref}>
        <Phone size={18} aria-hidden="true" />
        <span>Позвонить</span>
      </a>
      <MobileMessengers />
      <button type="button" className="mobile-calc" onClick={openQuickCalc}>
        Быстрый расчёт
      </button>
    </div>
  );
}
