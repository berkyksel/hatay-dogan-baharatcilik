export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  categorySlug: string;
  weight: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  imageUrl: string;
  featured: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type OrderItemInput = {
  productId: string;
  quantity: number;
};

export type CreateOrderInput = {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  items: OrderItemInput[];
};

export type Order = {
  id: string;
  status: "pending";
  customerName: string;
  email: string;
  phone: string;
  address: string;
  items: Array<OrderItemInput & { name: string; unitPrice: number }>;
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
};
