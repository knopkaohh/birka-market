"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDownRight, Mail, Menu, Phone, X } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { HeaderMessengers } from "@/components/messengers";
import { scrollPageTop } from "@/lib/scroll-top";
import { company, navLinks, products } from "@/lib/site";

const productPaths = new Set(products.map((item) => `/${item.slug}`));

export function SiteHeader({
  menuOpen,
  onToggleMenu,
}: {
  menuOpen: boolean;
  onToggleMenu: () => void;
}) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);
  const [overVideo, setOverVideo] = useState(onHome);
  const isActive = (href: string) => {
    if (href === "/katalog") return pathname.startsWith("/katalog") || productPaths.has(pathname);
    return pathname.startsWith(href);
  };

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const apply = () => {
      document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!onHome) {
      setOverVideo(false);
      return;
    }
    const onScroll = () => {
      const hero = document.querySelector(".home-hero");
      const header = headerRef.current;
      if (!hero || !header) {
        setOverVideo(window.scrollY < 24);
        return;
      }
      setOverVideo(hero.getBoundingClientRect().bottom > header.offsetHeight + 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onHome]);

  return (
    <header ref={headerRef} className={`site-header${onHome ? " is-home" : ""}${onHome && overVideo ? " is-over-video" : ""}`}>
      <div className="header-inner">
        <Link
          className="header-mark"
          href="/"
          aria-label="Бирка Маркет — на главную"
          onClick={(event) => {
            if (pathname !== "/") return;
            event.preventDefault();
            if (menuOpen) onToggleMenu();
            scrollPageTop();
          }}
        >
          <LogoMark />
        </Link>
        <Link
          className="header-slogan"
          href="/"
          aria-label="Бирка Маркет — наверх"
          onClick={(event) => {
            if (pathname !== "/") return;
            event.preventDefault();
            if (menuOpen) onToggleMenu();
            scrollPageTop();
          }}
        >
          Ваш бренд —<br />
          наша <em>забота!<img className="slogan-tag" src="/images/brand/tag-logo.png" alt="" width={72} height={67} /></em>
        </Link>
        <nav className="desktop-nav" aria-label="Основная навигация">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className={isActive(item.href) ? "is-active" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="header-contacts">
            <a className="header-mail" href={`mailto:${company.email}`}>
              <Mail size={15} aria-hidden="true" />
              {company.email}
            </a>
            <HeaderMessengers />
            <button
              type="button"
              className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню каталога"}
              aria-expanded={menuOpen}
              aria-controls="side-menu"
              onClick={(event) => {
                event.stopPropagation();
                onToggleMenu();
              }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
          <div className="header-actions-line">
            <div className="header-phones">
              <a className="phone-link" href={company.phoneHref}>
                <Phone size={14} />
                <span>
                  <small>{company.phoneLabel}</small>
                  {company.phone}
                </span>
              </a>
              <a className="phone-link" href={company.phone2Href}>
                <Phone size={14} />
                <span>
                  <small>{company.phone2Label}</small>
                  {company.phone2}
                </span>
              </a>
            </div>
            <Link className="header-calc" href="/raschet" prefetch={false}>
              <ArrowDownRight size={onHome ? 14 : 16} aria-hidden="true" />
              Рассчитать заказ
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
