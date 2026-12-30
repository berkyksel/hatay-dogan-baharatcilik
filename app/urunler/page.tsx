import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/api-client";
import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/product-grid";
import { ApiError } from "@/components/api-error";
import { getCategories } from "@/lib/category-store";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ category?: string }> }): Promise<Metadata> {
  const { category } = await searchParams;
  return { title: (await getCategories()).find((item) => item.slug === category)?.name ?? "Tüm ürünler" };
}
export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const categories = await getCategories();
  const query = q?.trim() ?? "";
  let products: Product[] = [];
  let errorMessage: string | null = null;
  try {
    products = await getProducts(process.env.NEXT_PUBLIC_API_URL);
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Bilinmeyen bir bağlantı hatası.";
  }
  const activeCategory = categories.find((item) => item.slug === category);
  if (category) products = products.filter((product) => product.categorySlug === category);
  if (query) {
    const normalizedQuery = query.toLocaleLowerCase("tr");
    products = products.filter((product) =>
      [product.name, product.description, product.category]
        .some((value) => value.toLocaleLowerCase("tr").includes(normalizedQuery))
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-olive">Dükkân</p>
      <div className="mb-9 mt-2 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="font-serif text-4xl md:text-5xl">{activeCategory?.name ?? (query ? "Arama sonuçları" : "Tüm ürünler")}</h1><p className="mt-3 text-ink/60">Antakya’dan mutfağına, taze çekilmiş lezzetler.</p></div>
        <nav aria-label="Ürün kategorileri" className="flex flex-wrap gap-2 text-sm">
          {[{ slug: "", name: "Tümü" }, ...categories].map((item) => {
            const active = (category ?? "") === item.slug;
            return (
              <Link
                key={item.slug || "tumu"}
                href={item.slug ? `/urunler?category=${item.slug}` : "/urunler"}
                aria-current={active ? "page" : undefined}
                className={`rounded-full border px-4 py-2 transition ${active ? "border-ink bg-ink text-white" : "border-ink/15 hover:bg-white"}`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      {errorMessage ? <ApiError message={errorMessage} /> : <ProductGrid products={products} emptyMessage={query ? `“${query}” araması için ürün bulunamadı.` : undefined} />}
    </section>
  );
}
