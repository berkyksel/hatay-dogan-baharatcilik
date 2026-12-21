import { categories, type CategorySlug } from "./categories.ts";
import type { Product } from "./types.ts";

type CatalogEntry = Omit<Product, "id" | "imageUrl" | "category" | "categorySlug"> & {
  categorySlug: CategorySlug;
  /** Ürün görselinde kullanılan baharat rengi */
  color: string;
};

const categoryNames: Record<string, string> = Object.fromEntries(
  categories.map((category) => [category.slug, category.name])
);

const entries: CatalogEntry[] = [
  {
    slug: "hatay-pul-biberi",
    name: "Hatay Pul Biberi",
    description:
      "Amik Ovası'nda yetişen biberlerden, güneşte kurutulup taş değirmende iri çekilir. Hafif yağlı dokusu ve dengeli acısıyla kebaptan kahvaltıya her sofraya yakışır.",
    categorySlug: "baharatlar",
    weight: "250 g",
    price: 189.9,
    compareAtPrice: 219.9,
    stock: 42,
    featured: true,
    color: "#b3261e"
  },
  {
    slug: "hatay-zahteri",
    name: "Hatay Zahteri",
    description:
      "Dağ kekiği, susam, sumak ve kimyonla hazırlanan geleneksel Antakya karışımı. Zeytinyağına bandırılan sıcak ekmekle kahvaltıların vazgeçilmezi.",
    categorySlug: "baharatlar",
    weight: "200 g",
    price: 149.9,
    compareAtPrice: 169.9,
    stock: 35,
    featured: true,
    color: "#6b7a3a"
  },
  {
    slug: "eksi-sumak",
    name: "Ekşi Sumak",
    description:
      "Tuzsuz, katkısız Hatay sumağı. Soğan salatasına, içli köfteye ve kısıra ferah bir ekşilik katar.",
    categorySlug: "baharatlar",
    weight: "200 g",
    price: 129.9,
    stock: 50,
    featured: true,
    color: "#7a1f2b"
  },
  {
    slug: "isot-biberi",
    name: "İsot Biberi",
    description:
      "Gündüz güneşte, gece örtü altında terletilerek kurutulan koyu renkli biber. Is kokulu, tatlımsı ve derin bir acılık sunar.",
    categorySlug: "baharatlar",
    weight: "250 g",
    price: 199.9,
    stock: 28,
    featured: true,
    color: "#3d1512"
  },
  {
    slug: "tatli-toz-biber",
    name: "Tatlı Toz Biber",
    description:
      "Acısız kırmızı biberden ince çekilmiş, canlı renkli toz biber. Yemeklere ve soslara renk ve hafif tatlılık verir.",
    categorySlug: "baharatlar",
    weight: "250 g",
    price: 139.9,
    stock: 60,
    featured: false,
    color: "#d0421b"
  },
  {
    slug: "kimyon",
    name: "Kimyon",
    description:
      "Tane kimyonun taze çekilmişi. Köfte, kuru baklagil ve et yemeklerinde aromasını hemen belli eder.",
    categorySlug: "baharatlar",
    weight: "150 g",
    price: 119.9,
    stock: 44,
    featured: false,
    color: "#8a6a3b"
  },
  {
    slug: "tane-karabiber",
    name: "Tane Karabiber",
    description:
      "Değirmende taze çekmek için iri taneli siyah biber. Keskin ve odunsu aroması çekildiği anda ortaya çıkar.",
    categorySlug: "baharatlar",
    weight: "150 g",
    price: 159.9,
    stock: 31,
    featured: false,
    color: "#2b2723"
  },
  {
    slug: "defne-yapragi",
    name: "Defne Yaprağı",
    description:
      "Hatay dağlarından elle toplanmış, gölgede kurutulmuş defne yaprakları. Çorba, pilav ve haşlamalara hafif bir orman kokusu verir.",
    categorySlug: "baharatlar",
    weight: "50 g",
    price: 69.9,
    stock: 70,
    featured: false,
    color: "#4f6b3a"
  },
  {
    slug: "yedi-tur-baharat",
    name: "Yedi Tür Baharat",
    description:
      "Yenibahar, karabiber, tarçın, karanfil, kişniş, muskat ve zencefilin dengeli karışımı. Antakya mutfağının etli yemeklerinde kullanılır.",
    categorySlug: "baharatlar",
    weight: "100 g",
    price: 134.9,
    stock: 26,
    featured: false,
    color: "#6e4527"
  },
  {
    slug: "kofte-baharati",
    name: "Köfte Baharatı",
    description:
      "Kimyon, pul biber, karabiber ve kekikle hazırlanmış ev usulü karışım. Izgara köfteden içli köfteye kadar.",
    categorySlug: "baharatlar",
    weight: "150 g",
    price: 114.9,
    stock: 38,
    featured: false,
    color: "#94502b"
  },
  {
    slug: "kisir-salata-baharati",
    name: "Kısır & Salata Baharatı",
    description:
      "Sumak, nane, pul biber ve tuzun ferah karışımı. Kısır, gavurdağı ve yeşil salatalar için tek kaşık yeter.",
    categorySlug: "baharatlar",
    weight: "150 g",
    price: 104.9,
    stock: 0,
    featured: false,
    color: "#9b3a2c"
  },
  {
    slug: "adacayi",
    name: "Adaçayı",
    description:
      "Yamaçlardan toplanan yaprak adaçayı. Kış akşamlarında ısıtan, ferahlatıcı bir demlik için.",
    categorySlug: "caylar",
    weight: "75 g",
    price: 99.9,
    stock: 40,
    featured: false,
    color: "#7d8f74"
  },
  {
    slug: "ihlamur",
    name: "Ihlamur",
    description:
      "Çiçekleri ve yapraklarıyla birlikte kurutulmuş ıhlamur. Bal ve limonla yumuşak, kokulu bir çay.",
    categorySlug: "caylar",
    weight: "50 g",
    price: 129.9,
    stock: 22,
    featured: false,
    color: "#c2a65a"
  },
  {
    slug: "kusburnu",
    name: "Kuşburnu",
    description:
      "Çekirdeklerinden ayrılmış, iri parça kuşburnu. Mayhoş tadı ve koyu kırmızı rengiyle C vitamini deposu.",
    categorySlug: "caylar",
    weight: "150 g",
    price: 109.9,
    stock: 33,
    featured: false,
    color: "#a8322b"
  }
];

export const products: Product[] = entries.map(({ color: _color, ...entry }, index) => ({
  ...entry,
  id: `p${String(index + 1).padStart(3, "0")}`,
  category: categoryNames[entry.categorySlug],
  imageUrl: `/urunler/${entry.slug}.svg`
}));

/** Görsel üretimi için slug → renk eşlemesi */
export const productColors: Record<string, string> = Object.fromEntries(
  entries.map((entry) => [entry.slug, entry.color])
);
