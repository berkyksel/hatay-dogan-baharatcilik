import type { Metadata } from "next";
import Link from "next/link";
import { contact, phoneHref, socialAccounts, whatsappNumber } from "@/lib/contact";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Hatay Doğan Gıda iletişim bilgileri: adres, telefon, WhatsApp, e-posta ve çalışma saatleri."
};

const card = "rounded-3xl bg-white p-6 shadow-soft md:p-8";
const label = "text-xs uppercase tracking-[0.2em] text-olive";

export default function ContactPage() {
  const waNumber = whatsappNumber(contact.whatsapp);
  const socials = socialAccounts.filter((account) => account.url);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <p className={label}>İletişim</p>
      <div className="mb-10 mt-2 max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl">Bize ulaşın</h1>
        <p className="mt-3 leading-7 text-ink/60">
          Sipariş, toptan satış ya da ürünlerimizle ilgili her sorunuz için bize telefonla, WhatsApp’tan veya e-postayla ulaşabilirsiniz.
          Antakya’daysanız dükkânımıza da bekleriz.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div className={card}>
          <h2 className={label}>Adres</h2>
          <address className="mt-4 font-serif text-2xl not-italic leading-snug">
            {contact.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block border-b border-clay pb-1 text-sm font-medium text-clay">
            Haritada aç <span aria-hidden>↗</span>
          </a>
        </div>

        <div className={card}>
          <h2 className={label}>Telefon & WhatsApp</h2>
          <ul className="mt-4 space-y-4">
            <li>
              <span className="block text-sm text-ink/55">Telefon</span>
              <a href={`tel:${phoneHref(contact.phone)}`} className="font-serif text-2xl transition hover:text-clay">{contact.phone}</a>
            </li>
            <li>
              <span className="block text-sm text-ink/55">WhatsApp</span>
              <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className="font-serif text-2xl transition hover:text-clay">{contact.whatsapp}</a>
            </li>
          </ul>
        </div>

        <div className={card}>
          <h2 className={label}>E-posta</h2>
          <a href={`mailto:${contact.email}`} className="mt-4 block font-serif text-xl [overflow-wrap:anywhere] transition hover:text-clay">{contact.email}</a>
          <p className="mt-4 text-sm leading-6 text-ink/60">E-postalarınıza genellikle aynı iş günü içinde dönüş yapıyoruz.</p>
        </div>

        {socials.length > 0 && (
          <div className={card}>
            <h2 className={label}>Sosyal medya</h2>
            <ul className="mt-4 space-y-3">
              {socials.map((account) => (
                <li key={account.name}>
                  <a href={account.url} target="_blank" rel="noopener noreferrer" className="font-serif text-2xl transition hover:text-clay">
                    {account.name} <span aria-hidden className="text-base">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={`${card} md:col-span-2 ${socials.length > 0 ? "lg:col-span-2" : "lg:col-span-3"} lg:flex lg:items-center lg:justify-between lg:gap-10`}>
          <div>
            <h2 className={label}>Çalışma saatleri</h2>
            <dl className="mt-4 grid gap-x-10 gap-y-2 sm:grid-cols-[auto_auto]">
              {contact.hours.map((row) => (
                <div key={row.days} className="contents">
                  <dt className="text-ink/60">{row.days}</dt>
                  <dd className="font-medium">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Link href="/urunler" className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-clay lg:mt-0">
            Ürünlere göz at <span aria-hidden className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
