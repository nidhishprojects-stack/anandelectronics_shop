"use client";

import { formatLineTotal } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function CartTable() {
  const { items, removeItem, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <div className="card p-10 text-center">
        <p className="font-headline text-2xl font-bold text-primary">
          Your cart is empty
        </p>
        <p className="mt-2 text-on-surface-variant">
          Browse our products and add items to place an order via WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="hidden grid-cols-[1fr_120px_120px] gap-4 border-b border-outline-variant px-6 py-4 text-xs font-semibold uppercase tracking-wide text-on-surface-variant md:grid">
        <span>Product</span>
        <span className="text-center">Quantity</span>
        <span className="text-right">Total</span>
      </div>

      <ul className="divide-y divide-outline-variant">
        {items.map((item) => (
          <li
            key={item.productId}
            className="grid gap-4 px-4 py-5 md:grid-cols-[1fr_120px_120px] md:items-center md:px-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-surface-container-low text-xl">
                📦
              </div>
              <div>
                <h3 className="font-headline text-base font-semibold text-primary">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-on-surface-variant">
                  {formatLineTotal(item.price, 1)}
                  {item.priceUnit === "meter" ? "/mt" : ""}
                </p>
                <button
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-error transition hover:underline"
                  onClick={() => removeItem(item.productId)}
                  type="button"
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="flex items-center justify-start md:justify-center">
              <div className="inline-flex items-center rounded border border-outline-variant bg-surface">
                <button
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="px-3 py-2 text-lg leading-none text-on-surface-variant transition hover:bg-surface-container-low"
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  type="button"
                >
                  −
                </button>
                <span className="min-w-10 px-2 text-center text-sm font-semibold">
                  {item.quantity}
                </span>
                <button
                  aria-label={`Increase quantity of ${item.name}`}
                  className="px-3 py-2 text-lg leading-none text-on-surface-variant transition hover:bg-surface-container-low"
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  type="button"
                >
                  +
                </button>
              </div>
            </div>

            <p className="text-right text-base font-semibold text-primary">
              {formatLineTotal(item.price, item.quantity)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
