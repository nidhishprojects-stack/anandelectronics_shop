"use client";

import { useState } from "react";

export interface DeliveryInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  buildingNumber: string;
}

interface DeliveryFormProps {
  onSubmit: (info: DeliveryInfo) => void;
  onBack: () => void;
}

function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  error,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-primary" htmlFor={id}>
        {label} {required && <span className="text-error">*</span>}
      </label>
      <input
        autoComplete={autoComplete}
        className={`rounded-lg border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
          error
            ? "border-error focus:border-error focus:ring-error/20"
            : "border-outline-variant focus:border-accent focus:ring-accent/20"
        }`}
        id={id}
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
}

export default function DeliveryForm({ onSubmit, onBack }: DeliveryFormProps) {
  const [form, setForm] = useState<DeliveryInfo>({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    buildingNumber: "",
  });
  const [errors, setErrors] = useState<Partial<DeliveryInfo>>({});
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedNoRefund, setAgreedNoRefund] = useState(false);
  const [checkboxError, setCheckboxError] = useState("");

  const set = (field: keyof DeliveryInfo) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<DeliveryInfo> = {};

    if (!form.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!form.address.trim()) newErrors.address = "Delivery address is required.";
    if (!form.buildingNumber.trim())
      newErrors.buildingNumber = "Building / house number is required.";

    setErrors(newErrors);

    if (!agreedTerms || !agreedNoRefund) {
      setCheckboxError("You must check both boxes to continue.");
      return false;
    } else {
      setCheckboxError("");
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  return (
    <form
      id="delivery-form"
      noValidate
      onSubmit={handleSubmit}
      className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-card md:p-8"
    >
      <h2 className="font-headline text-2xl font-bold text-primary">
        Delivery Information
      </h2>
      <p className="mt-1 text-sm text-on-surface-variant">
        We need your details to deliver your order to your doorstep.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <InputField
          autoComplete="name"
          error={errors.fullName}
          id="fullName"
          label="Full Name"
          onChange={set("fullName")}
          placeholder="e.g. Ramesh Kumar"
          required
          value={form.fullName}
        />
        <InputField
          autoComplete="tel"
          error={errors.phone}
          id="phone"
          label="Phone Number"
          onChange={set("phone")}
          placeholder="e.g. 9876543210"
          required
          type="tel"
          value={form.phone}
        />
        <div className="sm:col-span-2">
          <InputField
            autoComplete="email"
            error={errors.email}
            id="email"
            label="Email Address"
            onChange={set("email")}
            placeholder="e.g. ramesh@example.com"
            required
            type="email"
            value={form.email}
          />
        </div>
        <div className="sm:col-span-2">
          <InputField
            autoComplete="street-address"
            error={errors.address}
            id="address"
            label="Full Address"
            onChange={set("address")}
            placeholder="Street, Area, City, State, PIN Code"
            required
            value={form.address}
          />
        </div>
        <div className="sm:col-span-2">
          <InputField
            error={errors.buildingNumber}
            id="buildingNumber"
            label="Building / House Number"
            onChange={set("buildingNumber")}
            placeholder="e.g. Flat 4B, Sunrise Apartments"
            required
            value={form.buildingNumber}
          />
        </div>
      </div>

      {/* Agreement Checkboxes */}
      <div className="mt-8 space-y-4 rounded-lg border border-outline-variant bg-surface-container-low p-5">
        <label
          className="flex cursor-pointer items-start gap-3"
          htmlFor="agreeTerms"
        >
          <input
            checked={agreedTerms}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-accent"
            id="agreeTerms"
            type="checkbox"
            onChange={(e) => {
              setAgreedTerms(e.target.checked);
              setCheckboxError("");
            }}
          />
          <span className="text-sm font-bold text-error">
            I agree with the terms
          </span>
        </label>

        <label
          className="flex cursor-pointer items-start gap-3"
          htmlFor="agreeNoRefund"
        >
          <input
            checked={agreedNoRefund}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-accent"
            id="agreeNoRefund"
            type="checkbox"
            onChange={(e) => {
              setAgreedNoRefund(e.target.checked);
              setCheckboxError("");
            }}
          />
          <span className="text-xs font-bold text-on-surface">No refunds.</span>
        </label>

        {checkboxError && (
          <p className="text-xs font-medium text-error">{checkboxError}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button
          className="btn-secondary order-2 sm:order-1"
          onClick={onBack}
          type="button"
        >
          ← Back to Cart
        </button>
        <button
          className="btn-primary order-1 sm:order-2"
          form="delivery-form"
          type="submit"
        >
          Proceed to Payment →
        </button>
      </div>
    </form>
  );
}
