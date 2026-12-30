"use client";

import { useState, useTransition } from "react";
import { addCategoryAction, deleteCategoryAction, renameCategoryAction, type ActionResult } from "@/app/admin/actions";
import type { Category } from "@/lib/types";

const input = "mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-olive";
const label = "block min-w-0 flex-1 basis-56 text-xs text-ink/65";
const outline = "rounded-full border border-ink/20 px-5 py-2.5 text-sm transition hover:bg-cream disabled:opacity-60";

type Props = { categories: (Category & { productCount: number })[] };

/** Kategori düğmeleri: ada basınca bölüme gider, kalem düzenleme/silme panelini açar. */
export function CategoryBar({ categories }: Props) {
  const [open, setOpen] = useState<"add" | { slug: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const editing = open && open !== "add" ? categories.find((category) => category.slug === open.slug) : undefined;
  const others = categories.filter((category) => category.slug !== editing?.slug);

  function show(next: typeof open) {
    setError(null);
    setMessage("");
    setOpen(next);
  }

  function run(action: () => Promise<ActionResult>, success: string) {
    setError(null);
    startTransition(async () => {
      try {
        const result = await action();
        if (result.error) {
          setError(result.error);
          return;
        }
        setOpen(null);
        setMessage(success);
      } catch {
        setError("Sunucuya ulaşılamadı. Tekrar deneyin.");
      }
    });
  }

  return (
    <div>
      <ul aria-label="Kategoriler" className="flex flex-wrap gap-2 text-sm">
        {categories.map((category) => (
          <li key={category.slug} className={`flex items-center rounded-full border transition ${editing?.slug === category.slug ? "border-ink bg-white" : "border-ink/15"}`}>
            <a href={`#${category.slug}`} className="rounded-l-full py-2 pl-4 pr-2 transition hover:text-clay">{category.name}</a>
            <button
              type="button"
              aria-label={`${category.name} kategorisini düzenle`}
              title="Düzenle veya sil"
              aria-expanded={editing?.slug === category.slug}
              onClick={() => show(editing?.slug === category.slug ? null : { slug: category.slug })}
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink/65 transition hover:bg-ink hover:text-white"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="m12.5 4.5 3 3L7 16l-3.75.75L4 13z" />
              </svg>
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            aria-expanded={open === "add"}
            onClick={() => show(open === "add" ? null : "add")}
            className="h-full rounded-full bg-ink px-4 py-2 font-medium text-white transition hover:bg-olive"
          >
            + Kategori ekle
          </button>
        </li>
      </ul>

      {(open === "add" || editing) && (
        <div key={editing?.slug ?? "add"} className="mt-4 rounded-2xl bg-white p-4 shadow-soft md:p-5">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const name = String(new FormData(event.currentTarget).get("name") ?? "").trim();
              if (editing) run(() => renameCategoryAction(editing.slug, name), "Kategori adı kaydedildi.");
              else run(() => addCategoryAction(name), `${name} kategorisi eklendi.`);
            }}
            className="flex flex-wrap items-end gap-3"
          >
            <label className={label}>
              {editing ? "Kategori adı" : "Yeni kategori adı"}
              <input name="name" required maxLength={60} autoFocus defaultValue={editing?.name} className={input} />
            </label>
            <button disabled={pending} className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-olive disabled:opacity-60">
              {editing ? "Kaydet" : "Ekle"}
            </button>
            <button type="button" disabled={pending} onClick={() => show(null)} className={outline}>Vazgeç</button>
          </form>

          {editing && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const target = String(new FormData(event.currentTarget).get("target") ?? "");
                const targetName = others.find((category) => category.slug === target)?.name;
                const question = targetName
                  ? `“${editing.name}” silinsin mi? İçindeki ${editing.productCount} ürün “${targetName}” kategorisine taşınacak.`
                  : `“${editing.name}” kategorisi silinsin mi?`;
                if (window.confirm(question)) run(() => deleteCategoryAction(editing.slug, target), `${editing.name} kategorisi silindi.`);
              }}
              className="mt-5 flex flex-wrap items-end gap-3 border-t border-ink/10 pt-5"
            >
              {editing.productCount > 0 ? (
                <label className={label}>
                  Silinirse içindeki {editing.productCount} ürün şuraya taşınsın
                  <select name="target" required defaultValue="" className={input}>
                    <option value="" disabled>Kategori seçin</option>
                    {others.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}
                  </select>
                </label>
              ) : (
                <p className="flex-1 basis-56 text-sm text-ink/65">Bu kategoride ürün yok.</p>
              )}
              <button disabled={pending} className={`${outline} text-[#9c3f22]`}>Kategoriyi sil</button>
            </form>
          )}
          {error && <p role="alert" className="mt-3 text-sm font-medium text-[#9c3f22]">{error}</p>}
        </div>
      )}
      {message && <p role="status" className="mt-3 text-sm font-medium text-olive">{message}</p>}
    </div>
  );
}
