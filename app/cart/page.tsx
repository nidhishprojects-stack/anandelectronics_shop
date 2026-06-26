"use client";

import Link from "next/link";
import { useState } from "react";
import CartTable from "@/components/CartTable";
import CheckoutStepper from "@/components/CheckoutStepper";
import DeliveryForm, { DeliveryInfo } from "@/components/DeliveryForm";
import PaymentStep from "@/components/PaymentStep";
import OrderConfirmation from "@/components/OrderConfirmation";
import { formatLineTotal } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { CartItem } from "@/lib/whatsapp";

// Step IDs
const STEP_CART = 1;
const STEP_DELIVERY = 2;
const STEP_PAYMENT = 3;
const STEP_CONFIRMED = 4;

export default function CartPage() {
  const { items, itemCount, subtotal, clearCart } = useCart();

  const [step, setStep] = useState(STEP_CART);
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo | null>(null);
  const [paymentRef, setPaymentRef] = useState("");
  // Snapshot items & subtotal before clearing cart on payment success
  const [confirmedItems, setConfirmedItems] = useState<CartItem[]>([]);
  const [confirmedSubtotal, setConfirmedSubtotal] = useState(0);

  const handleDeliverySubmit = (info: DeliveryInfo) => {
    setDeliveryInfo(info);
    setStep(STEP_PAYMENT);
  };

  const handlePaymentSuccess = (ref: string) => {
    // Snapshot before clearing
    setConfirmedItems([...items]);
    setConfirmedSubtotal(subtotal);
    setPaymentRef(ref);
    clearCart();
    setStep(STEP_CONFIRMED);
  };

  const handleContinueShopping = () => {
    setStep(STEP_CART);
    setDeliveryInfo(null);
    setPaymentRef("");
    setConfirmedItems([]);
    setConfirmedSubtotal(0);
  };

  return (
    <div className="container-main py-10">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold text-primary">
          {step === STEP_CART && "Your Cart"}
          {step === STEP_DELIVERY && "Delivery Details"}
          {step === STEP_PAYMENT && "Secure Payment"}
          {step === STEP_CONFIRMED && "Order Confirmed! 🎉"}
        </h1>
        {step === STEP_CART && (
          <p className="mt-2 text-on-surface-variant">
            {itemCount > 0
              ? `${itemCount} item${itemCount === 1 ? "" : "s"} in your cart — ready to checkout.`
              : "Your cart is empty. Browse our products to add items."}
          </p>
        )}
      </div>

      {/* Stepper */}
      <CheckoutStepper currentStep={step} />

      {/* ── STEP 1: Cart Review ── */}
      {step === STEP_CART && (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <CartTable />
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
                <dd className="font-semibold text-primary">
                  Calculated at checkout
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex items-center justify-between border-t border-outline-variant pt-6">
              <span className="text-sm font-semibold uppercase tracking-wide text-on-surface-variant">
                Estimated Total
              </span>
              <span className="font-headline text-2xl font-bold text-primary">
                {formatLineTotal(subtotal, 1)}
              </span>
            </div>

            {items.length > 0 ? (
              <button
                className="btn-primary mt-6 w-full"
                onClick={() => setStep(STEP_DELIVERY)}
                type="button"
              >
                Proceed to Checkout →
              </button>
            ) : (
              <button
                className="btn-primary mt-6 w-full opacity-50"
                disabled
                type="button"
              >
                Proceed to Checkout
              </button>
            )}

            <Link className="btn-secondary mt-3 w-full" href="/products">
              Continue Shopping
            </Link>

            <div className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-on-surface-variant">
              <svg
                className="h-3.5 w-3.5 shrink-0 text-accent"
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
              <span>Secure online payment required before delivery</span>
            </div>
          </aside>
        </div>
      )}

      {/* ── STEP 2: Delivery Form ── */}
      {step === STEP_DELIVERY && (
        <div className="mx-auto max-w-2xl">
          <DeliveryForm
            onBack={() => setStep(STEP_CART)}
            onSubmit={handleDeliverySubmit}
          />
        </div>
      )}

      {/* ── STEP 3: Payment ── */}
      {step === STEP_PAYMENT && deliveryInfo && (
        <div className="mx-auto max-w-2xl">
          <PaymentStep
            deliveryInfo={deliveryInfo}
            items={items}
            onBack={() => setStep(STEP_DELIVERY)}
            onSuccess={handlePaymentSuccess}
            subtotal={subtotal}
          />
        </div>
      )}

      {/* ── STEP 4: Order Confirmed ── */}
      {step === STEP_CONFIRMED && deliveryInfo && (
        <OrderConfirmation
          deliveryInfo={deliveryInfo}
          items={confirmedItems}
          onContinueShopping={handleContinueShopping}
          paymentRef={paymentRef}
          subtotal={confirmedSubtotal}
        />
      )}
    </div>
  );
}
