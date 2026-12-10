import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { getProductById } from "@/lib/products";
import { formatCurrency } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import { ProductThumb } from "@/components/catalog/ProductThumb";
import { StarRating } from "@/components/catalog/StarRating";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n/i18n-context";

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? getProductById(id) : undefined;
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { t, productName, productDescription } = useI18n();

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6">
        <p className="text-slate-600 dark:text-slate-300">{t("product.notFound")}</p>
        <Link to="/" className="mt-3 inline-block text-accent hover:underline dark:text-orange-400">
          {t("product.back")}
        </Link>
      </div>
    );
  }

  function handleAddToCart() {
    addItem(product!.id, quantity);
    setAdded(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Link to="/" className="text-sm text-accent hover:underline dark:text-orange-400">
        {t("product.back")}
      </Link>

      <div className="mt-4 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <ProductThumb product={product} className="h-72 w-full rounded-xl shadow-sm" />

        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent dark:text-orange-400">
            {t(`category.${product.category}`)}
          </span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{productName(product)}</h1>
          <div className="flex items-center gap-2">
            <StarRating rating={product.rating} />
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t("product.rating", { rating: product.rating.toFixed(1), stock: product.stock })}
            </p>
          </div>
          <p className="text-slate-600 dark:text-slate-300">{productDescription(product)}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {formatCurrency(product.price)}
          </p>

          <div className="flex items-center gap-3">
            <label htmlFor="quantity" className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {t("product.quantity")}
            </label>
            <input
              id="quantity"
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))}
              className="w-20 rounded-md border border-slate-300 px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center gap-3">
            <Button onClick={handleAddToCart}>{t("product.addToCart")}</Button>
            <Button variant="secondary" onClick={() => navigate("/cart")}>
              {t("product.goToCart")}
            </Button>
          </div>
          <span role="status" aria-live="polite" className="text-sm text-emerald-600 dark:text-emerald-400">
            {added ? t("product.added") : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
