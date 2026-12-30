import { redirect } from "next/navigation";
import { AdminHeader } from "@/components/admin/admin-header";
import { CategoryBar } from "@/components/admin/category-bar";
import { CategorySection } from "@/components/admin/category-section";
import { isAdmin } from "@/lib/auth";
import { getCategories } from "@/lib/category-store";
import { getLocalProducts } from "@/lib/product-store";

export default async function AdminProductsPage() {
  if (!(await isAdmin())) redirect("/admin");
  const [products, categories] = await Promise.all([getLocalProducts(), getCategories()]);

  return (
    <>
      <AdminHeader active="/admin/urunler" />
      <h1 className="font-serif text-4xl">Ürünler</h1>
      <p className="mb-5 mt-2 max-w-2xl text-sm leading-6 text-ink/65">
        Ürün eklemek için kategorisindeki “Ürün ekle” düğmesini kullanın; ad, açıklama, fotoğraf ve kategori için “Düzenle”ye basın. Eski fiyat girilen ürün sitede “İndirimde” görünür. Öne çıkarılan ürünlerin listedeki ilk dördü anasayfada gösterilir.
      </p>
      {process.env.NEXT_PUBLIC_API_URL && (
        <p role="alert" className="mb-6 rounded-2xl bg-white p-5 text-sm">Site ürünleri harici bir API’den okuyor; buradaki değişiklikler sitede görünmez.</p>
      )}
      <CategoryBar
        categories={categories.map((category) => ({
          ...category,
          productCount: products.filter((product) => product.categorySlug === category.slug).length
        }))}
      />
      {categories.map((category) => (
        <CategorySection key={category.slug} category={category} categories={categories} products={products.filter((product) => product.categorySlug === category.slug)} />
      ))}
    </>
  );
}
