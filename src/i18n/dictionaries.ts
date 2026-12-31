import type { Locale } from "./config";
import { enArt, ptArt } from "./art";
import { enUI, ptUI } from "./ui";

export const pt = {
  ...ptUI,
  art: ptArt,
};

export type Dictionary = typeof pt;

export const en: Dictionary = {
  ...enUI,
  art: enArt,
};

export const dictionaries: Record<Locale, Dictionary> = { pt, en };
