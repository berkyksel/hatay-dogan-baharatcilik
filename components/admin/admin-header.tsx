import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

const tabs = [
  { href: "/admin", label: "Galeri" },
  { href: "/admin/urunler", label: "Ürünler" }
];

export function AdminHeader({ active }: { active: string }) {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
      <p className="font-serif text-2xl font-semibold">Hatay Doğan <span className="text-clay">Gıda</span></p>
      <nav aria-label="Panel" className="order-last flex w-full gap-2 text-sm md:order-none md:w-auto">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active === tab.href ? "page" : undefined}
            className={`rounded-full border px-5 py-2.5 transition ${active === tab.href ? "border-ink bg-ink text-white" : "border-ink/15 hover:bg-white"}`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-5 text-sm">
        <Link href="/" target="_blank" className="hover:text-clay">Siteyi aç <span aria-hidden>↗</span></Link>
        <form action={logoutAction}><button className="py-2 text-ink/65 hover:text-clay">Çıkış yap</button></form>
      </div>
    </header>
  );
}
