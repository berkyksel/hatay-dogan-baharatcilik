import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      <Link href={`/urunler/${product.slug}`} className="relative block aspect-[4/4.7] overflow-hidden rounded-2xl bg-[#e8e4d8]">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          unoptimized={product.imageUrl.endsWith(".svg")}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="pt-4">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-olive">{product.category}</p>
          <Link href={`/urunler/${product.slug}`} className="mt-1 block font-medium hover:text-clay">{product.name}</Link>
          <p className="mt-2 font-semibold">{formatPrice(product.price)}</p>
        </div>
      </div>
    </article>
  );
}
