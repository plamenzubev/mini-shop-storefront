import type { Product } from "@/lib/types";

export function ProductThumb({ product, className }: { product: Product; className?: string }) {
  return (
    <div
      className={className}
      style={{
        background: `linear-gradient(135deg, ${product.color}, ${product.color}cc)`,
      }}
      aria-hidden="true"
    >
      <span className="flex h-full w-full items-center justify-center text-3xl font-bold text-white/90">
        {product.name.charAt(0)}
      </span>
    </div>
  );
}
