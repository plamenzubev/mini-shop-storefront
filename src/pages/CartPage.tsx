import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cart-store";
import { getProductById } from "@/lib/products";
import { formatCurrency } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { ProductThumb } from "@/components/catalog/ProductThumb";
import { useI18n } from "@/lib/i18n/i18n-context";

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const navigate = useNavigate();
  const { t, productName } = useI18n();

  const lines = items
    .map((item) => ({ item, product: getProductById(item.productId) }))
    .filter((line): line is { item: typeof line.item; product: NonNullable<typeof line.product> } =>
      Boolean(line.product)
    );

  const total = lines.reduce((sum, line) => sum + line.product.price * line.item.quantity, 0);

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 text-center sm:px-6">
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">{t("cart.empty")}</h1>
        <Link to="/" className="mt-3 inline-block text-accent hover:underline dark:text-orange-400">
          {t("product.back")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-xl font-bold text-slate-900 dark:text-slate-100">{t("cart.title")}</h1>

      <ul className="flex flex-col gap-3">
        {lines.map(({ item, product }) => (
          <li
            key={product.id}
            className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/60"
          >
            <ProductThumb product={product} className="h-16 w-16 shrink-0 rounded-md" />
            <div className="flex-1">
              <Link
                to={`/product/${product.id}`}
                className="font-medium text-slate-900 hover:underline dark:text-slate-100"
              >
                {productName(product)}
              </Link>
              <p className="text-sm text-slate-500 dark:text-slate-400">{formatCurrency(product.price)}</p>
            </div>
            <label className="sr-only" htmlFor={`qty-${product.id}`}>
              {t("cart.quantityFor", { name: productName(product) })}
            </label>
            <input
              id={`qty-${product.id}`}
              type="number"
              min={1}
              max={product.stock}
              value={item.quantity}
              onChange={(event) => setQuantity(product.id, Number(event.target.value))}
              className="w-16 rounded-md border border-slate-300 px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            />
            <span className="w-20 text-right font-semibold text-slate-900 dark:text-slate-100">
              {formatCurrency(product.price * item.quantity)}
            </span>
            <button
              type="button"
              onClick={() => removeItem(product.id)}
              className="text-sm text-red-600 hover:underline dark:text-red-400"
              aria-label={t("cart.removeFor", { name: productName(product) })}
            >
              {t("cart.remove")}
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-700">
        <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {t("cart.total", { total: formatCurrency(total) })}
        </span>
        <Button onClick={() => navigate("/checkout")}>{t("cart.toCheckout")}</Button>
      </div>
    </div>
  );
}
