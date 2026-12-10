import { Link } from "react-router-dom";
import { ProductThumb } from "./ProductThumb";
import { formatCurrency } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const { t, productName, productDescription } = useI18n();

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/60">
      <Link to={`/product/${product.id}`} aria-label={productName(product)}>
        <ProductThumb product={product} className="h-40 w-full" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/product/${product.id}`} className="font-semibold text-slate-900 hover:underline dark:text-slate-100">
          {productName(product)}
        </Link>
        <p className="line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{productDescription(product)}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {formatCurrency(product.price)}
          </span>
          <Button onClick={() => addItem(product.id)}>{t("product.add")}</Button>
        </div>
      </div>
    </div>
  );
}
