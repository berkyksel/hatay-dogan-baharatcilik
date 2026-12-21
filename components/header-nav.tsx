"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { categories } from "@/lib/categories";

const baseLink = "relative py-2 transition hover:text-clay";
const activeLink = "font-semibold text-clay after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-clay";
const idleLink = "text-ink/90";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function HeaderNavWithCategory() {
  const category = useSearchParams().get("category");
  return <HeaderNav category={category} />;
}

/** `category` null ise (ör. Suspense yedeği) yalnızca sayfa yoluna göre vurgular. */
export function HeaderNav({ category }: { category: string | null }) {
  const pathname = usePathname();
  const onProducts = pathname === "/urunler" || pathname.startsWith("/urunler/");

  return (
    <nav aria-label="Ana menü" className="hidden flex-1 items-center justify-center gap-8 text-sm lg:flex">
      <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={cx(baseLink, pathname === "/" ? activeLink : idleLink)}>
        Ana sayfa
      </Link>

      <div>
        <Link
          href="/urunler"
          aria-current={onProducts ? "page" : undefined}
          className={cx(baseLink, activeLink && onProducts ? activeLink : idleLink)}
        >
          Ürünler
        </Link>
      </div>

      <Link href="/hikayemiz" aria-current={pathname === "/hikayemiz" ? "page" : undefined} className={cx(baseLink, pathname === "/hikayemiz" ? activeLink : idleLink)}>
        Hikâyemiz
      </Link>

      <Link href="/iletisim" aria-current={pathname === "/iletisim" ? "page" : undefined} className={cx(baseLink, pathname === "/iletisim" ? activeLink : idleLink)}>
        İletişim
      </Link>
    </nav>
  );
}
