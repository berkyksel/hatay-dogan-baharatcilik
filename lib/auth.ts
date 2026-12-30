import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

const COOKIE = "hdg_admin";
const SESSION_SECONDS = 7 * 24 * 60 * 60;
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

function credentials() {
  const { ADMIN_USERNAME: username, ADMIN_PASSWORD: password, ADMIN_SESSION_SECRET: secret } = process.env;
  if (!username || !password || !secret || secret.length < 32) return null;
  return { username, password, secret };
}

const digest = (value: string) => createHash("sha256").update(value).digest();
const safeEqual = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

/** Anahtar şifreye de bağlıdır: şifre değişince açık oturumlar geçersiz olur. */
function sign(expires: string, config: NonNullable<ReturnType<typeof credentials>>) {
  return createHmac("sha256", config.secret)
    .update(JSON.stringify([expires, config.username, config.password]))
    .digest("hex");
}

export async function isAdmin() {
  const config = credentials();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!config || !token) return false;
  const [expires = "", signature = ""] = token.split(".");
  return safeEqual(signature, sign(expires, config)) && Number(expires) > Date.now();
}

// Sunucu belleğinde tutulur; yeniden başlatınca sıfırlanır.
const attempts = new Map<string, { count: number; resetAt: number }>();

function tooManyAttempts(client: string) {
  const now = Date.now();
  for (const [key, entry] of attempts) if (entry.resetAt <= now) attempts.delete(key);
  const entry = attempts.get(client) ?? { count: 0, resetAt: now + WINDOW_MS };
  entry.count += 1;
  attempts.set(client, entry);
  return entry.count > MAX_ATTEMPTS;
}

/** Başarılıysa oturum çerezini yazar ve null, değilse hata mesajı döndürür. */
export async function signIn(username: string, password: string): Promise<string | null> {
  const config = credentials();
  if (!config) return "Yönetici hesabı ayarlanmamış. Sunucudaki ADMIN_* ortam değişkenlerini tanımlayın.";

  const client = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "yerel";
  if (tooManyAttempts(client)) return "Çok fazla hatalı deneme yapıldı. 15 dakika sonra tekrar deneyin.";

  const usernameOk = safeEqual(username, config.username);
  const passwordOk = safeEqual(password, config.password);
  if (!usernameOk || !passwordOk) return "Kullanıcı adı veya şifre hatalı.";

  attempts.delete(client);
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, config)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_SECONDS
  });
  return null;
}

export async function signOut() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}
