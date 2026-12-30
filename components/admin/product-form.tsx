"use client";

import { useState, useTransition } from "react";
import { addProductAction, editProductAction } from "@/app/admin/actions";
import { toJpeg } from "@/components/admin/to-jpeg";
import type { Category, Product } from "@/lib/types";

const input = "mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-olive";
const label = "block text-xs text-ink/65";

type Props = {
  categorySlug: string;
  categories: Category[];
  /** Verilirse form bu ürünü düzenler, verilmezse yeni ürün ekler. */
  product?: Product;
  onSaved: (name: string) => void;
  onCancel: () => void;
};

export function ProductForm({ categorySlug, categories, product, onSaved, onCancel }: Props) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function submit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      try {
        const photo = formData.get("photo") as File;
        if (product && photo.size === 0) formData.delete("photo");
        else formData.set("photo", await toJpeg(photo), "foto.jpg");
      } catch {
        setError("Fotoğraf açılamadı. JPG veya PNG olarak deneyin.");
        return;
      }
      try {
        const result = await (product ? editProductAction : addProductAction)(formData);
        if (result.error) setError(result.error);
        else onSaved(String(formData.get("name")));
      } catch {
        setError("Sunucuya ulaşılamadı. Tekrar deneyin.");
      }
    });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit(new FormData(event.currentTarget));
      }}
      className="rounded-2xl border border-olive/40 bg-white p-4 shadow-soft md:p-6"
    >
      <h3 className="font-serif text-xl">{product ? `Düzenle: ${product.name}` : "Yeni ürün"}</h3>
      {product && <input type="hidden" name="id" value={product.id} />}
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
        <label className={`${label} col-span-2 md:col-span-3`}>Ürün adı<input name="name" required maxLength={100} autoFocus defaultValue={product?.name} className={input} /></label>
        <label className={`${label} col-span-2 md:col-span-3`}>Açıklama<textarea name="description" required maxLength={1000} rows={3} defaultValue={product?.description} className={input} /></label>
        <label className={`${label} col-span-2 md:col-span-3`}>
          Kategori
          <select name="categorySlug" defaultValue={categorySlug} className={input}>
            {categories.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}
          </select>
        </label>
        <label className={label}>Fiyat (₺)<input name="price" type="number" min="0.01" step="0.01" required defaultValue={product?.price} className={input} /></label>
        <label className={label}>Eski fiyat (₺)<input name="compareAtPrice" type="number" min="0" step="0.01" placeholder="Yok" defaultValue={product?.compareAtPrice} className={input} /></label>
        <label className={label}>Stok<input name="stock" type="number" min="0" step="1" required defaultValue={product?.stock} className={input} /></label>
        <label className={`${label} col-span-2 md:col-span-3`}>{product ? "Yeni fotoğraf (seçmezseniz mevcut fotoğraf kalır)" : "Fotoğraf"}<input name="photo" type="file" accept="image/*" required={!product} className={input} /></label>
      </div>
      <label className="mt-4 flex items-center gap-2 text-sm">
        <input name="featured" type="checkbox" defaultChecked={product?.featured} className="h-4 w-4 accent-[#5f6841]" /> Öne çıkar
      </label>
      {error && <p role="alert" className="mt-4 text-sm font-medium text-[#9c3f22]">{error}</p>}
      <div className="mt-5 flex gap-3">
        <button disabled={pending} className="rounded-full bg-clay px-6 py-2.5 text-sm font-medium text-white transition hover:bg-ink disabled:opacity-60">
          {pending ? "Kaydediliyor…" : product ? "Değişiklikleri kaydet" : "Ürünü ekle"}
        </button>
        <button type="button" disabled={pending} onClick={onCancel} className="rounded-full border border-ink/20 px-6 py-2.5 text-sm transition hover:bg-cream">Vazgeç</button>
      </div>
    </form>
  );
}
