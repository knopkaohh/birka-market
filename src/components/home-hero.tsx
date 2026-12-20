"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, BadgePercent, CalendarDays, FileImage, Gem, Phone, ShieldCheck, Truck } from "lucide-react";
import { company } from "@/lib/site";

const points = [
  { icon: Gem, label: "Собственное производство" },
  { icon: BadgePercent, label: "Скидки от тиража" },
  { icon: ShieldCheck, label: "Контроль качества" },
  { icon: Truck, label: "Быстрый расчёт и доставка" },
  { icon: FileImage, label: "Бесплатный макет от 5 000 шт." },
  { icon: CalendarDays, label: "Больше 10 лет" },
];

const PLAYBACK_RATE = 0.5;

/** Первый экран: тихое видео производства на половинной скорости и вход в каталог. */
export function HomeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = "connection" in navigator && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    if (reduce || saveData) return;

    const slow = () => {
      if (video.playbackRate !== PLAYBACK_RATE) video.playbackRate = PLAYBACK_RATE;
    };
    slow();
    video.addEventListener("play", slow);
    video.addEventListener("ratechange", slow);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.2 });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("play", slow);
      video.removeEventListener("ratechange", slow);
    };
  }, []);

  return (
    <section className="home-hero">
      <video
        ref={videoRef}
        className="home-hero-media"
        poster="/images/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/video/hero.mp4" type="video/mp4" media="(min-width: 761px)" />
      </video>
      <div className="home-hero-scrim" aria-hidden="true" />
      <div className="home-hero-copy">
        <p className="home-hero-kicker">Производство изделий с вашим дизайном</p>
        <h1>
          <span>Производство</span>
          <br />
          <span className="home-hero-line">бирок, пакетов, упаковки,</span>
          <span className="home-hero-line"> мерча и полиграфии</span>
        </h1>
        <p>
          <span className="home-hero-line">Качественная продукция, современные технологии и</span>
          <span className="home-hero-line"> полный цикл производства в Москве</span>
        </p>
        <nav className="home-hero-actions" aria-label="Действия">
          <Link className="hero-btn" href="/raschet">
            Рассчитать заказ
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link className="hero-btn is-ghost" href="/katalog">
            Смотреть каталог
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a className="hero-btn hero-btn-call" href={company.phoneHref}>
            Позвонить
            <Phone size={18} aria-hidden="true" />
          </a>
          <Link className="hero-btn is-ghost hero-btn-more" href="/birki">
            <span>Как выбрать?</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </nav>
        <ul className="home-hero-points">
          {points.map((item) => (
            <li key={item.label}>
              <item.icon size={22} strokeWidth={1.75} aria-hidden="true" />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
