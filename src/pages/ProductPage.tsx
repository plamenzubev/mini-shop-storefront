import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { getProductById } from "@/lib/products";
import { formatCurrency } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import { ProductThumb } from "@/components/catalog/ProductThumb";
import { Button } from "@/components/ui/Button";

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? getProductById(id) : undefined;
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6">
        <p className="text-slate-600 dark:text-slate-300">Продуктът не беше намерен.</p>
        <Link to="/" className="mt-3 inline-block text-blue-600 hover:underline dark:text-blue-400">
          &larr; Назад към продуктите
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
      <Link to="/" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
        &larr; Назад към продуктите
      </Link>

      <div className="mt-4 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <ProductThumb product={product} className="h-72 w-full rounded-xl" />

        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{product.category}</span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{product.name}</h1>
          <p className="text-slate-600 dark:text-slate-300">{product.description}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Рейтинг: {product.rating.toFixed(1)} / 5 &middot; {product.stock} бр. в наличност
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {formatCurrency(product.price)}
          </p>

          <div className="flex items-center gap-3">
            <label htmlFor="quantity" className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Количество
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
            <Button onClick={handleAddToCart}>Добави в количката</Button>
            <Button variant="secondary" onClick={() => navigate("/cart")}>
              Към количката
            </Button>
          </div>
          <span role="status" aria-live="polite" className="text-sm text-emerald-600 dark:text-emerald-400">
            {added ? "Добавено в количката." : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
