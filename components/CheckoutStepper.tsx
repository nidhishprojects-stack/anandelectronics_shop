"use client";

interface CheckoutStepperProps {
  currentStep: number; // 1 = Cart, 2 = Delivery, 3 = Payment, 4 = Confirmed
}

const steps = [
  { id: 1, label: "Cart" },
  { id: 2, label: "Delivery" },
  { id: 3, label: "Payment" },
  { id: 4, label: "Confirmed" },
];

export default function CheckoutStepper({ currentStep }: CheckoutStepperProps) {
  return (
    <nav aria-label="Checkout steps" className="mb-10">
      <ol className="flex items-center justify-center gap-0">
        {steps.map((step, index) => {
          const isDone = currentStep > step.id;
          const isActive = currentStep === step.id;
          const isLast = index === steps.length - 1;

          return (
            <li key={step.id} className="flex items-center">
              {/* Step circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-300 ${
                    isDone
                      ? "border-accent bg-accent text-white"
                      : isActive
                      ? "border-accent bg-white text-accent shadow-md"
                      : "border-outline-variant bg-surface-container-low text-on-surface-variant"
                  }`}
                >
                  {isDone ? (
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    step.id
                  )}
                </div>
                <span
                  className={`mt-1.5 text-xs font-semibold ${
                    isActive
                      ? "text-accent"
                      : isDone
                      ? "text-accent"
                      : "text-on-surface-variant"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {!isLast && (
                <div
                  className={`mx-2 mb-5 h-0.5 w-16 transition-all duration-500 sm:w-24 ${
                    currentStep > step.id ? "bg-accent" : "bg-outline-variant"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
