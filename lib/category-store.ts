import "server-only";
import { categories as defaults } from "@/lib/categories";
import { uniqueSlug } from "@/lib/slug";
import { readJson, updateJson } from "@/lib/store";
import type { Category } from "@/lib/types";

const FILE = "categories.json";
const initial: Category[] = [...defaults];

/** Panelde ilk değişiklik yapılana kadar `lib/categories.ts`, sonrasında kaydedilen liste geçerlidir. */
export function getCategories() {
  return readJson(FILE, initial);
}

const sameName = (a: string, b: string) => a.toLocaleLowerCase("tr") === b.toLocaleLowerCase("tr");

/** Kategoriyi listenin sonuna ekler; aynı adda kategori varsa false döner. */
export async function addCategory(name: string) {
  let added = false;
  await updateJson(FILE, initial, (categories) => {
    if (categories.some((category) => sameName(category.name, name))) return categories;
    added = true;
    return [...categories, { slug: uniqueSlug(name, categories), name }];
  });
  return added;
}

/** Adı değiştirir; adres (slug) aynı kalır. Aynı adda başka kategori varsa false döner. */
export async function renameCategory(slug: string, name: string) {
  let renamed = false;
  await updateJson(FILE, initial, (categories) => {
    if (categories.some((category) => category.slug !== slug && sameName(category.name, name))) return categories;
    renamed = true;
    return categories.map((category) => (category.slug === slug ? { ...category, name } : category));
  });
  return renamed;
}

export function deleteCategory(slug: string) {
  return updateJson(FILE, initial, (categories) => categories.filter((category) => category.slug !== slug));
}
