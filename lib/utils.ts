import { Category } from "@/lib/types";

const categoryIcons: Record<Category, string> = {
  "Development Boards": "🧠",
  Sensors: "📡",
  "Motors & Actuators": "⚙️",
  Displays: "🖥️",
  "Communication Modules": "📶",
  "Power & Adapters": "🔌",
  "Tools & Equipment": "🛠️",
  "Components & Accessories": "🔧",
};

export function getCategoryIcon(category: Category): string {
  return categoryIcons[category];
}

export function titleCase(text: string): string {
  return text
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
