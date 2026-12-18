const formatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  minimumFractionDigits: 2
});

export function formatPrice(value: number) {
  return formatter.format(value);
}
