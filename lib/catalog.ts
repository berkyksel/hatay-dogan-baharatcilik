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
    slug: "domates-salcasi",
    name: "Domates Salçası",
    description:
      "Güneşte kıvamına getirilmiş, katkısız ev usulü domates salçası. Yemeklere koyu renk ve derin bir lezzet verir.",
    categorySlug: "salcalar",
    weight: "1 kg",
    price: 219.9,
    stock: 40,
    featured: false,
    color: "#b52a1c"
  },
  {
    slug: "biber-salcasi",
    name: "Biber Salçası (Acı - Tatlı)",
    description:
      "Hatay biberlerinden güneşte hazırlanan biber salçası. Acı ve tatlı seçenekleriyle kahvaltıdan yemeğe her sofraya.",
    categorySlug: "salcalar",
    weight: "1 kg",
    price: 249.9,
    stock: 40,
    featured: true,
    color: "#9e2417"
  },
  {
    slug: "zeytinyagi",
    name: "Zeytinyağı",
    description:
      "Hatay zeytinlerinden soğuk sıkım natürel zeytinyağı. Meyvemsi aroması ve hafif acımsı bitişiyle.",
    categorySlug: "zeytin-ve-zeytinyaglari",
    weight: "1 L",
    price: 599.9,
    stock: 30,
    featured: true,
    color: "#8c8a2a"
  },
  {
    slug: "cekirdeksiz-yesil-zeytin",
    name: "Çekirdeksiz Yeşil Zeytin",
    description:
      "Çekirdeği çıkarılmış, dolgun ve gevrek yeşil zeytin. Kahvaltıya ve salatalara hazır.",
    categorySlug: "zeytin-ve-zeytinyaglari",
    weight: "1 kg",
    price: 289.9,
    stock: 30,
    featured: false,
    color: "#6f7d2c"
  },
  {
    slug: "halhali-yesil-zeytin",
    name: "Halhalı Yeşil Zeytin",
    description:
      "Hatay'ın meşhur halhalı zeytini; kırılarak hazırlanan, kendine has acımsı tadıyla yöresel bir lezzet.",
    categorySlug: "zeytin-ve-zeytinyaglari",
    weight: "1 kg",
    price: 269.9,
    stock: 30,
    featured: false,
    color: "#5d6b26"
  },
  {
    slug: "siyah-zeytin",
    name: "Siyah Zeytin",
    description:
      "Dalında olgunlaşmış, doğal yöntemle tatlandırılmış siyah zeytin.",
    categorySlug: "zeytin-ve-zeytinyaglari",
    weight: "1 kg",
    price: 259.9,
    stock: 30,
    featured: false,
    color: "#2e2a26"
  },
  {
    slug: "hakiki-nar-eksisi",
    name: "Hakiki Nar Ekşisi",
    description:
      "Yalnızca nar suyunun kazanda kaynatılmasıyla elde edilen, şekersiz ve katkısız hakiki nar ekşisi.",
    categorySlug: "soslar-ve-eksiler",
    weight: "500 ml",
    price: 229.9,
    stock: 35,
    featured: true,
    color: "#5c1420"
  },
  {
    slug: "salamura-zeytinyagli-kekik",
    name: "Salamura Zeytinyağlı Kekik",
    description:
      "Taze kekiğin salamura edilip zeytinyağıyla buluştuğu yöresel meze. Kahvaltıda ekmeğe sürülür.",
    categorySlug: "soslar-ve-eksiler",
    weight: "500 g",
    price: 199.9,
    stock: 25,
    featured: false,
    color: "#4f6b3a"
  },
  {
    slug: "tahin",
    name: "Tahin",
    description:
      "Kavrulmuş susamın taş değirmende çekilmesiyle hazırlanan akışkan tahin.",
    categorySlug: "soslar-ve-eksiler",
    weight: "500 g",
    price: 179.9,
    stock: 40,
    featured: false,
    color: "#c79a5b"
  },
  {
    slug: "sumak",
    name: "Sumak",
    description:
      "Tuzsuz, katkısız Hatay sumağı. Soğan salatasına, içli köfteye ve kısıra ferah bir ekşilik katar.",
    categorySlug: "baharatlar",
    weight: "250 g",
    price: 129.9,
    stock: 50,
    featured: false,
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
    slug: "cok-aci-pul-biber-samandag",
    name: "Çok Acı Pul Biber (Samandağ)",
    description:
      "Samandağ biberlerinden güneşte kurutulup iri çekilmiş, acıyı sevenler için gerçekten çok acı pul biber.",
    categorySlug: "baharatlar",
    weight: "250 g",
    price: 189.9,
    stock: 42,
    featured: true,
    color: "#b3261e"
  },
  {
    slug: "koy-tereyagi",
    name: "Köy Tereyağı",
    description:
      "Köy sütünün kaymağından yayıkta elde edilen, doğal sarı renkli tereyağı.",
    categorySlug: "sut-urunleri",
    weight: "500 g",
    price: 449.9,
    stock: 20,
    featured: false,
    color: "#e3b94a"
  },
  {
    slug: "orgu-peyniri",
    name: "Örgü Peyniri",
    description:
      "Elde örülerek hazırlanan, lif lif ayrılan yöresel Hatay peyniri.",
    categorySlug: "sut-urunleri",
    weight: "500 g",
    price: 259.9,
    stock: 20,
    featured: false,
    color: "#e8dcb8"
  },
  {
    slug: "lavas-peyniri",
    name: "Lavaş Peyniri",
    description:
      "İnce açılarak katlanan, tuzu dengeli yumuşak yöresel peynir.",
    categorySlug: "sut-urunleri",
    weight: "500 g",
    price: 249.9,
    stock: 20,
    featured: false,
    color: "#ebe0c0"
  },
  {
    slug: "ip-peyniri",
    name: "İp Peyniri",
    description:
      "İnce iplikler hâlinde çekilip örülen, çörek otuyla tatlandırılan peynir.",
    categorySlug: "sut-urunleri",
    weight: "500 g",
    price: 259.9,
    stock: 20,
    featured: false,
    color: "#e6d8ae"
  },
  {
    slug: "corek-otlu-peynir",
    name: "Çörek Otlu Peynir",
    description:
      "Bol çörek otuyla hazırlanan, aromalı kahvaltılık peynir.",
    categorySlug: "sut-urunleri",
    weight: "500 g",
    price: 239.9,
    stock: 20,
    featured: false,
    color: "#cfc29a"
  },
  {
    slug: "kizartmalik-peynir",
    name: "Kızartmalık Peynir",
    description:
      "Tavada ve ızgarada erimeden kızaran, dışı çıtır içi yumuşak peynir.",
    categorySlug: "sut-urunleri",
    weight: "500 g",
    price: 239.9,
    stock: 20,
    featured: false,
    color: "#e2cf98"
  },
  {
    slug: "dil-peyniri",
    name: "Dil Peyniri",
    description:
      "Lif lif ayrılan, hafif tuzlu ve yumuşak dokulu dil peyniri.",
    categorySlug: "sut-urunleri",
    weight: "500 g",
    price: 249.9,
    stock: 20,
    featured: false,
    color: "#efe5c6"
  },
  {
    slug: "tuzlu-yogurt",
    name: "Tuzlu Yoğurt",
    description:
      "Süzülüp tuzlanarak uzun süre saklanabilen yoğun kıvamlı yöresel yoğurt.",
    categorySlug: "sut-urunleri",
    weight: "1 kg",
    price: 219.9,
    stock: 20,
    featured: false,
    color: "#f1ece0"
  },
  {
    slug: "surk-peyniri-cokelek",
    name: "Sürk Peyniri (Çökelek)",
    description:
      "Çökeleğin pul biber, kekik ve baharatlarla yoğrulup olgunlaştırıldığı Hatay'a özgü peynir.",
    categorySlug: "sut-urunleri",
    weight: "500 g",
    price: 229.9,
    stock: 20,
    featured: true,
    color: "#c0582f"
  },
  {
    slug: "domates-kurusu",
    name: "Domates Kurusu",
    description:
      "Güneşte kurutulmuş domates. Dolmaya, salataya ve mezelere yoğun bir tat katar.",
    categorySlug: "kurutulmus-sebzeler",
    weight: "250 g",
    price: 149.9,
    stock: 30,
    featured: false,
    color: "#a3301f"
  },
  {
    slug: "kuru-biber",
    name: "Kuru Biber (Acı - Tatlı)",
    description:
      "Dolmalık ve yemeklik, ipe dizilip güneşte kurutulmuş biber. Acı ve tatlı seçenekleriyle.",
    categorySlug: "kurutulmus-sebzeler",
    weight: "250 g",
    price: 169.9,
    stock: 30,
    featured: false,
    color: "#8e1f16"
  },
  {
    slug: "patlican-kurusu",
    name: "Patlıcan Kurusu",
    description:
      "Oyulup ipe dizilerek güneşte kurutulmuş dolmalık patlıcan.",
    categorySlug: "kurutulmus-sebzeler",
    weight: "1 bağ / 50 adet",
    price: 179.9,
    stock: 25,
    featured: false,
    color: "#4a2a3d"
  },
  {
    slug: "cevizli-kombe",
    name: "Cevizli Kömbe",
    description:
      "Bol cevizli, mahlep ve baharatla kokulandırılmış geleneksel Hatay kömbesi.",
    categorySlug: "yoresel-hamur-isleri",
    weight: "500 g",
    price: 219.9,
    stock: 20,
    featured: true,
    color: "#a5713d"
  },
  {
    slug: "hurmali-kombe",
    name: "Hurmalı Kömbe",
    description:
      "Hurma içli, yumuşak dokulu bayram kömbesi.",
    categorySlug: "yoresel-hamur-isleri",
    weight: "500 g",
    price: 209.9,
    stock: 20,
    featured: false,
    color: "#7b4a2a"
  },
  {
    slug: "sade-kombe",
    name: "Sade Kömbe",
    description:
      "Mahlep ve çörek otu kokulu, çayın yanına sade kömbe.",
    categorySlug: "yoresel-hamur-isleri",
    weight: "500 g",
    price: 179.9,
    stock: 20,
    featured: false,
    color: "#c08b4e"
  },
  {
    slug: "hatay-kulcesi",
    name: "Hatay Külçesi (Yağlı Börek)",
    description:
      "Kat kat yağlı hamurdan hazırlanan, çıtır yöresel külçe.",
    categorySlug: "yoresel-hamur-isleri",
    weight: "500 g",
    price: 199.9,
    stock: 20,
    featured: false,
    color: "#c99a52"
  },
  {
    slug: "ozel-karisim-biberli-ekmek",
    name: "Özel Karışım Biberli Ekmek",
    description:
      "Biber salçası, soğan ve baharatlardan oluşan özel karışımla hazırlanan Antakya biberli ekmeği.",
    categorySlug: "yoresel-hamur-isleri",
    weight: "1 adet",
    price: 89.9,
    stock: 25,
    featured: false,
    color: "#b5482a"
  },
  {
    slug: "ceviz-receli",
    name: "Ceviz Reçeli",
    description:
      "Yeşil cevizden sabırla hazırlanan, koyu renkli geleneksel reçel.",
    categorySlug: "recel-ve-yoresel-tatlilar",
    weight: "450 g",
    price: 289.9,
    stock: 20,
    featured: false,
    color: "#3b2418"
  },
  {
    slug: "turunc-receli",
    name: "Turunç Reçeli",
    description:
      "Turunç kabuğundan hazırlanan, mayhoş ve kokulu reçel.",
    categorySlug: "recel-ve-yoresel-tatlilar",
    weight: "450 g",
    price: 199.9,
    stock: 20,
    featured: false,
    color: "#d8892a"
  },
  {
    slug: "kabak-tatlisi",
    name: "Kabak Tatlısı",
    description:
      "Kireçli suda bekletilerek hazırlanan, dışı çıtır içi yumuşak kabak tatlısı.",
    categorySlug: "recel-ve-yoresel-tatlilar",
    weight: "500 g",
    price: 189.9,
    stock: 20,
    featured: false,
    color: "#d9792b"
  },
  {
    slug: "cevizli-pekmezli-sucuk",
    name: "Bol Cevizli ve Pekmezli Sucuk",
    description:
      "İpe dizili cevizlerin pekmezli bulamaca batırılıp kurutulmasıyla yapılan geleneksel sucuk.",
    categorySlug: "recel-ve-yoresel-tatlilar",
    weight: "500 g",
    price: 329.9,
    stock: 20,
    featured: true,
    color: "#5a2a1e"
  },
  {
    slug: "sivi-uzum-pekmezi",
    name: "Sıvı Üzüm Pekmezi",
    description:
      "Üzüm şırasının kazanda kaynatılmasıyla elde edilen, şekersiz akışkan pekmez.",
    categorySlug: "pekmezler",
    weight: "1 kg",
    price: 229.9,
    stock: 30,
    featured: false,
    color: "#3a1a1c"
  },
  {
    slug: "harnup-pekmezi",
    name: "Keçiboynuzu (Harnup) Pekmezi",
    description:
      "Keçiboynuzundan elde edilen, şekersiz ve katkısız geleneksel harnup pekmezi.",
    categorySlug: "pekmezler",
    weight: "1 kg",
    price: 239.9,
    stock: 30,
    featured: false,
    color: "#4a2a1a"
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
