import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { translations, type Locale, type TranslationKey } from "./translations";
import { productTranslationsEn } from "./product-translations";
import type { Product } from "../types";

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  productName: (product: Product) => string;
  productDescription: (product: Product) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "mini-shop-locale";

function readInitialLocale(): Locale {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "bg" || stored === "en" ? stored : "bg";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage errors (private mode, etc.) */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) => {
      let text = translations[locale][key] ?? key;
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          text = text.replace(`{${name}}`, String(value));
        }
      }
      return text;
    },
    [locale]
  );

  const productName = useCallback(
    (product: Product) => (locale === "en" ? (productTranslationsEn[product.id]?.name ?? product.name) : product.name),
    [locale]
  );

  const productDescription = useCallback(
    (product: Product) =>
      locale === "en"
        ? (productTranslationsEn[product.id]?.description ?? product.description)
        : product.description,
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, t, productName, productDescription }),
    [locale, setLocale, t, productName, productDescription]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
