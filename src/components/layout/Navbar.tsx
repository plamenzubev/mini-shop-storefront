import { Link } from "react-router-dom";
import { useCartCount } from "@/store/cart-store";

export function Navbar() {
  const count = useCartCount();

  return (
    <header className="border-b border-slate-200 dark:border-slate-700">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Mini Shop
        </Link>
        <Link
          to="/cart"
          className="relative inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          aria-label={`Количка, ${count} артикула`}
        >
          Количка
          {count > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-semibold text-white">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
