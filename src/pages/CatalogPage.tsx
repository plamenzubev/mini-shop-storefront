import { useMemo, useState } from "react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useI18n } from "@/lib/i18n/i18n-context";

export function CatalogPage() {
  const { t, productName, productDescription } = useI18n();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        !search ||
        productName(product).toLowerCase().includes(search.toLowerCase()) ||
        productDescription(product).toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category, productName, productDescription]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-accent px-6 py-10 sm:px-10 sm:py-14">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{t("catalog.title")}</h1>
        <p className="mt-2 max-w-xl text-sm text-slate-200 sm:text-base">{t("catalog.subtitle")}</p>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Input
            id="search"
            label={t("catalog.search.label")}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("catalog.search.placeholder")}
          />
        </div>
        <Select
          id="category"
          label={t("catalog.category.label")}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">{t("catalog.category.all")}</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {t(`category.${cat}`)}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("catalog.empty")}</p>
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
