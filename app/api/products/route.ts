import { getLocalProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getLocalProducts());
}
