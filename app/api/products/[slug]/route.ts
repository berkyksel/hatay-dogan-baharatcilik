import { products } from "@/lib/catalog";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return Response.json({ message: "Ürün bulunamadı." }, { status: 404 });
  return Response.json(product);
}
