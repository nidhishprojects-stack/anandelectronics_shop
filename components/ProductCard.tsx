"use client";

import Image from "next/image";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/products";
import { getCategoryIcon } from "@/lib/utils";
import { useCart } from "@/lib/cart";

interface ProductCardProps {
  product: Product;
  badge?: string;
  layout?: "grid" | "list";
}

export default function ProductCard({
  product,
  badge,
  layout = "grid",
}: ProductCardProps) {
  const { addItem } = useCart();

  const handleAdd = () => {
    if (product.inStock) {
      addItem(product);
    }
  };

  if (layout === "list") {
    return (
      <article className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-container-low">
            {product.image ? (
              <Image
                alt={product.name}
                className="object-cover"
                fill
                sizes="64px"
                src={product.image}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-2xl">
                {getCategoryIcon(product.category)}
              </div>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
              {product.category}
            </p>
            <h3 className="mt-1 font-headline text-lg font-semibold text-primary">
              {product.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-primary">
              {formatPrice(product.price, product.priceUnit)}
            </p>
          </div>
        </div>
        <ProductActionButton inStock={product.inStock} onAdd={handleAdd} />
      </article>
    );
  }

  return (
    <article className="card relative flex h-full flex-col overflow-hidden">
      {badge && (
        <span className="absolute left-3 top-3 z-10 rounded bg-accent px-2 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          {badge}
        </span>
      )}
      {!product.inStock && (
        <span className="absolute left-3 top-3 z-10 rounded bg-secondary px-2 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          Out of Stock
        </span>
      )}

      <div className="relative aspect-square overflow-hidden bg-surface-container-low">
        {product.image ? (
          <Image
            alt={product.name}
            className="object-cover transition-transform duration-300 hover:scale-105"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            src={product.image}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl">
            {getCategoryIcon(product.category)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
          {product.category}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-[3rem] font-headline text-base font-semibold leading-snug text-primary">
          {product.name}
        </h3>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p className="text-lg font-bold text-primary">
            {formatPrice(product.price, product.priceUnit)}
          </p>
          <ProductActionButton compact inStock={product.inStock} onAdd={handleAdd} />
        </div>
      </div>
    </article>
  );
}

function ProductActionButton({
  inStock,
  onAdd,
  compact = false,
}: {
  inStock: boolean;
  onAdd: () => void;
  compact?: boolean;
}) {
  if (!inStock) {
    return (
      <button
        className="rounded bg-surface-container px-4 py-2 text-sm font-semibold text-on-surface-variant"
        disabled
        type="button"
      >
        Notify Me
      </button>
    );
  }

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded bg-accent font-semibold text-white transition hover:bg-[#236263] ${
        compact ? "px-3 py-2 text-sm" : "px-5 py-2.5 text-sm"
      }`}
      onClick={onAdd}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
      Add
    </button>
  );
}
