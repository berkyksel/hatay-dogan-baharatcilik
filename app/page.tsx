import Link from "next/link";
import { getProducts } from "@/lib/api-client";
import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/product-grid";
import { ApiError } from "@/components/api-error";
import { HomeGallery } from "@/components/home-gallery";
import { getCategories } from "@/lib/category-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const categories = await getCategories();
  let products: Product[] = [];
  let errorMessage: string | null = null;
  try {
    products = await getProducts(process.env.NEXT_PUBLIC_API_URL);
  } catch (error) {
    products = [];
    errorMessage = error instanceof Error ? error.message : "Bilinmeyen bir bağlantı hatası.";
  }

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 md:grid-cols-[1fr_0.85fr] md:items-center md:px-8 md:pb-24 md:pt-20">
        <div className="relative z-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-olive">Antakya'dan, 1987'den beri</p>
          <h1 className="max-w-2xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Hatay'ın <span className="italic text-clay">ateşi</span> mutfağında.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-ink/65">
            Amik Ovası'nın pul biberi, dağların zahteri, ekşi sumak ve isot... Uzun Çarşı'daki dükkânımızdan taze çekilip kapına gelsin.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/urunler" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-olive">Ürünleri keşfet <span aria-hidden>↗</span></Link>
            <span className="text-sm text-ink/55">Yöresel · Taze çekim · Katkısız</span>
          </div>
          <div className="mt-14 flex gap-10 border-t border-ink/10 pt-5">
            <div><p className="font-serif text-2xl">35+</p><p className="mt-1 text-xs text-ink/55">yıllık tecrübe</p></div>
            <div><p className="font-serif text-2xl">Katkısız</p><p className="mt-1 text-xs text-ink/55">sade içerik</p></div>
            <div><p className="font-serif text-2xl">Taze</p><p className="mt-1 text-xs text-ink/55">siparişe özel çekim</p></div>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[550px] overflow-hidden rounded-[48%_48%_18px_18px] bg-[#d8d1bd]">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,37,29,0.03),rgba(36,37,29,0.25)),url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=90')] bg-cover bg-center" role="img" aria-label="Renkli baharatlar ve taze bitkiler" />
          <div className="absolute bottom-5 left-5 rounded-xl bg-cream/90 px-4 py-3 backdrop-blur">
            <p className="text-xs uppercase tracking-widest text-olive">Bu ayın seçkisi</p>
            <p className="mt-1 font-medium">Hatay Pul Biberi & Zahter</p>
          </div>
        </div>
      </section>

      <HomeGallery />

      <section className="bg-white/55 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-9 flex items-end justify-between">
            <div><p className="text-xs uppercase tracking-[0.2em] text-olive">Elimizin altında</p><h2 className="mt-2 font-serif text-3xl md:text-4xl">Çok sevilenler</h2></div>
            <Link href="/urunler" className="hidden border-b border-ink/35 pb-1 text-sm sm:block">Tüm ürünler <span aria-hidden>→</span></Link>
          </div>
          {errorMessage ? <ApiError message={errorMessage} /> : <ProductGrid products={products.filter((product) => product.featured).slice(0, 4)} />}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <p className="text-xs uppercase tracking-[0.2em] text-olive">Raflarımız</p>
        <h2 className="mt-2 font-serif text-3xl md:text-4xl">Ne arıyorsun?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              href={`/urunler?category=${category.slug}`}
              className={`group flex min-h-40 flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-1 ${index === 0 ? "sm:col-span-2" : ""} ${["bg-clay text-white", "bg-olive text-white", "bg-[#e6dcc4] text-ink"][index % 3]}`}
            >
              <span className="text-xs uppercase tracking-[0.2em] opacity-70">{String(index + 1).padStart(2, "0")}</span>
              <span className="flex items-end justify-between gap-3 font-serif text-2xl md:text-3xl">
                {category.name}
                <span aria-hidden className="text-xl transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
