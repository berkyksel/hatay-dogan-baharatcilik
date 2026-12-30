"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const baseLink = "relative py-2 transition hover:text-clay";
const activeLink = "font-semibold text-clay after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-clay";
const idleLink = "text-ink/90";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const links = [
  { href: "/", label: "Ana sayfa" },
  { href: "/urunler", label: "Ürünler" },
  { href: "/galeri", label: "Galeri" },
  { href: "/hikayemiz", label: "Hikâyemiz" },
  { href: "/iletisim", label: "İletişim" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderNavWithCategory() {
  const category = useSearchParams().get("category");
  return <HeaderNav category={category} />;
}

/** `category` null ise (ör. Suspense yedeği) yalnızca sayfa yoluna göre vurgular. */
export function HeaderNav({ category }: { category: string | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Sayfa veya kategori değişince mobil menüyü kapat.
  const [lastRoute, setLastRoute] = useState(`${pathname}?${category ?? ""}`);
  const route = `${pathname}?${category ?? ""}`;
  if (route !== lastRoute) {
    setLastRoute(route);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav aria-label="Ana menü" className="hidden flex-1 items-center justify-center gap-8 text-sm lg:flex">
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={cx(baseLink, active ? activeLink : idleLink)}>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        aria-expanded={open}
        aria-controls="mobil-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:bg-olive/10 md:order-last lg:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          )}
        </svg>
      </button>

      <nav
        id="mobil-menu"
        aria-label="Mobil menü"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-ink/10 bg-cream shadow-lg lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-5 py-2 md:px-8">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href} className="border-b border-ink/10 last:border-b-0">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cx("block py-3 text-base transition hover:text-clay", active ? "font-semibold text-clay" : "text-ink/90")}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
