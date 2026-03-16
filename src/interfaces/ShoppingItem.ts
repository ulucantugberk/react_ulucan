export interface ShoppingItem {
  id: number;
  name: string;
  quantity: number;
  category: string;
  completed: boolean;
}

export type Category = "Sebze & Meyve" | "Et & Tavuk" | "Süt Ürünleri" | "Temel Gıda" | "Temizlik" | "Diğer";

export const CATEGORIES: Category[] = [
  "Sebze & Meyve",
  "Et & Tavuk",
  "Süt Ürünleri",
  "Temel Gıda",
  "Temizlik",
  "Diğer",
];
