"use client";

import { useState } from "react";
import { CartItem } from "@/lib/whatsapp";
import { formatLineTotal } from "@/lib/products";
import { DeliveryInfo } from "@/components/DeliveryForm";

interface PaymentStepProps {
  items: CartItem[];
  subtotal: number;
  deliveryInfo: DeliveryInfo;
  onSuccess: (paymentRef: string) => void;
  onBack: () => void;
}

const paymentMethods = [
  { id: "upi", label: "UPI / PhonePe / GPay", icon: "📱" },
  { id: "card", label: "Credit / Debit Card", icon: "💳" },
  { id: "netbanking", label: "Net Banking", icon: "🏦" },
];

export default function PaymentStep({
  items,
  subtotal,
  deliveryInfo,
  onSuccess,
  onBack,
}: PaymentStepProps) {
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [isPaying, setIsPaying] = useState(false);

  const handlePay = () => {
    setIsPaying(true);
    // Simulate payment processing (replace with real Razorpay integration)
    setTimeout(() => {
      const ref = "AE" + Date.now().toString(36).toUpperCase();
      setIsPaying(false);
      onSuccess(ref);
    }, 2500);
  };

  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-card md:p-8">
      <h2 className="font-headline text-2xl font-bold text-primary">
        Secure Payment
      </h2>
      <p className="mt-1 text-sm text-on-surface-variant">
        Complete your payment to confirm your order with Anand Electronics.
      </p>

      {/* Delivery summary */}
      <div className="mt-6 rounded-lg border border-outline-variant bg-surface-container-low p-4 text-sm">
        <p className="font-semibold text-primary">Delivering to:</p>
        <p className="mt-1 text-on-surface-variant">
          {deliveryInfo.fullName} · {deliveryInfo.phone}
        </p>
        <p className="text-on-surface-variant">
          {deliveryInfo.buildingNumber}, {deliveryInfo.address}
        </p>
      </div>

      {/* Order items */}
      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-on-surface-variant">
          Order Summary
        </h3>
        <ul className="divide-y divide-outline-variant rounded-lg border border-outline-variant">
          {items.map((item) => (
            <li
              key={item.productId}
              className="flex items-center justify-between px-4 py-3 text-sm"
            >
              <span className="text-primary">
                {item.name}{" "}
                <span className="text-on-surface-variant">×{item.quantity}</span>
              </span>
              <span className="font-semibold text-primary">
                {formatLineTotal(item.price, item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-accent/10 px-4 py-3">
          <span className="font-semibold uppercase tracking-wide text-accent">
            Total
          </span>
          <span className="font-headline text-xl font-bold text-accent">
            {formatLineTotal(subtotal, 1)}
          </span>
        </div>
      </div>

      {/* Payment method selector */}
      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-on-surface-variant">
          Payment Method
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {paymentMethods.map((method) => (
            <label
              key={method.id}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 p-4 transition ${
                selectedMethod === method.id
                  ? "border-accent bg-accent/5"
                  : "border-outline-variant hover:border-accent/40"
              }`}
              htmlFor={`method-${method.id}`}
            >
              <input
                checked={selectedMethod === method.id}
                className="sr-only"
                id={`method-${method.id}`}
                name="payment-method"
                type="radio"
                value={method.id}
                onChange={() => setSelectedMethod(method.id)}
              />
              <span className="text-xl">{method.icon}</span>
              <span className="text-sm font-semibold text-primary">
                {method.label}
              </span>
              {selectedMethod === method.id && (
                <svg
                  className="ml-auto h-4 w-4 shrink-0 text-accent"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    clipRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    fillRule="evenodd"
                  />
                </svg>
              )}
            </label>
          ))}
        </div>
      </div>

      {/* Security note */}
      <div className="mt-4 flex items-center gap-2 rounded-lg bg-surface-container-low px-4 py-3 text-xs text-on-surface-variant">
        <svg
          className="h-4 w-4 shrink-0 text-accent"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          Payments are processed securely. Your card details are never stored.
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button
          className="btn-secondary order-2 sm:order-1"
          disabled={isPaying}
          onClick={onBack}
          type="button"
        >
          ← Change Details
        </button>
        <button
          className="btn-primary order-1 min-w-[180px] sm:order-2"
          disabled={isPaying}
          onClick={handlePay}
          type="button"
        >
          {isPaying ? (
            <span className="flex items-center gap-2">
              <svg
                className="h-4 w-4 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  fill="currentColor"
                />
              </svg>
              Processing…
            </span>
          ) : (
            <>
              Pay {formatLineTotal(subtotal, 1)} →
            </>
          )}
        </button>
      </div>
    </div>
  );
}
