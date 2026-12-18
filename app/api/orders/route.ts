import { createOrder, OrderValidationError } from "@/lib/orders";
import type { CreateOrderInput } from "@/lib/types";

export async function POST(request: Request) {
  let input: CreateOrderInput;
  try {
    input = (await request.json()) as CreateOrderInput;
  } catch {
    return Response.json({ message: "Geçersiz istek." }, { status: 400 });
  }
  try {
    const order = createOrder(input);
    return Response.json(order, { status: 201 });
  } catch (error) {
    if (error instanceof OrderValidationError) return Response.json({ message: error.message }, { status: 422 });
    console.error(error);
    return Response.json({ message: "Sipariş oluşturulamadı. Lütfen tekrar deneyin." }, { status: 500 });
  }
}
