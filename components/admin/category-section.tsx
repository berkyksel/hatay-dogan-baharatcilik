"use client";

import { useState } from "react";
import { ProductForm } from "@/components/admin/product-form";
import { ProductRow } from "@/components/admin/product-row";
import type { Category, Product } from "@/lib/types";

type Props = { category: Category; categories: Category[]; products: Product[] };

export function CategorySection({ category, categories, products }: Props) {
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section id={category.slug} aria-label={category.name} className="scroll-mt-6 pt-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl">{category.name} <span className="font-sans text-sm text-ink/60">({products.length})</span></h2>
        {!adding && (
          <button
            type="button"
            aria-label={`${category.name} kategorisine ürün ekle`}
            onClick={() => {
              setMessage("");
              setAdding(true);
            }}
            className="rounded-full bg-clay px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ink"
          >
            + Ürün ekle
          </button>
        )}
      </div>
      {adding && (
        <div className="mb-3">
          <ProductForm
            categorySlug={category.slug}
            categories={categories}
            onCancel={() => setAdding(false)}
            onSaved={(name) => {
              setAdding(false);
              setMessage(`${name} eklendi.`);
            }}
          />
        </div>
      )}
      {message && <p role="status" className="mb-3 text-sm font-medium text-olive">{message}</p>}
      {products.length > 0 ? (
        <ul className="space-y-3">{products.map((product) => <ProductRow key={product.id} product={product} categories={categories} />)}</ul>
      ) : (
        <p className="rounded-2xl bg-white/60 p-5 text-sm text-ink/65">Bu kategoride ürün yok.</p>
      )}
    </section>
  );
}
