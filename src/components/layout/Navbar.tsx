import { Link } from "react-router-dom";
import { useCartCount } from "@/store/cart-store";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { Locale } from "@/lib/i18n/translations";

export function Navbar() {
  const count = useCartCount();
  const { t, locale, setLocale } = useI18n();

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          {t("nav.brand")}
        </Link>
        <div className="flex items-center gap-3">
          <label className="sr-only" htmlFor="locale-select">
            Language
          </label>
          <select
            id="locale-select"
            value={locale}
            onChange={(event) => setLocale(event.target.value as Locale)}
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="bg">BG</option>
            <option value="en">EN</option>
          </select>
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-accent hover:text-accent dark:border-slate-600 dark:text-slate-200 dark:hover:border-orange-400 dark:hover:text-orange-400"
            aria-label={t("nav.cartLabel", { count })}
          >
            {t("nav.cart")}
            {count > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-semibold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
