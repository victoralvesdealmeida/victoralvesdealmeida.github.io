"use client";

import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/useI18n";
import { BrandMark } from "./icons";

export default function Footer() {
  const { locale, t } = useI18n();
  const copy = t.footer;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a
              className="brand brand--footer"
              href="#inicio"
              aria-label={t.common.brandFooterAria}
            >
              <BrandMark id="footer" className="brand__mark" />
              <span className="brand__name">
                victor<span>.</span>alves
              </span>
            </a>
            <p>{copy.desc}</p>
          </div>

          <nav className="site-footer__nav" aria-label={copy.navAria}>
            <ul>
              {site.nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label[locale]}</a>
                </li>
              ))}
            </ul>
          </nav>

          <a className="site-footer__top-link" href="#inicio">
            {copy.backToTop}
            <span aria-hidden="true">
              <ArrowUp size={16} />
            </span>
          </a>
        </div>

        <div className="site-footer__bottom">
          <p>{copy.rights}</p>
          <p>{copy.built}</p>
        </div>
      </div>
    </footer>
  );
}
