import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { uploadsDir } from "@/lib/store";

/** Panelden yüklenen fotoğrafların adresi; `app/galeri-gorsel/[file]` sunar. */
const PREFIX = "/galeri-gorsel/";
const uploadName = /^[0-9a-f-]{36}\.jpg$/;

const uploadPath = (name: string) => path.join(/* turbopackIgnore: true */ uploadsDir, name);

export async function readUpload(name: string) {
  if (!uploadName.test(name)) return null;
  try {
    return await readFile(uploadPath(name));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

/** Dosyayı siler. Sitenin kendi görselleri (/urunler/...) yüklenmiş dosya olmadığından atlanır. */
export async function removeUpload(src: string) {
  const name = src.startsWith(PREFIX) ? src.slice(PREFIX.length) : "";
  if (uploadName.test(name)) await rm(uploadPath(name), { force: true });
}

/** Fotoğrafı yazar ve adresini `save`e verir; kayıt başarısız olursa dosyayı geri siler. */
export async function withUpload(image: Buffer, save: (src: string) => Promise<void>) {
  const name = `${randomUUID()}.jpg`;
  await mkdir(uploadsDir, { recursive: true });
  await writeFile(uploadPath(name), image);
  try {
    await save(PREFIX + name);
  } catch (error) {
    await removeUpload(PREFIX + name);
    throw error;
  }
}
