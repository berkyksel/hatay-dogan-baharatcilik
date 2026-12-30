export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  imageUrl: string;
  featured: boolean;
};


export type GalleryPhoto = {
  id: string;
  src: string;
  caption: string;
};

export type Category = {
  slug: string;
  name: string;
};
