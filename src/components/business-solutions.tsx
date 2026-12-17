import Link from "next/link";
import { ArrowRight, Boxes, Layers, Rocket, ShoppingCart } from "lucide-react";

const cards = [
  { href: "/zapusk-brenda", label: "Запуск бренда", icon: Rocket },
  { href: "/wildberries", label: "Для селлеров", icon: ShoppingCart },
  { href: "/dlya-opta", label: "Для опта", icon: Boxes },
  { href: "/kategorii-tovarov", label: "Категории товаров", icon: Layers },
] as const;

/** Компактная навигация под приветствием на главной. */
export function BusinessSolutions() {
  return (
    <section className="biz-solutions" id="resheniya" aria-label="Решения для бизнеса">
      <div className="biz-solutions-title">
        <span className="biz-solutions-dash" aria-hidden="true" />
        <h2>
          Решения
          <br />
          для бизнеса
        </h2>
      </div>
      <span className="biz-solutions-rule" aria-hidden="true" />
      <div className="biz-solutions-cards">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.href} href={card.href} className="biz-card">
              <Icon aria-hidden="true" />
              <span>{card.label}</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
