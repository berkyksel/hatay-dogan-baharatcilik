import Image from "next/image";
import Link from "next/link";
import { getGallery, HOME_PHOTO_COUNT } from "@/lib/gallery";

/** Ana sayfadaki galeri bölümü: galerinin ilk fotoğrafları, birincisi büyük. */
export async function HomeGallery() {
  const photos = (await getGallery()).slice(0, HOME_PHOTO_COUNT);
  if (photos.length === 0) return null;

  return (
    <section className="bg-ink py-16 text-cream md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">Galeri</p>
            <h2 className="mt-2 font-serif text-3xl md:text-5xl">Tezgâhımızdan kareler</h2>
          </div>
          <Link href="/galeri" className="rounded-full bg-clay px-6 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-ink">
            Tüm galeriyi gör <span aria-hidden>→</span>
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {photos.map((photo, index) => (
            <li key={photo.id} className={index === 0 ? "col-span-2 md:row-span-2" : ""}>
              <Link href="/galeri" className="group relative block aspect-square overflow-hidden rounded-2xl bg-white/10">
                <Image
                  src={photo.src}
                  alt={photo.caption || "Galeri fotoğrafı"}
                  fill
                  sizes={index === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                {photo.caption && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 text-sm text-white">
                    {photo.caption}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
