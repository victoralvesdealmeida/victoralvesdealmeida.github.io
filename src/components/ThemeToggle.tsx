"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useI18n } from "@/i18n/useI18n";

type Theme = "light" | "dark";
const STORAGE_KEY = "victor-theme";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { t } = useI18n();

  function handleToggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Se o armazenamento estiver bloqueado, o tema ainda muda nesta visita.
    }
  }

  const label = theme === "dark" ? t.themeToggle.toLight : t.themeToggle.toDark;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggle}
      aria-label={label}
      title={label}
    >
      <span className={`theme-toggle__track ${theme === "dark" ? "is-dark" : ""}`} aria-hidden="true">
        <Sun className="theme-toggle__icon theme-toggle__icon--sun" size={13} strokeWidth={2.4} />
        <Moon className="theme-toggle__icon theme-toggle__icon--moon" size={12} strokeWidth={2.4} />
        <span className="theme-toggle__thumb" />
      </span>
    </button>
  );
}
