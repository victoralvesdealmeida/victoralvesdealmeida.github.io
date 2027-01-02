"use client";

import { setLocale, useI18n } from "@/i18n/useI18n";

export default function LanguageToggle() {
  const { locale, t } = useI18n();
  const next = locale === "en" ? "pt" : "en";
  const label = next === "en" ? t.languageToggle.switchToEn : t.languageToggle.switchToPt;

  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={() => setLocale(next)}
      aria-label={label}
      title={label}
    >
      <span className={`lang-toggle__track ${locale === "en" ? "is-en" : ""}`} aria-hidden="true">
        <span
          className={`lang-toggle__option${locale === "pt" ? " is-active" : ""}`}
          lang="pt-BR"
        >
          PT-BR
        </span>
        <span className={`lang-toggle__option${locale === "en" ? " is-active" : ""}`} lang="en">
          EN
        </span>
        <span className="lang-toggle__thumb" />
      </span>
    </button>
  );
}
