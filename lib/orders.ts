import { products } from "@/lib/catalog";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/format";
import type { CreateOrderInput, Order } from "@/lib/types";

// Geliştirme amaçlı bellek içi sipariş deposu. Sunucu yeniden başlatıldığında sıfırlanır;
// gerçek kullanımda bir veritabanıyla değiştirilmelidir.
const globalStore = globalThis as unknown as { __orders?: Map<string, Order> };
const orders = (globalStore.__orders ??= new Map<string, Order>());

export class OrderValidationError extends Error {}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createOrder(input: CreateOrderInput): Order {
  const customerName = input.customerName?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const phone = input.phone?.replace(/\s+/g, "") ?? "";
  const address = input.address?.trim() ?? "";

  if (customerName.length < 2) throw new OrderValidationError("Lütfen adınızı ve soyadınızı girin.");
  if (!emailPattern.test(email)) throw new OrderValidationError("Lütfen geçerli bir e-posta adresi girin.");
  if (phone.replace(/\D/g, "").length < 10) throw new OrderValidationError("Lütfen geçerli bir telefon numarası girin.");
  if (address.length < 8) throw new OrderValidationError("Lütfen teslimat adresini eksiksiz girin.");
  if (!Array.isArray(input.items) || input.items.length === 0) throw new OrderValidationError("Sepetiniz boş.");

  const items = input.items.map(({ productId, quantity }) => {
    const product = products.find((item) => item.id === productId);
    if (!product) throw new OrderValidationError("Sepetinizdeki bir ürün artık satışta değil.");
    if (!Number.isInteger(quantity) || quantity < 1) throw new OrderValidationError("Geçersiz ürün adedi.");
    if (quantity > product.stock) throw new OrderValidationError(`${product.name} için yeterli stok yok.`);
    return { productId, quantity, name: product.name, unitPrice: product.price };
  });

  const subtotal = round(items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0));
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const order: Order = {
    id: `HDB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    status: "pending",
    customerName,
    email,
    phone,
    address,
    items,
    subtotal,
    shipping,
    total: round(subtotal + shipping),
    createdAt: new Date().toISOString()
  };
  orders.set(order.id, order);
  return order;
}

export function getOrder(id: string) {
  return orders.get(id) ?? null;
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
