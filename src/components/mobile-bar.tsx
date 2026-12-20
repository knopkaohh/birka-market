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
    const pin = () => {
      const view = window.visualViewport;
      if (!view) {
        bar.style.bottom = "0px";
        return;
      }
      const gap = Math.max(0, window.innerHeight - view.height - view.offsetTop);
      bar.style.bottom = `${gap}px`;
    };
    pin();
    window.visualViewport?.addEventListener("resize", pin);
    window.visualViewport?.addEventListener("scroll", pin);
    window.addEventListener("resize", pin);
    window.addEventListener("scroll", pin, { passive: true });
    return () => {
      window.visualViewport?.removeEventListener("resize", pin);
      window.visualViewport?.removeEventListener("scroll", pin);
      window.removeEventListener("resize", pin);
      window.removeEventListener("scroll", pin);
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
