import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteOnly } from "@/components/site-only";
import { SocialLinks } from "@/components/social-links";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { contact, phoneHref } from "@/lib/contact";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hatay Doğan Gıda | Antakya'nın baharatı kapınıza",
    template: "%s | Hatay Doğan Gıda"
  },
  description: "Hatay pul biberi, zahter, sumak, isot ve daha fazlası. Antakya'dan özenle seçilmiş salçalar, zeytinyağları, baharatlar, çaylar ve daha fazlası."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        <SiteOnly>
          <div className="bg-ink text-white">
            <div className="mx-auto grid max-w-7xl grid-cols-[5.5rem_1fr_5.5rem] items-center gap-2 px-4 py-1 text-[11px] sm:grid-cols-[1fr_auto_1fr] sm:text-xs sm:tracking-wide md:px-8">
              <a href={`tel:${phoneHref(contact.phone)}`} aria-label={`Telefon: ${contact.phone}`} className="justify-self-start whitespace-nowrap py-2 transition hover:text-white/70">
                {contact.phone}
              </a>
              <p className="text-center">Türkiye'nin her yerine kargo imkânımız vardır.</p>
              <SocialLinks compact />
            </div>
          </div>
          <SiteHeader />
        </SiteOnly>
        <main>{children}</main>
        <SiteOnly>
          <footer className="mt-24 bg-ink px-5 py-12 text-cream md:px-8 md:py-16">
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:gap-16">
                <div>
                  <Link href="/" className="flex items-center gap-4">
                    <Image src="/logo.png" alt="" width={72} height={72} className="h-[72px] w-[72px] rounded-2xl bg-[#fcf4ef] p-1" />
                    <span className="font-serif text-3xl font-semibold tracking-tight">Hatay Doğan <span className="text-clay">Gıda</span></span>
                  </Link>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">Antakya Uzun Çarşı'dan sofranıza; 1987'den beri aynı özen, aynı lezzet.</p>
                  <p className="mt-6 inline-flex rounded-full border border-white/15 px-4 py-2 text-xs text-white/75">
                    Türkiye'nin her yerine kargo imkânımız vardır.
                  </p>
                  <SocialLinks />
                </div>
                <nav aria-label="Site sayfaları">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Sayfalar</h2>
                  <ul className="mt-4 space-y-3 text-sm text-white/75">
                    <li><Link href="/" className="transition hover:text-white">Ana sayfa</Link></li>
                    <li><Link href="/urunler" className="transition hover:text-white">Ürünler</Link></li>
                    <li><Link href="/galeri" className="transition hover:text-white">Galeri</Link></li>
                    <li><Link href="/hikayemiz" className="transition hover:text-white">Hikâyemiz</Link></li>
                    <li><Link href="/iletisim" className="transition hover:text-white">İletişim</Link></li>
                  </ul>
                </nav>
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Hatay Doğan Gıda</h2>
                  <ul className="mt-4 space-y-3 text-sm text-white/75">
                    <li><a href={`tel:${phoneHref(contact.phone)}`} className="transition hover:text-white">{contact.phone}</a></li>
                    <li><a href={`mailto:${contact.email}`} className="break-all transition hover:text-white">{contact.email}</a></li>
                    <li>
                      <address className="not-italic">
                        {contact.address.map((line) => (
                          <span key={line} className="block">{line}</span>
                        ))}
                      </address>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
                <p>© {new Date().getFullYear()} Hatay Doğan Gıda. Tüm hakları saklıdır.</p>
                <p>Antakya, Hatay · Afiyet olsun.</p>
              </div>
            </div>
          </footer>
          <WhatsAppButton />
        </SiteOnly>
      </body>
    </html>
  );
}
