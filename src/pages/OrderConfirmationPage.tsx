import { Link, useLocation, Navigate } from "react-router-dom";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n/i18n-context";

interface ConfirmationState {
  orderId: string;
  total: number;
}

export function OrderConfirmationPage() {
  const location = useLocation();
  const state = location.state as ConfirmationState | null;
  const { t } = useI18n();

  if (!state) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300">
        ✓
      </div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{t("confirmation.title")}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{t("confirmation.orderId", { orderId: state.orderId })}</p>
      <p className="mt-1 text-slate-600 dark:text-slate-300">
        {t("confirmation.total", { total: formatCurrency(state.total) })}
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
      >
        {t("confirmation.back")}
      </Link>
    </div>
  );
}
