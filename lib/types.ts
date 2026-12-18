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

