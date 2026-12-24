import { categories, type CategorySlug } from "./categories.ts";
import type { Product } from "./types.ts";

type CatalogEntry = Omit<Product, "id" | "imageUrl" | "category" | "categorySlug"> & {
  categorySlug: CategorySlug;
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
    featured: false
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
    featured: true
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
    featured: true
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: true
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: true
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
    featured: true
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: true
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: true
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: false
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
    featured: true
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
    featured: false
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
    featured: false
  }
];

/** Fotoğrafı JPG dışında bir formatta olan ürünler; diğerleri `.jpg`. */
const imageExtensions: Record<string, string> = {
  "dil-peyniri": "png",
  "lavas-peyniri": "png",
  "kizartmalik-peynir": "webp"
};

export const products: Product[] = entries.map((entry, index) => ({
  ...entry,
  id: `p${String(index + 1).padStart(3, "0")}`,
  category: categoryNames[entry.categorySlug],
  imageUrl: `/urunler/${entry.slug}.${imageExtensions[entry.slug] ?? "jpg"}`
}));
