const formatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  minimumFractionDigits: 2
});

export function formatPrice(value: number) {
  return formatter.format(value);
}

export const FREE_SHIPPING_THRESHOLD = 750;
export const SHIPPING_FEE = 79.9;
