export const CATEGORIES = [
  "Development Boards",
  "Sensors",
  "Motors & Actuators",
  "Displays",
  "Communication Modules",
  "Power & Adapters",
  "Tools & Equipment",
  "Components & Accessories",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type PriceUnit = "pc" | "meter";

export interface Product {
  id: number;
  name: string;
  price: number;
  priceUnit: PriceUnit;
  category: Category;
  inStock: boolean;
  image?: string;
}

export const FEATURED_PRODUCT_IDS = [7, 10, 14, 31];

export const SHOP_WHATSAPP = "919842038051";

export const SHOP_INFO = {
  name: "Anand Electronics",
  tagline: "Quality Electronics for Students & Industry",
  location: "Madurai, Tamil Nadu",
  established: 2005,
  phone: "+91 9842038051",
  email: "anandelectronics.mdu@gmail.com",
  about:
    "Anand Electronics was established in 2005 in Madurai dealing with all industrial electronics components covering the entire region of Tamil Nadu. By 2008 the company expanded into student project kits and special sensors for electronics enthusiasts.",
};
