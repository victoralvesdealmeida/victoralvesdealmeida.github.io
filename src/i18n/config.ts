export type Locale = "pt" | "en";

export const DEFAULT_LOCALE: Locale = "pt";
export const LOCALE_STORAGE_KEY = "victor-lang";

export const HTML_LANG: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "pt" || value === "en";
}
