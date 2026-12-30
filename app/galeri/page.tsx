import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { getGallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Galeri",
  description: "Hatay Doğan Gıda'dan fotoğraflar: baharatlar, zeytinler, kömbeler ve Antakya'nın yöresel lezzetleri."
};
export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const photos = await getGallery();

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-olive">Galeri</p>
      <div className="mb-10 mt-2 max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl">Tezgâhımızdan kareler</h1>
        <p className="mt-3 leading-7 text-ink/60">Baharatlarımız, zeytinlerimiz ve yöresel lezzetlerimiz. Büyütmek için bir fotoğrafa dokunun.</p>
      </div>
      {photos.length > 0 ? (
        <GalleryGrid photos={photos} />
      ) : (
        <p className="rounded-2xl bg-white/70 p-8 text-center text-ink/65">Yakında burada fotoğraflarımızı paylaşacağız.</p>
      )}
    </section>
  );
}
