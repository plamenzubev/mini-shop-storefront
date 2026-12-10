import { useMemo, useState } from "react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

export function CatalogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        !search ||
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Продукти</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Раници, слушалки, бутилки и тефтери за всеки ден.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Input
            id="search"
            label="Търсене"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Търси по име или описание"
          />
        </div>
        <Select
          id="category"
          label="Категория"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">Всички категории</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">Няма продукти, отговарящи на търсенето.</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
