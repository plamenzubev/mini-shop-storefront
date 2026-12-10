export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  color: string;
  rating: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
