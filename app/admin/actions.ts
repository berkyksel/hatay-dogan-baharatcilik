"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin, signIn, signOut } from "@/lib/auth";
import { addCategory, deleteCategory, getCategories, renameCategory } from "@/lib/category-store";
import { addPhoto, deletePhoto, movePhoto, setCaption } from "@/lib/gallery";
import { addProduct, deleteProduct, editProduct, getLocalProducts, moveProducts, saveProduct, type ProductChanges, type ProductDetails } from "@/lib/product-store";

export type ActionResult = { error: string | null };
export type LoginState = { error: string | null; username: string };

const text = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
};

/** Her değişiklik buradan geçer: önce oturum denetlenir, sonra kaydedilip sayfalar tazelenir. */
async function asAdmin(change: () => Promise<string | void>): Promise<ActionResult> {
  if (!(await isAdmin())) return { error: "Oturumunuz sona ermiş. Sayfayı yenileyip tekrar giriş yapın." };
  try {
    const error = await change();
    if (error) return { error };
  } catch (error) {
    console.error("Panel kaydı başarısız:", error);
    return { error: "Kaydedilemedi. Biraz sonra tekrar deneyin; sürerse sunucunun veri deposunu kontrol edin." };
  }
  revalidatePath("/", "layout");
  return { error: null };
}

export async function loginAction(_state: LoginState, formData: FormData): Promise<LoginState> {
  const username = text(formData, "username");
  const password = formData.get("password");
  const error = await signIn(username, typeof password === "string" ? password : "");
  if (error) return { error, username };
  redirect("/admin");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin");
}

/** Fotoğrafı ya da hata mesajını döndürür. */
async function readPhoto(formData: FormData): Promise<Buffer | string> {
  const file = formData.get("photo");
  if (!(file instanceof File) || file.size === 0) return "Fotoğraf seçilmedi.";
  const image = Buffer.from(await file.arrayBuffer());
  // Panel her fotoğrafı JPEG'e çevirip gönderir; başka içerik kabul edilmez.
  if (image[0] !== 0xff || image[1] !== 0xd8 || image[2] !== 0xff) return "Fotoğraf biçimi desteklenmiyor.";
  return image;
}

export async function uploadPhotoAction(formData: FormData) {
  return asAdmin(async () => {
    const image = await readPhoto(formData);
    if (typeof image === "string") return image;
    await addPhoto(image, text(formData, "caption").slice(0, 120));
  });
}

export async function saveCaptionAction(id: string, caption: string) {
  return asAdmin(() => setCaption(String(id), String(caption).trim().slice(0, 120)));
}

export async function movePhotoAction(id: string, direction: "first" | "up" | "down") {
  return asAdmin(() => movePhoto(String(id), direction));
}

export async function deletePhotoAction(id: string) {
  return asAdmin(() => deletePhoto(String(id)));
}

/** Fiyat, stok ve öne çıkarma alanlarını ya da hata mesajını döndürür. */
function readProductChanges(formData: FormData): ProductChanges | string {
  const price = Number(text(formData, "price"));
  if (!(price > 0 && price <= 1_000_000)) return "Geçerli bir fiyat girin.";

  const compareText = text(formData, "compareAtPrice");
  const compareAtPrice = compareText ? Number(compareText) : undefined;
  if (compareAtPrice !== undefined && !(compareAtPrice > price && compareAtPrice <= 1_000_000)) {
    return "Eski fiyat, satış fiyatından yüksek olmalı.";
  }

  const stockText = text(formData, "stock");
  const stock = Number(stockText);
  if (!stockText || !Number.isInteger(stock) || stock < 0 || stock > 1_000_000) return "Stok 0 veya daha büyük bir tam sayı olmalı.";

  return { price, compareAtPrice, stock, featured: formData.get("featured") === "on" };
}

/** Ürün formundaki tüm bilgileri ya da hata mesajını döndürür. */
async function readProductDetails(formData: FormData): Promise<ProductDetails | string> {
  const name = text(formData, "name").slice(0, 100);
  const description = text(formData, "description").slice(0, 1000);
  const categorySlug = text(formData, "categorySlug");
  if (!name) return "Ürün adı yazın.";
  if (!description) return "Açıklama yazın.";
  const category = (await getCategories()).find((item) => item.slug === categorySlug);
  if (!category) return "Kategori seçin.";

  const changes = readProductChanges(formData);
  return typeof changes === "string" ? changes : { name, description, category: category.name, categorySlug, ...changes };
}

export async function addProductAction(formData: FormData) {
  return asAdmin(async () => {
    const details = await readProductDetails(formData);
    if (typeof details === "string") return details;
    const image = await readPhoto(formData);
    if (typeof image === "string") return image;
    await addProduct(details, image);
  });
}

export async function editProductAction(formData: FormData) {
  return asAdmin(async () => {
    const details = await readProductDetails(formData);
    if (typeof details === "string") return details;
    const image = formData.has("photo") ? await readPhoto(formData) : null;
    if (typeof image === "string") return image;
    if (!(await editProduct(text(formData, "id"), details, image))) return "Ürün bulunamadı. Sayfayı yenileyin.";
  });
}

export async function saveProductAction(formData: FormData) {
  return asAdmin(async () => {
    const changes = readProductChanges(formData);
    if (typeof changes === "string") return changes;
    if (!(await saveProduct(text(formData, "id"), changes))) return "Ürün bulunamadı. Sayfayı yenileyin.";
  });
}

export async function deleteProductAction(id: string) {
  return asAdmin(() => deleteProduct(String(id)));
}

export async function addCategoryAction(name: string) {
  return asAdmin(async () => {
    const trimmed = String(name).trim().slice(0, 60);
    if (!trimmed) return "Kategori adı yazın.";
    if (!(await addCategory(trimmed))) return "Bu adda bir kategori zaten var.";
  });
}

export async function renameCategoryAction(slug: string, name: string) {
  return asAdmin(async () => {
    const trimmed = String(name).trim().slice(0, 60);
    if (!trimmed) return "Kategori adı yazın.";
    if (!(await renameCategory(String(slug), trimmed))) return "Bu adda başka bir kategori var.";
  });
}

/** Kategoride ürün varsa önce `target` kategorisine taşınır; ürünler hiçbir zaman silinmez. */
export async function deleteCategoryAction(slug: string, target: string) {
  return asAdmin(async () => {
    if ((await getLocalProducts()).some((product) => product.categorySlug === slug)) {
      const valid = target !== slug && (await getCategories()).some((category) => category.slug === target);
      if (!valid) return "Ürünlerin taşınacağı kategoriyi seçin.";
      await moveProducts(slug, target);
    }
    await deleteCategory(slug);
  });
}
