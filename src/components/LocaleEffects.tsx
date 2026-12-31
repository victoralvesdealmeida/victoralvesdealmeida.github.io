"use client";

import { useEffect } from "react";
import { HTML_LANG } from "@/i18n/config";
import { useI18n } from "@/i18n/useI18n";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export default function LocaleEffects() {
  const { locale, t } = useI18n();

  useDocumentTitle(t.meta.title);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];

    const setMeta = (selector: string, value: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) element.setAttribute("content", value);
    };

    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);
    setMeta('meta[property="og:locale"]', locale === "en" ? "en_US" : "pt_BR");
    setMeta('meta[name="twitter:title"]', t.meta.title);
    setMeta('meta[name="twitter:description"]', t.meta.description);
  }, [locale, t]);

  return null;
}
