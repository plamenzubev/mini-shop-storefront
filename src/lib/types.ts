export type ProductCategory = "backpacks" | "headphones" | "bottles" | "notebooks";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  color: string;
  rating: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
