import { products as localProducts } from "@/lib/catalog";
import type { CreateOrderInput, Order, Product } from "@/lib/types";

export class ApiRequestError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = "ApiRequestError";
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, { cache: "no-store", ...init, headers: { "Content-Type": "application/json", ...init?.headers } });
  } catch {
    throw new ApiRequestError("Sunucuya bağlanılamadı. Lütfen daha sonra tekrar deneyin.", 0);
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const message = body && typeof body.message === "string" ? body.message : "İstek başarısız oldu.";
    throw new ApiRequestError(message, response.status);
  }
  return body as T;
}

/**
 * Ürünleri getirir. `baseUrl` verilirse harici API'den, verilmezse yerel katalogdan okur.
 */
export async function getProducts(baseUrl?: string): Promise<Product[]> {
  if (baseUrl) return request<Product[]>(`${baseUrl}/products`);
  return localProducts;
}

export async function getProduct(slug: string, baseUrl?: string): Promise<Product> {
  if (baseUrl) return request<Product>(`${baseUrl}/products/${encodeURIComponent(slug)}`);
  const product = localProducts.find((item) => item.slug === slug);
  if (!product) throw new ApiRequestError("Ürün bulunamadı.", 404);
  return product;
}

/** Tarayıcıdan çağrılır: harici API yoksa uygulamanın kendi /api/orders uç noktasına gönderir. */
export async function createOrder(input: CreateOrderInput, baseUrl?: string): Promise<Order> {
  return request<Order>(`${baseUrl ?? ""}${baseUrl ? "/orders" : "/api/orders"}`, {
    method: "POST",
    body: JSON.stringify(input)
  });
}
