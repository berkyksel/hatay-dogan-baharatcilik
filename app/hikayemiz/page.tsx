import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hikâyemiz",
  description: "Doğan ailesi 1987'den beri Antakya Uzun Çarşı'da baharat satıyor. Hatay Doğan Gıda'nın hikâyesi."
};

const values = [
  {
    title: "Yöresel",
    text: "Biberimizi Amik Ovası'ndaki üreticilerden, zahterimizi Hatay'ın dağ köylerinden alıyoruz."
  },
  {
    title: "Taze çekim",
    text: "Baharatlarımızı siparişiniz geldiğinde çekiyor, aroması kaçmadan paketliyoruz."
  },
  {
    title: "Katkısız",
    text: "Ürünlerimiz katkısız; paketin içinde sade ve doğal içerikten başka bir şey yok."
  }
];

export default function StoryPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-2 md:items-center md:px-8 md:py-20">
        <div className="md:pr-10">
          <p className="text-xs uppercase tracking-[0.2em] text-olive">Hikâyemiz</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">Uzun Çarşı'dan bir dükkân hikâyesi.</h1>
          <p className="mt-5 max-w-lg leading-7 text-ink/65">
            Doğan ailesi olarak 1987'den beri Antakya'nın tarihi çarşısında baharat satıyoruz. Biberimizi Amik Ovası'ndaki
            üreticilerden, zahterimizi dağ köylerinden alıyor; siparişin geldiğinde taze çekip aroması kaçmadan paketliyoruz.
          </p>
          <p className="mt-4 max-w-lg leading-7 text-ink/65">
            Dükkânımızda yıllardır aynı özenle çalışıyoruz. Bugün aynı lezzetleri, Uzun Çarşı'ya yolu düşmeyenlerin
            sofrasına da ulaştırıyoruz.
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl">
          <div
            className="aspect-[5/4] bg-[url('https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1100&q=85')] bg-cover bg-center"
            role="img"
            aria-label="Geleneksel baharat hazırlığı"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {values.map((value, index) => (
            <div key={value.title} className="rounded-3xl bg-white p-6 shadow-soft md:p-8">
              <span className="text-xs uppercase tracking-[0.2em] text-olive">0{index + 1}</span>
              <h2 className="mt-3 font-serif text-2xl">{value.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink/60">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <div className="flex flex-col gap-6 rounded-3xl bg-ink px-6 py-10 text-cream md:flex-row md:items-center md:justify-between md:px-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">Antakya'dan, 1987'den beri</p>
            <p className="mt-2 font-serif text-3xl">Lezzetlerimizi tanıyın.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/urunler" className="rounded-full bg-clay px-6 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-ink">
              Ürünlere göz at <span aria-hidden>→</span>
            </Link>
            <Link href="/iletisim" className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:border-white">
              Bize ulaşın
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
