import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { BlobPreconditionFailedError, del, get, put } from "@vercel/blob";
import { unstable_cache, updateTag } from "next/cache";

/**
 * Yönetim panelinden değiştirilen veriler (JSON dosyaları ve yüklenen fotoğraflar) burada saklanır.
 * Vercel'de diske yazılamadığı için projeye bağlı özel (private) Blob deposu, yerelde ve kendi sunucunuzda
 * `data/` klasörü (veya `DATA_DIR`) kullanılır.
 */
const useBlob = Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
const dataDir = process.env.DATA_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), "data");
const filePath = (name: string) => path.join(/* turbopackIgnore: true */ dataDir, name);

const CACHE_TAG = "panel-verisi";
const MAX_TRIES = 5;

/** Dosyayı okur; yoksa null döner. */
export async function readFileData(name: string): Promise<Buffer | null> {
  if (useBlob) {
    const result = await get(name, { access: "private" });
    return result?.stream ? Buffer.from(await new Response(result.stream).arrayBuffer()) : null;
  }
  try {
    return await readFile(filePath(name));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export async function writeFileData(name: string, content: Buffer, contentType: string) {
  if (useBlob) {
    await put(name, content, { access: "private", contentType });
    return;
  }
  await mkdir(path.dirname(filePath(name)), { recursive: true });
  await writeFile(filePath(name), content);
}

export async function removeFileData(name: string) {
  if (useBlob) await del(name);
  else await rm(filePath(name), { force: true });
}

/** Blob'daki JSON'un en güncel hâlini, üzerine güvenle yazmak için gereken sürüm etiketiyle okur. */
async function readBlobJson(name: string) {
  const result = await get(name, { access: "private", useCache: false });
  if (!result?.stream) return null;
  return { text: await new Response(result.stream).text(), etag: result.blob.etag.replace(/^W\//, "") };
}

// Her ziyaret depoya gitmesin diye önbelleklenir; panelde kayıt yapılınca `updateTag` ile tazelenir.
const readCachedText = unstable_cache(async (name: string) => (await readBlobJson(name))?.text ?? null, ["panel-json"], {
  tags: [CACHE_TAG]
});

export async function readJson<T>(name: string, fallback: T): Promise<T> {
  const text = useBlob ? await readCachedText(name) : ((await readFileData(name))?.toString("utf8") ?? null);
  return text === null ? fallback : (JSON.parse(text) as T);
}

/** Başka bir kayıt araya girerse güncel veriyi yeniden okuyup değişikliği baştan uygular. */
async function updateBlobJson<T>(name: string, fallback: T, change: (current: T) => T) {
  for (let attempt = 1; ; attempt += 1) {
    const current = await readBlobJson(name);
    const next = change(current ? (JSON.parse(current.text) as T) : fallback);
    try {
      await put(name, JSON.stringify(next, null, 2), {
        access: "private",
        contentType: "application/json",
        ...(current ? { allowOverwrite: true, ifMatch: current.etag } : {})
      });
      break;
    } catch (error) {
      if (!(error instanceof BlobPreconditionFailedError) || attempt === MAX_TRIES) throw error;
    }
  }
  updateTag(CACHE_TAG);
}

let queue: Promise<unknown> = Promise.resolve();

/** Oku-değiştir-yaz işlemi; yalnızca sunucu eylemlerinden çağrılır. `change` birden çok kez çalışabilir. */
export function updateJson<T>(name: string, fallback: T, change: (current: T) => T): Promise<void> {
  if (useBlob) return updateBlobJson(name, fallback, change);

  // Yerelde işlemler sıraya konur; dosya yarım yazılmasın diye önce geçici dosyaya yazılır.
  const task = queue.then(async () => {
    const next = change(await readJson(name, fallback));
    const temporary = `${name}.${randomUUID()}.tmp`;
    await writeFileData(temporary, Buffer.from(JSON.stringify(next, null, 2)), "application/json");
    await rename(filePath(temporary), filePath(name));
  });
  queue = task.catch(() => undefined);
  return task;
}
