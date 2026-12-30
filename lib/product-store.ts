import "server-only";
import { randomUUID } from "node:crypto";
import { products as catalog } from "@/lib/catalog";
import { getCategories } from "@/lib/category-store";
import { uniqueSlug } from "@/lib/slug";
import { readJson, updateJson } from "@/lib/store";
import type { Product } from "@/lib/types";
import { removeUpload, withUpload } from "@/lib/uploads";

const FILE = "products.json";

export type ProductChanges = Pick<Product, "price" | "compareAtPrice" | "stock" | "featured">;
export type ProductDetails = ProductChanges & Pick<Product, "name" | "description" | "category" | "categorySlug">;

/** Panelde ilk değişiklik yapılana kadar `lib/catalog.ts`, sonrasında kaydedilen tam liste geçerlidir. */
export async function getLocalProducts(): Promise<Product[]> {
  const [products, categories] = await Promise.all([readJson<Product[]>(FILE, catalog), getCategories()]);
  // Kategori adı panelden değişebildiği için kayıttan değil, güncel listeden okunur.
  const names = new Map(categories.map((category) => [category.slug, category.name]));
  return products.map((product) => ({ ...product, category: names.get(product.categorySlug) ?? product.category }));
}

export function moveProducts(fromCategory: string, toCategory: string) {
  return updateJson<Product[]>(FILE, catalog, (products) =>
    products.map((product) => (product.categorySlug === fromCategory ? { ...product, categorySlug: toCategory } : product))
  );
}

/** Yeni ürün listenin başına eklenir. */
export function addProduct(product: ProductDetails, image: Buffer) {
  return withUpload(image, (imageUrl) =>
    updateJson<Product[]>(FILE, catalog, (products) => [
      { ...product, id: randomUUID(), slug: uniqueSlug(product.name, products), imageUrl },
      ...products
    ])
  );
}

/** Ürün bulunamazsa false döner. */
export async function saveProduct(id: string, change: ProductChanges & Partial<Product>) {
  let found = false;
  await updateJson<Product[]>(FILE, catalog, (products) => {
    found = products.some((product) => product.id === id);
    return products.map((product) => (product.id === id ? { ...product, ...change } : product));
  });
  return found;
}

/**
 * Ürünün tüm bilgilerini günceller; `image` verilmezse fotoğraf aynı kalır. Ürün bulunamazsa false döner.
 * Ad değişse de ürünün adresi (slug) değişmez, paylaşılmış bağlantılar bozulmaz.
 */
export async function editProduct(id: string, details: ProductDetails, image: Buffer | null) {
  if (!image) return saveProduct(id, details);

  const previous = (await getLocalProducts()).find((product) => product.id === id);
  if (!previous) return false;
  await withUpload(image, async (imageUrl) => {
    if (!(await saveProduct(id, { ...details, imageUrl }))) throw new Error("Ürün kaydedilirken silinmiş.");
  });
  await removeUpload(previous.imageUrl);
  return true;
}

export async function deleteProduct(id: string) {
  let removed: Product | undefined;
  await updateJson<Product[]>(FILE, catalog, (products) => {
    removed = products.find((product) => product.id === id);
    return products.filter((product) => product.id !== id);
  });
  if (removed) await removeUpload(removed.imageUrl);
}
