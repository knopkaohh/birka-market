import Link from "next/link";
import { ArrowRight, BadgePercent, Gem, ShieldCheck, Truck } from "lucide-react";

const points = [
  { icon: Gem, label: "Собственное производство" },
  { icon: BadgePercent, label: "Скидки от тиража" },
  { icon: ShieldCheck, label: "Контроль качества" },
  { icon: Truck, label: "Быстрый расчёт и доставка" },
];

/** Первый экран: фото производства и короткий вход в каталог, без фонового видео. */
export function HomeHero() {
  return (
    <section className="home-hero">
      <img
        className="home-hero-media"
        src="/images/hero-poster.jpg"
        alt=""
        width={1920}
        height={1080}
      />
      <div className="home-hero-scrim" aria-hidden="true" />
      <div className="home-hero-copy">
        <p className="home-hero-kicker">Производство изделий с вашим дизайном</p>
        <h1>
          <span>Производство</span> <br />
          бирок, пакетов, упаковки, мерча и полиграфии
        </h1>
        <p>Качественная продукция, современные технологии и полный цикл производства в Москве</p>
        <nav className="home-hero-actions" aria-label="Действия">
          <Link className="hero-btn" href="/raschet">
            Рассчитать заказ
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link className="hero-btn is-ghost" href="/katalog">
            Смотреть каталог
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
