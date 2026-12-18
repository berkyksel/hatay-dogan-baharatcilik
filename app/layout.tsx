import type { Metadata } from "next";
import Link from "next/link";
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hatay Doğan Baharatçılık | Antakya'nın baharatı kapınıza",
    template: "%s | Hatay Doğan Baharatçılık"
  },
  description: "Hatay pul biberi, zahter, sumak, isot ve daha fazlası. Antakya'dan özenle seçilmiş baharatlar, karışımlar ve bitki çayları."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        <CartProvider>
          <div className="bg-ink px-4 py-2 text-center text-xs tracking-wide text-white">
            750 TL ve üzeri siparişlerde kargo bizden
          </div>
          <SiteHeader />
          <main>{children}</main>
          <footer className="mt-24 bg-ink px-5 py-12 text-cream md:px-8 md:py-16">
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:gap-16">
                <div>
                  <Link href="/" className="font-serif text-3xl font-semibold tracking-tight">
                    Doğan <span className="text-clay">Baharat</span>
                  </Link>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">Antakya Uzun Çarşı'dan sofranıza; 1987'den beri aynı özen, aynı lezzet.</p>
                  <p className="mt-6 inline-flex rounded-full border border-white/15 px-4 py-2 text-xs text-white/75">
                    750 TL ve üzeri siparişlerde kargo bizden
                  </p>
                </div>
                <nav aria-label="Alışveriş">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Alışveriş</h2>
                  <ul className="mt-4 space-y-3 text-sm text-white/75">
                    <li><Link href="/urunler" className="transition hover:text-white">Tüm ürünler</Link></li>
                    <li><Link href="/urunler?category=baharatlar" className="transition hover:text-white">Baharatlar</Link></li>
                    <li><Link href="/urunler?category=karisimlar" className="transition hover:text-white">Karışımlar</Link></li>
                    <li><Link href="/urunler?category=bitki-caylari" className="transition hover:text-white">Bitki çayları</Link></li>
                    <li><Link href="/sepet" className="transition hover:text-white">Sepetim</Link></li>
                  </ul>
                </nav>
                <nav aria-label="Doğan Baharat">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Doğan Baharat</h2>
                  <ul className="mt-4 space-y-3 text-sm text-white/75">
                    <li><Link href="/" className="transition hover:text-white">Ana sayfa</Link></li>
                    <li><Link href="/#hikayemiz" className="transition hover:text-white">Hikâyemiz</Link></li>
                    <li><Link href="/hesap" className="transition hover:text-white">Hesabım</Link></li>
                  </ul>
                </nav>
              </div>
              <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
                <p>© {new Date().getFullYear()} Hatay Doğan Baharatçılık. Tüm hakları saklıdır.</p>
                <p>Antakya, Hatay · Afiyet olsun.</p>
              </div>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
