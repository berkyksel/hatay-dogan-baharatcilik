export const categories = [
  { slug: "salcalar", name: "Salçalar" },
  { slug: "zeytin-ve-zeytinyaglari", name: "Zeytin ve Zeytinyağları" },
  { slug: "soslar-ve-eksiler", name: "Soslar ve Ekşiler" },
  { slug: "baharatlar", name: "Baharatlar" },
  { slug: "sut-urunleri", name: "Süt Ürünleri" },
  { slug: "kurutulmus-sebzeler", name: "Kurutulmuş Sebzeler" },
  { slug: "yoresel-hamur-isleri", name: "Yöresel Hamur İşleri" },
  { slug: "recel-ve-yoresel-tatlilar", name: "Reçel ve Yöresel Tatlılar" },
  { slug: "pekmezler", name: "Pekmezler" }
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
