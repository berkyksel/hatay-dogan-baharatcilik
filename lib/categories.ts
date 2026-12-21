export const categories = [
  { slug: "salcalar", name: "Salçalar" },
  { slug: "zeytinyaglari", name: "Zeytinyağları" },
  { slug: "soslar-ve-eksiler", name: "Soslar ve Ekşiler" },
  { slug: "baharatlar", name: "Baharatlar" },
  { slug: "sut-urunleri", name: "Süt Ürünleri" },
  { slug: "caylar", name: "Çaylar" },
  { slug: "bakliyat-ve-tahil", name: "Bakliyat ve Tahıl Ürünleri" }
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
