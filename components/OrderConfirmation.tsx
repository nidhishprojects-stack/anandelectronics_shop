"use client";

import Link from "next/link";
import { CartItem } from "@/lib/whatsapp";
import { formatLineTotal } from "@/lib/products";
import { DeliveryInfo } from "@/components/DeliveryForm";

interface OrderConfirmationProps {
  items: CartItem[];
  subtotal: number;
  deliveryInfo: DeliveryInfo;
  paymentRef: string;
  onContinueShopping: () => void;
}

export default function OrderConfirmation({
  items,
  subtotal,
  deliveryInfo,
  paymentRef,
  onContinueShopping,
}: OrderConfirmationProps) {
  const orderDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-2xl">
      {/* Success header */}
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
          <svg
            className="h-10 w-10 text-accent"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2 className="mt-4 font-headline text-3xl font-bold text-primary">
          Order Confirmed!
        </h2>
        <p className="mt-2 text-on-surface-variant">
          Thank you, {deliveryInfo.fullName}. Your payment was successful and your
          order is being processed.
        </p>
      </div>

      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-card md:p-8">
        {/* Order metadata */}
        <div className="mb-6 flex flex-wrap gap-4">
          <div className="rounded-lg bg-accent/10 px-4 py-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              Payment Reference
            </p>
            <p className="mt-0.5 font-mono font-bold text-primary">{paymentRef}</p>
          </div>
          <div className="rounded-lg bg-surface-container-low px-4 py-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
              Order Date
            </p>
            <p className="mt-0.5 font-semibold text-primary">{orderDate}</p>
          </div>
          <div className="rounded-lg bg-surface-container-low px-4 py-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
              Status
            </p>
            <p className="mt-0.5 font-semibold text-accent">✓ Payment Received</p>
          </div>
        </div>

        {/* Customer details */}
        <div className="mb-6 rounded-lg border border-outline-variant p-4">
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-on-surface-variant">
            Delivery Details
          </h3>
          <div className="grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <p className="font-semibold text-primary">{deliveryInfo.fullName}</p>
              <p className="text-on-surface-variant">{deliveryInfo.phone}</p>
              <p className="text-on-surface-variant">{deliveryInfo.email}</p>
            </div>
            <div>
              <p className="font-semibold text-primary">
                {deliveryInfo.buildingNumber}
              </p>
              <p className="text-on-surface-variant">{deliveryInfo.address}</p>
            </div>
          </div>
        </div>

        {/* Product list */}
        <div className="mb-6">
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-on-surface-variant">
            Products Ordered
          </h3>
          <ul className="divide-y divide-outline-variant rounded-lg border border-outline-variant">
            {items.map((item, index) => (
              <li
                key={item.productId}
                className="flex items-center justify-between px-4 py-3 text-sm"
              >
                <div>
                  <span className="mr-2 text-xs font-bold text-on-surface-variant">
                    {index + 1}.
                  </span>
                  <span className="font-semibold text-primary">{item.name}</span>
                  <span className="ml-2 text-on-surface-variant">
                    × {item.quantity}
                  </span>
                </div>
                <span className="font-semibold text-primary">
                  {formatLineTotal(item.price, item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-accent/10 px-4 py-3">
            <span className="font-bold uppercase tracking-wide text-accent">
              Total Paid
            </span>
            <span className="font-headline text-2xl font-bold text-accent">
              {formatLineTotal(subtotal, 1)}
            </span>
          </div>
        </div>

        {/* Info note */}
        <div className="mb-6 rounded-lg border border-outline-variant bg-surface-container-low p-4 text-sm text-on-surface-variant">
          <p>
            📦 Our team at Anand Electronics will prepare and dispatch your order
            shortly. For queries, contact us at{" "}
            <span className="font-semibold text-primary">+91 9842038051</span>.
          </p>
        </div>

        <button
          className="btn-primary w-full"
          onClick={onContinueShopping}
          type="button"
        >
          Continue Shopping →
        </button>
      </div>
    </div>
  );
}
