import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Yönetim panelinden değiştirilen veriler (JSON dosyaları ve yüklenen fotoğraflar) burada durur.
 * Sunucuda kalıcı bir klasör olmalıdır; `DATA_DIR` ile başka bir yere taşınabilir.
 */
export const dataDir = process.env.DATA_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), "data");
export const uploadsDir = path.join(/* turbopackIgnore: true */ dataDir, "uploads");

const filePath = (name: string) => path.join(/* turbopackIgnore: true */ dataDir, name);

export async function readJson<T>(name: string, fallback: T): Promise<T> {
  let text: string;
  try {
    text = await readFile(filePath(name), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw error;
  }
  return JSON.parse(text) as T;
}

let queue: Promise<unknown> = Promise.resolve();

/** Oku-değiştir-yaz işlemlerini sıraya koyar; dosya yarım yazılmasın diye önce geçici dosyaya yazar. */
export function updateJson<T>(name: string, fallback: T, change: (current: T) => T): Promise<void> {
  const task = queue.then(async () => {
    const next = change(await readJson(name, fallback));
    await mkdir(dataDir, { recursive: true });
    const temporary = filePath(`${name}.${randomUUID()}.tmp`);
    await writeFile(temporary, JSON.stringify(next, null, 2), "utf8");
    await rename(temporary, filePath(name));
  });
  queue = task.catch(() => undefined);
  return task;
}
