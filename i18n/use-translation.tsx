"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import en from "./en.json";
import id from "./id.json";

type Locale = "en" | "id";
type Theme = "light" | "dark";
type TranslationKey = keyof typeof en;

const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  en,
  id,
};

type AppPreferencesContextValue = {
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  toggleTheme: () => void;
  t: (key: TranslationKey) => string;
};

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(
  null,
);

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("locale") as Locale | null;
    const savedTheme = window.localStorage.getItem("theme") as Theme | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    queueMicrotask(() => {
      if (savedLocale === "id" || savedLocale === "en") {
        setLocaleState(savedLocale);
      }

      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      } else if (prefersDark) {
        setTheme("dark");
      }
    });
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("locale", locale);
    window.localStorage.setItem("theme", theme);
  }, [locale, theme]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => (current === "en" ? "id" : "en"));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, []);

  const t = useCallback(
    (key: TranslationKey) => dictionaries[locale][key] ?? dictionaries.en[key],
    [locale],
  );

  const value = useMemo(
    () => ({ locale, theme, setLocale, toggleLocale, toggleTheme, t }),
    [locale, setLocale, t, theme, toggleLocale, toggleTheme],
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(AppPreferencesContext);

  if (!context) {
    throw new Error("useTranslation must be used inside AppPreferencesProvider");
  }

  return context;
}
