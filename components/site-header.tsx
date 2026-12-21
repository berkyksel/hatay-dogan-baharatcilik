import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { HeaderNav, HeaderNavWithCategory } from "@/components/header-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-3 px-5 py-3 md:px-8">
        <Link href="/" aria-label="Hatay Doğan Gıda ana sayfa" className="flex items-center gap-3 text-ink">
          <Image src="/logo.png" alt="" width={56} height={56} priority className="h-14 w-14 mix-blend-multiply" />
          <span className="flex flex-col leading-none">
            <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-olive">Hatay</span>
            <span className="mt-1 font-serif text-2xl font-semibold tracking-tight">Doğan <span className="text-clay">Gıda</span></span>
          </span>
        </Link>
        {/* Aktif kategori URL'deki ?category= parametresinden okunur; useSearchParams Suspense içinde olmalı. */}
        <Suspense fallback={<HeaderNav category={null} />}>
          <HeaderNavWithCategory />
        </Suspense>
        <div className="order-last flex w-full items-center gap-3 md:order-none md:w-auto">
          <form action="/urunler" method="get" role="search" aria-label="Ürün ara" className="flex min-w-0 flex-1 items-center rounded-full border border-ink/20 bg-white/70 pl-4 pr-1 focus-within:border-olive md:w-52 md:flex-none">
            <input
              type="search"
              name="q"
              placeholder="Ürün ara"
              aria-label="Ürün ara"
              className="w-full min-w-0 bg-transparent py-2 text-sm text-ink outline-none placeholder:text-ink/60"
            />
            <button type="submit" aria-label="Ara" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/80 transition hover:bg-olive/10 hover:text-ink">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <circle cx="8.75" cy="8.75" r="5.75" stroke="currentColor" strokeWidth="1.5" />
                <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
