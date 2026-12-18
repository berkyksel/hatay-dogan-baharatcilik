export const categories = [
  { slug: "baharatlar", name: "Baharatlar" },
  { slug: "karisimlar", name: "Karışımlar" },
  { slug: "bitki-caylari", name: "Bitki çayları" }
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
