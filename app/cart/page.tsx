"use client";

import Link from "next/link";
import { useState } from "react";
import CartTable from "@/components/CartTable";
import { formatLineTotal } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function CartPage() {
  const { items, itemCount, subtotal } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");

  const whatsappUrl =
    items.length > 0
      ? buildWhatsAppUrl(items, { customerName, notes })
      : undefined;

  return (
    <div className="container-main py-10">
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold text-primary">
          Your Cart
        </h1>
        <p className="mt-2 text-on-surface-variant">
          {itemCount > 0
            ? `${itemCount} item${itemCount === 1 ? "" : "s"} waiting for checkout.`
            : "Add products from the shop to place an order via WhatsApp."}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <CartTable />

          {items.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                aria-label="Your name"
                className="rounded border border-outline-variant px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Your name (optional)"
                type="text"
                value={customerName}
              />
              <input
                aria-label="Order notes"
                className="rounded border border-outline-variant px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Notes (optional)"
                type="text"
                value={notes}
              />
            </div>
          )}
        </div>

        <aside className="card h-fit p-6">
          <h2 className="font-headline text-xl font-bold text-primary">
            Order Summary
          </h2>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-on-surface-variant">
                Subtotal ({itemCount} items)
              </dt>
              <dd className="font-semibold text-primary">
                {formatLineTotal(subtotal, 1)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-on-surface-variant">Delivery</dt>
              <dd className="font-semibold text-primary">Contact for delivery</dd>
            </div>
          </dl>

          <div className="mt-6 flex items-center justify-between border-t border-outline-variant pt-6">
            <span className="text-sm font-semibold uppercase tracking-wide text-on-surface-variant">
              Total
            </span>
            <span className="font-headline text-2xl font-bold text-primary">
              {formatLineTotal(subtotal, 1)}
            </span>
          </div>

          {whatsappUrl ? (
            <a
              className="btn-primary mt-6 w-full"
              href={whatsappUrl}
              rel="noreferrer"
              target="_blank"
            >
              Order via WhatsApp
            </a>
          ) : (
            <button className="btn-primary mt-6 w-full opacity-50" disabled type="button">
              Order via WhatsApp
            </button>
          )}

          <Link className="btn-secondary mt-3 w-full" href="/products">
            Continue Shopping
          </Link>

          <p className="mt-4 text-center text-xs text-on-surface-variant">
            Orders are sent directly to Anand Electronics on WhatsApp. No online
            payment required.
          </p>
        </aside>
      </div>
    </div>
  );
}
