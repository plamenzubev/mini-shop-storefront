import type { Product } from "@/lib/types";

export function ProductThumb({ product, className }: { product: Product; className?: string }) {
  return (
    <img
      src={`/products/${product.id}.jpg`}
      alt=""
      aria-hidden="true"
      className={`${className ?? ""} object-cover`}
    />
  );
}
