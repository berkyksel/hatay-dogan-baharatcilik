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
      "Hatay'ın olgun domateslerinden geleneksel yöntemlerle hazırlanan ev yapımı domates salçası. Yoğun kıvamı ve doğal aromasıyla yemeklerinize gerçek domates lezzeti katar.",
    categorySlug: "salcalar",
    price: 150,
    stock: 40,
    featured: false
  },
  {
    slug: "biber-salcasi",
    name: "Biber Salçası (Acı - Tatlı)",
    description:
      "Hatay'ın taze kırmızı biberlerinden geleneksel yöntemlerle hazırlanan ev yapımı biber salçası. Acı ve tatlı seçenekleriyle yemeklerinize yoğun biber aroması kazandırır.",
    categorySlug: "salcalar",
    price: 200,
    stock: 40,
    featured: true
  },
  {
    slug: "zeytinyagi",
    name: "Zeytinyağı",
    description:
      "Hatay Altınözü zeytinlerinden elde edilen zeytinyağı. Kendine özgü aromasıyla kahvaltılarda, salatalarda ve yemeklerde kullanılabilir.",
    categorySlug: "zeytin-ve-zeytinyaglari",
    price: 400,
    stock: 30,
    featured: true
  },
  {
    slug: "cekirdeksiz-yesil-zeytin",
    name: "Çekirdeksiz Yeşil Zeytin",
    description:
      "Özenle seçilmiş yeşil zeytinlerden hazırlanan çekirdeksiz zeytin. Pratik tüketimiyle kahvaltı ve meze sofraları için idealdir.",
    categorySlug: "zeytin-ve-zeytinyaglari",
    price: 350,
    stock: 30,
    featured: false
  },
  {
    slug: "halhali-yesil-zeytin",
    name: "Halhalı Yeşil Zeytin",
    description:
      "Hatay'ın yöresel Halhalı zeytinlerinden geleneksel yöntemlerle hazırlanan yeşil zeytin. Kendine özgü aromasıyla yöresel kahvaltı sofralarının vazgeçilmezidir.",
    categorySlug: "zeytin-ve-zeytinyaglari",
    price: 350,
    stock: 30,
    featured: false
  },
  {
    slug: "siyah-zeytin",
    name: "Siyah Zeytin",
    description:
      "Hatay'ın köylerinden özenle seçilen siyah zeytinler, geleneksel yöntemlerle hazırlanır. Kahvaltılarda ve yemeklerin yanında tüketilebilir.",
    categorySlug: "zeytin-ve-zeytinyaglari",
    price: 250,
    stock: 30,
    featured: false
  },
  {
    slug: "hakiki-nar-eksisi",
    name: "Hakiki Nar Ekşisi",
    description:
      "Hatay narlarından geleneksel yöntemlerle kaynatılarak hazırlanan nar ekşisi. Yoğun kıvamı ve belirgin ekşi aromasıyla salata, kısır ve mezelerde kullanılır.",
    categorySlug: "soslar-ve-eksiler",
    price: 400,
    stock: 35,
    featured: true
  },
  {
    slug: "salamura-zeytinyagli-kekik",
    name: "Salamura Zeytinyağlı Kekik",
    description:
      "Hatay'ın dağlarından toplanan kekiklerin salamura yöntemiyle hazırlanmış hâli. Zeytinyağıyla birlikte kahvaltılarda, salatalarda ve mezelerde tüketilebilir.",
    categorySlug: "soslar-ve-eksiler",
    price: 250,
    stock: 25,
    featured: false
  },
  {
    slug: "tahin",
    name: "Tahin",
    description:
      "Susamların öğütülmesiyle elde edilen yoğun kıvamlı tahin. Kahvaltılarda pekmezle birlikte veya tatlı tariflerinde kullanılabilir.",
    categorySlug: "soslar-ve-eksiler",
    price: 250,
    stock: 40,
    featured: false
  },
  {
    slug: "sumak",
    name: "Sumak",
    description:
      "Kendine özgü ekşi aromasıyla sumak; salatalarda, kebaplarda, mezelerde ve yöresel yemeklerde kullanılır.",
    categorySlug: "baharatlar",
    price: 500,
    stock: 50,
    featured: false
  },
  {
    slug: "isot-biberi",
    name: "İsot Biberi",
    description:
      "Kendine has rengi, aroması ve hafif isli lezzetiyle isot biberi. Et yemeklerinde, çorbalarda ve soslarda kullanılabilir.",
    categorySlug: "baharatlar",
    price: 500,
    stock: 28,
    featured: true
  },
  {
    slug: "cok-aci-pul-biber-samandag",
    name: "Çok Acı Pul Biber (Samandağ)",
    description:
      "Hatay'ın Samandağ ilçesine özgü çok acı pul biber. Keskin acılığı ve yoğun aromasıyla yemeklerine belirgin acılık katmak isteyenler için idealdir.",
    categorySlug: "baharatlar",
    price: 500,
    stock: 42,
    featured: true
  },
  {
    slug: "koy-tereyagi",
    name: "Köy Tereyağı",
    description:
      "Hatay köylerinin geleneksel lezzetlerinden köy tereyağı. Kahvaltılarda, hamur işlerinde ve yemeklerde kullanılabilir.",
    categorySlug: "sut-urunleri",
    price: 600,
    stock: 20,
    featured: false
  },
  {
    slug: "orgu-peyniri",
    name: "Örgü Peyniri",
    description:
      "Geleneksel örgü şekliyle hazırlanan Hatay yöresel peyniri. Kendine özgü dokusu ve lezzetiyle kahvaltı sofralarına eşlik eder.",
    categorySlug: "sut-urunleri",
    price: 400,
    stock: 20,
    featured: false
  },
  {
    slug: "lavas-peyniri",
    name: "Lavaş Peyniri",
    description:
      "Hatay'ın yöresel peynir çeşitlerinden lavaş peyniri. Kahvaltılarda ve çeşitli yöresel tariflerde tüketilebilir.",
    categorySlug: "sut-urunleri",
    price: 400,
    stock: 20,
    featured: false
  },
  {
    slug: "ip-peyniri",
    name: "İp Peyniri",
    description:
      "Lif lif ayrılabilen yapısıyla öne çıkan ip peyniri. Kahvaltılarda ve atıştırmalıklarda tercih edilebilir.",
    categorySlug: "sut-urunleri",
    price: 400,
    stock: 20,
    featured: false
  },
  {
    slug: "corek-otlu-peynir",
    name: "Çörek Otlu Peynir",
    description:
      "Çörek otunun kendine özgü aromasıyla zenginleşen yöresel peynir. Kahvaltı ve meze sofraları için lezzetli bir seçenektir.",
    categorySlug: "sut-urunleri",
    price: 400,
    stock: 20,
    featured: false
  },
  {
    slug: "kizartmalik-peynir",
    name: "Kızartmalık Peynir",
    description:
      "Kızartıldığında dışı kızaran, içi yumuşak kalan özel peynir çeşidi. Kahvaltılarda ve sıcak atıştırmalıklarda tüketilebilir.",
    categorySlug: "sut-urunleri",
    price: 400,
    stock: 20,
    featured: false
  },
  {
    slug: "dil-peyniri",
    name: "Dil Peyniri",
    description:
      "Lifli ve kolay ayrılabilen yapısıyla öne çıkan dil peyniri. Kahvaltılarda, tostlarda ve çeşitli tariflerde kullanılabilir.",
    categorySlug: "sut-urunleri",
    price: 400,
    stock: 20,
    featured: false
  },
  {
    slug: "tuzlu-yogurt",
    name: "Tuzlu Yoğurt",
    description:
      "Hatay mutfağının geleneksel lezzetlerinden tuzlu yoğurt. Kendine özgü ekşi ve tuzlu aromasıyla çorbalarda, mezelerde ve yöresel yemeklerde kullanılır.",
    categorySlug: "sut-urunleri",
    price: 300,
    stock: 20,
    featured: false
  },
  {
    slug: "surk-peyniri-cokelek",
    name: "Sürk Peyniri (Çökelek)",
    description:
      "Hatay'a özgü geleneksel sürk peyniri. Baharatlı aroması ve kendine has lezzetiyle kahvaltılarda ve mezelerde tüketilir.",
    categorySlug: "sut-urunleri",
    price: 50,
    stock: 20,
    featured: true
  },
  {
    slug: "domates-kurusu",
    name: "Domates Kurusu",
    description:
      "Hatay güneşinde kurutulan domatesler, yoğun aromasıyla yemeklere ve salatalara lezzet katar. Kahvaltılarda ve çeşitli tariflerde kullanılabilir.",
    categorySlug: "kurutulmus-sebzeler",
    price: 400,
    stock: 30,
    featured: false
  },
  {
    slug: "kuru-biber",
    name: "Kuru Biber (Acı - Tatlı)",
    description:
      "Özenle kurutulmuş acı ve tatlı biber çeşitleri. Dolma ve yöresel yemeklerde kullanıma uygundur.",
    categorySlug: "kurutulmus-sebzeler",
    price: 300,
    stock: 30,
    featured: false
  },
  {
    slug: "patlican-kurusu",
    name: "Patlıcan Kurusu (1 Bağ / 50 Adet)",
    description:
      "Geleneksel yöntemlerle kurutulan patlıcanlar, özellikle yöresel kuru dolma tarifleri için tercih edilir. Bir bağ içerisinde 50 adet bulunmaktadır.",
    categorySlug: "kurutulmus-sebzeler",
    price: 300,
    stock: 25,
    featured: false
  },
  {
    slug: "cevizli-kombe",
    name: "Cevizli Kömbe",
    description:
      "Hatay'ın geleneksel kömbesi, ceviz içi ve yöresel baharatlarla hazırlanır. Taş fırında pişirilen kömbe, çay ve kahve saatlerine eşlik eder.",
    categorySlug: "yoresel-hamur-isleri",
    price: 350,
    stock: 20,
    featured: true
  },
  {
    slug: "hurmali-kombe",
    name: "Hurmalı Kömbe",
    description:
      "Geleneksel Hatay kömbesinin hurmalı çeşidi. Kendine özgü aroması ve tatlı iç harcıyla çay saatleri için ideal bir yöresel lezzettir.",
    categorySlug: "yoresel-hamur-isleri",
    price: 350,
    stock: 20,
    featured: false
  },
  {
    slug: "sade-kombe",
    name: "Sade Kömbe",
    description:
      "Hatay'ın geleneksel tarifine göre özel baharat karışımıyla hazırlanan sade kömbe. Kıtır dokusuyla çay ve kahvenin yanında tüketilebilir.",
    categorySlug: "yoresel-hamur-isleri",
    price: 300,
    stock: 20,
    featured: false
  },
  {
    slug: "hatay-kulcesi",
    name: "Hatay Külçesi (Yağlı Börek)",
    description:
      "Hatay mutfağına özgü külçe, yağlı hamuru ve kendine has lezzetiyle geleneksel bir hamur işidir. Kahvaltılarda ve ara öğünlerde tercih edilir.",
    categorySlug: "yoresel-hamur-isleri",
    price: 50,
    stock: 20,
    featured: false
  },
  {
    slug: "ozel-karisim-biberli-ekmek",
    name: "Özel Karışım Biberli Ekmek",
    description:
      "Hatay'ın meşhur biberli ekmeği, özel baharatlı biber karışımıyla hazırlanır. Yöresel lezzetiyle kahvaltılarda ve ara öğünlerde tüketilebilir.",
    categorySlug: "yoresel-hamur-isleri",
    price: 50,
    stock: 25,
    featured: false
  },
  {
    slug: "ceviz-receli",
    name: "Ceviz Reçeli",
    description:
      "Özenle seçilen cevizlerin geleneksel yöntemlerle hazırlanmasıyla elde edilen yöresel reçel. Kendine özgü aromasıyla kahvaltı sofralarına farklı bir lezzet katar.",
    categorySlug: "recel-ve-yoresel-tatlilar",
    price: 400,
    stock: 20,
    featured: false
  },
  {
    slug: "turunc-receli",
    name: "Turunç Reçeli",
    description:
      "Hatay'ın turunç kabuklarından geleneksel yöntemlerle hazırlanan reçel. Kendine has aroması ve dengeli tatlı-ekşi lezzetiyle kahvaltılarda tercih edilir.",
    categorySlug: "recel-ve-yoresel-tatlilar",
    price: 400,
    stock: 20,
    featured: false
  },
  {
    slug: "kabak-tatlisi",
    name: "Kabak Tatlısı",
    description:
      "Geleneksel yöntemlerle hazırlanan Hatay usulü çıtır kabak tatlısı. Şerbetli yapısı ve kendine özgü dokusuyla yöresel tatlı severler için lezzetli bir seçenektir.",
    categorySlug: "recel-ve-yoresel-tatlilar",
    price: 300,
    stock: 20,
    featured: false
  },
  {
    slug: "cevizli-pekmezli-sucuk",
    name: "Bol Cevizli ve Pekmezli Sucuk",
    description:
      "Ceviz ve pekmezle hazırlanan geleneksel yöresel sucuk. Yoğun cevizli lezzetiyle kahvaltılarda ve çay saatlerinde tüketilebilir.",
    categorySlug: "recel-ve-yoresel-tatlilar",
    price: 400,
    stock: 20,
    featured: true
  },
  {
    slug: "sivi-uzum-pekmezi",
    name: "Sıvı Üzüm Pekmezi",
    description:
      "Üzümlerden geleneksel yöntemlerle hazırlanan sıvı üzüm pekmezi. Kahvaltılarda, tahinle birlikte ve tatlı tariflerinde kullanılabilir.",
    categorySlug: "pekmezler",
    price: 300,
    stock: 30,
    featured: false
  },
  {
    slug: "harnup-pekmezi",
    name: "Keçiboynuzu (Harnup) Pekmezi",
    description:
      "Keçiboynuzundan elde edilen yoğun kıvamlı harnup pekmezi. Kendine özgü aromasıyla kahvaltılarda, tahinle birlikte veya tatlı tariflerinde tüketilebilir.",
    categorySlug: "pekmezler",
    price: 300,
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
