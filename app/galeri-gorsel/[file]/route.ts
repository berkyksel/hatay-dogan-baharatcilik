import { readUpload } from "@/lib/uploads";

/** Panelden yüklenen galeri ve ürün fotoğraflarını sunar. Dosya adları benzersizdir, içerikleri değişmez. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const image = await readUpload((await params).file);
  if (!image) return new Response("Bulunamadı", { status: 404 });
  return new Response(new Uint8Array(image), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
