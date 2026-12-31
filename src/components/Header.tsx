"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/useI18n";
import { BrandMark } from "./icons";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

const SECTION_IDS = ["inicio", "projetos", "sobre", "stack", "bio", "contato"] as const;

const MENU_INDEX: Record<string, string> = {
  "#inicio": "",
  "#projetos": "01",
  "#sobre": "02",
  "#stack": "03",
  "#bio": "04",
  "#contato": "05",
};

export default function Header() {
  const { locale, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    );

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
      <div className="container site-header__inner">
        <a
          className="brand"
          href="#inicio"
          aria-label={t.common.brandHomeAria}
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark id="header" className="brand__mark" />
          <span className="brand__name">
            victor<span>.</span>alves
          </span>
        </a>

        <nav className="site-nav" aria-label={t.header.navAria}>
          <ul>
            {site.nav.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={isActive ? "is-active" : undefined}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {link.label[locale]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <LanguageToggle />
          <ThemeToggle />
          <a href="#contato" className="header-cta">
            {t.header.cta}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="mobile-menu">
          <nav aria-label={t.header.mobileNavAria}>
            <ul>
              {site.nav.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={isActive ? "is-active" : undefined}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="mobile-menu__index" aria-hidden="true">
                        {MENU_INDEX[link.href] ?? ""}
                      </span>
                      {link.label[locale]}
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mobile-menu__footer">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
