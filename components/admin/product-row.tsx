"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { deleteProductAction, saveProductAction, type ActionResult } from "@/app/admin/actions";
import { ProductForm } from "@/components/admin/product-form";
import type { Category, Product } from "@/lib/types";

const input = "mt-1 w-full rounded-lg border border-ink/20 px-3 py-2 text-sm text-ink outline-none focus:border-olive";
const label = "block text-xs text-ink/65";

export function ProductRow({ product, categories }: { product: Product; categories: Category[] }) {
  const [pending, startTransition] = useTransition();
  const [editing, setEditing] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);

  function run(action: () => Promise<ActionResult>) {
    startTransition(async () => {
      try {
        setResult(await action());
      } catch {
        setResult({ error: "Sunucuya ulaşılamadı. Tekrar deneyin." });
      }
    });
  }

  if (editing) {
    return (
      <li>
        <ProductForm
          categorySlug={product.categorySlug}
          categories={categories}
          product={product}
          onCancel={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            setResult({ error: null });
          }}
        />
      </li>
    );
  }

  return (
    <li className="rounded-2xl bg-white p-4 shadow-soft">
      <form
        onChange={() => setResult(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          run(() => saveProductAction(formData));
        }}
        className="grid grid-cols-3 items-end gap-3 lg:grid-cols-[minmax(0,1fr)_7rem_7rem_6rem_7rem_15rem]"
      >
        <input type="hidden" name="id" value={product.id} />
        <div className="col-span-3 flex items-center gap-3 self-center lg:col-span-1">
          <Image src={product.imageUrl} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
          <h3 className="min-w-0 font-medium">{product.name}</h3>
        </div>
        <label className={label}>Fiyat (₺)<input name="price" type="number" min="0.01" step="0.01" required defaultValue={product.price} className={input} /></label>
        <label className={label}>Eski fiyat (₺)<input name="compareAtPrice" type="number" min="0" step="0.01" defaultValue={product.compareAtPrice ?? ""} placeholder="Yok" className={input} /></label>
        <label className={label}>Stok<input name="stock" type="number" min="0" step="1" required defaultValue={product.stock} className={input} /></label>
        <label className="col-span-3 flex items-center gap-2 py-2 text-sm lg:col-span-1">
          <input name="featured" type="checkbox" defaultChecked={product.featured} className="h-4 w-4 accent-[#5f6841]" /> Öne çıkar
        </label>
        <div className="col-span-3 flex justify-end gap-2 lg:col-span-1">
          <button disabled={pending} className="rounded-full bg-ink px-4 py-2.5 text-sm text-white transition hover:bg-olive disabled:opacity-60">Kaydet</button>
          <button
            type="button"
            disabled={pending}
            aria-label={`${product.name} ürününü düzenle`}
            onClick={() => {
              setResult(null);
              setEditing(true);
            }}
            className="rounded-full border border-ink/20 px-4 py-2.5 text-sm transition hover:bg-cream disabled:opacity-60"
          >
            Düzenle
          </button>
          <button
            type="button"
            disabled={pending}
            aria-label={`${product.name} ürününü sil`}
            onClick={() => {
              if (window.confirm(`“${product.name}” silinsin mi? Geri alınamaz.`)) run(() => deleteProductAction(product.id));
            }}
            className="rounded-full border border-ink/20 px-4 py-2.5 text-sm text-[#9c3f22] transition hover:bg-cream disabled:opacity-60"
          >
            Sil
          </button>
        </div>
      </form>
      {result && (
        <p role={result.error ? "alert" : "status"} className={`mt-3 text-sm font-medium ${result.error ? "text-[#9c3f22]" : "text-olive"}`}>
          {result.error ?? "Kaydedildi."}
        </p>
      )}
    </li>
  );
}
