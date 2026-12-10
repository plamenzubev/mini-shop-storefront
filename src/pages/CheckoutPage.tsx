import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cart-store";
import { getProductById } from "@/lib/products";
import { formatCurrency } from "@/lib/format";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Името трябва да е поне 2 символа."),
  email: z.string().email("Въведете валиден имейл адрес."),
  address: z.string().min(5, "Въведете пълен адрес."),
  city: z.string().min(2, "Въведете град."),
  postalCode: z.string().min(4, "Въведете валиден пощенски код."),
  cardNumber: z
    .string()
    .regex(/^[\d\s]{16,19}$/, "Въведете номер на карта (16 цифри, демо - не се обработва реално плащане)."),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const navigate = useNavigate();

  const lines = items
    .map((item) => ({ item, product: getProductById(item.productId) }))
    .filter((line): line is { item: typeof line.item; product: NonNullable<typeof line.product> } =>
      Boolean(line.product)
    );
  const total = lines.reduce((sum, line) => sum + line.product.price * line.item.quantity, 0);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({ resolver: zodResolver(checkoutSchema) });

  function onSubmit() {
    const orderId = `MS-${Math.floor(100000 + Math.random() * 900000)}`;
    clear();
    navigate("/order-confirmation", { state: { orderId, total } });
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 text-center sm:px-6">
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Количката е празна</h1>
        <Link to="/" className="mt-3 inline-block text-blue-600 hover:underline dark:text-blue-400">
          &larr; Разгледай продуктите
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      <h1 className="mb-1 text-xl font-bold text-slate-900 dark:text-slate-100">Плащане</h1>
      <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
        Демо форма — не се обработва реално плащане.
      </p>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-[1.4fr_1fr]">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <Input label="Три имена" {...register("fullName")} error={errors.fullName?.message} />
          <Input label="Имейл" type="email" {...register("email")} error={errors.email?.message} />
          <Input label="Адрес" {...register("address")} error={errors.address?.message} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Град" {...register("city")} error={errors.city?.message} />
            <Input label="Пощенски код" {...register("postalCode")} error={errors.postalCode?.message} />
          </div>
          <Input
            label="Номер на карта"
            placeholder="4111 1111 1111 1111"
            {...register("cardNumber")}
            error={errors.cardNumber?.message}
          />
          <Button type="submit" disabled={isSubmitting}>
            Завърши поръчката &middot; {formatCurrency(total)}
          </Button>
        </form>

        <div className="h-fit rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/60">
          <h2 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Обобщение</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {lines.map(({ item, product }) => (
              <li key={product.id} className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>
                  {product.name} &times; {item.quantity}
                </span>
                <span>{formatCurrency(product.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-slate-200 pt-3 font-semibold text-slate-900 dark:border-slate-700 dark:text-slate-100">
            <span>Общо</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
