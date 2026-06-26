import { SHOP_WHATSAPP } from "@/lib/types";

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  priceUnit: "pc" | "meter";
  quantity: number;
}

export interface DeliveryDetails {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  buildingNumber?: string;
}

export interface WhatsAppOrderOptions {
  customerName?: string;
  notes?: string;
  delivery?: DeliveryDetails;
  paymentRef?: string;
}

export function buildWhatsAppMessage(
  items: CartItem[],
  options: WhatsAppOrderOptions = {}
): string {
  const lines = items.map(
    (item, index) =>
      `${index + 1}. ${item.name} x ${item.quantity} — ${formatInr(item.price * item.quantity)}`
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const sections = [
    "Hello Anand Electronics,",
    "",
    "I would like to place an order:",
    "",
    ...lines,
    "",
    `Estimated total: ${formatInr(subtotal)}`,
  ];

  // Delivery details
  const { delivery } = options;
  if (delivery) {
    sections.push("", "── Delivery Details ──");
    if (delivery.fullName) sections.push(`Name: ${delivery.fullName}`);
    if (delivery.phone) sections.push(`Phone: ${delivery.phone}`);
    if (delivery.email) sections.push(`Email: ${delivery.email}`);
    if (delivery.buildingNumber)
      sections.push(`Building/House: ${delivery.buildingNumber}`);
    if (delivery.address) sections.push(`Address: ${delivery.address}`);
  }

  if (options.paymentRef) {
    sections.push("", `Payment Reference: ${options.paymentRef}`);
    sections.push("Payment Status: ✓ Paid Online");
  }

  if (options.notes?.trim()) {
    sections.push("", `Notes: ${options.notes.trim()}`);
  }

  sections.push("", "Thank you!");

  return sections.join("\n");
}

export function buildWhatsAppUrl(
  items: CartItem[],
  options: WhatsAppOrderOptions = {}
): string {
  const message = buildWhatsAppMessage(items, options);
  return `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0);
}

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
