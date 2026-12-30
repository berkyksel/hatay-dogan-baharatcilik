import "server-only";
import { randomUUID } from "node:crypto";
import { readFileData, removeFileData, writeFileData } from "@/lib/store";

/** Panelden yüklenen fotoğrafların adresi; `app/galeri-gorsel/[file]` sunar. */
const PREFIX = "/galeri-gorsel/";
const uploadName = /^[0-9a-f-]{36}\.jpg$/;

export async function readUpload(name: string) {
  return uploadName.test(name) ? readFileData(`uploads/${name}`) : null;
}

/** Dosyayı siler. Sitenin kendi görselleri (/urunler/...) yüklenmiş dosya olmadığından atlanır. */
export async function removeUpload(src: string) {
  const name = src.startsWith(PREFIX) ? src.slice(PREFIX.length) : "";
  if (uploadName.test(name)) await removeFileData(`uploads/${name}`);
}

/** Fotoğrafı yazar ve adresini `save`e verir; kayıt başarısız olursa dosyayı geri siler. */
export async function withUpload(image: Buffer, save: (src: string) => Promise<void>) {
  const name = `${randomUUID()}.jpg`;
  await writeFileData(`uploads/${name}`, image, "image/jpeg");
  try {
    await save(PREFIX + name);
  } catch (error) {
    await removeUpload(PREFIX + name);
    throw error;
  }
}
