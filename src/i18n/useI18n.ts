"use client";

import { useSyncExternalStore } from "react";
import { HTML_LANG, LOCALE_STORAGE_KEY, type Locale } from "./config";
import { dictionaries } from "./dictionaries";

const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(callback: () => void) {
  listeners.add(callback);

  if (!observer && typeof MutationObserver !== "undefined") {
    observer = new MutationObserver(notify);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang"],
    });
  }

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && observer) {
      observer.disconnect();
      observer = null;
    }
  };
}

function getSnapshot(): Locale {
  return document.documentElement.dataset.lang === "en" ? "en" : "pt";
}

function getServerSnapshot(): Locale {
  return "pt";
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setLocale(locale: Locale) {
  const root = document.documentElement;
  root.dataset.lang = locale;
  root.lang = HTML_LANG[locale];
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Se o armazenamento estiver bloqueado, o idioma ainda muda nesta visita.
  }
  notify();
}

export function useI18n() {
  const locale = useLocale();
  return { locale, t: dictionaries[locale] };
}
