import productsData from "@/data/products.json";
import { FEATURED_PRODUCT_IDS, Product } from "@/lib/types";

export const products: Product[] = productsData as Product[];

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getFeaturedProducts(): Product[] {
  return FEATURED_PRODUCT_IDS.map((id) => getProductById(id)).filter(
    (product): product is Product => product !== undefined
  );
}

export function formatPrice(price: number, unit: Product["priceUnit"]): string {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: price % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price);

  return unit === "meter" ? `${formatted}/mt` : formatted;
}

export function formatLineTotal(price: number, quantity: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price * quantity);
}
