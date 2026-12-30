# Hatay Doğan Gıda

Next.js 16 (App Router) + Tailwind CSS ile yazılmış baharat e-ticaret sitesi.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # üretim derlemesi
```

## Yapı

- `app/` — sayfalar: ana sayfa, `/urunler`, `/urunler/[slug]`, `/galeri`, `/hikayemiz`, `/iletisim`, `/admin`
- `app/api/` — `GET /api/products`, `GET /api/products/[slug]`, `POST /api/orders`
- `lib/catalog.ts` — ürün listesi (başlangıç verisi; panelden ilk ürün değişikliğinden sonra `data/products.json` geçerli olur)
- `lib/orders.ts` — sipariş doğrulama ve bellek içi depo (sunucu yeniden başlayınca sıfırlanır)
- `components/` — sepet (localStorage), ürün kartı, başlık vb.
- `public/urunler/<slug>.jpg` — ürün fotoğrafları (JPG dışındakiler `lib/catalog.ts` içindeki `imageExtensions`'ta)

## Yönetim paneli

`/admin` adresinden girilir. Galeri fotoğrafları buradan yönetilir; ürünler kategorilere göre eklenir,
düzenlenir ve silinir. Kategoriler eklenir, yeniden adlandırılır ve silinir (`data/categories.json`; başlangıç listesi `lib/categories.ts`).

1. `.env.example` içindeki `ADMIN_USERNAME`, `ADMIN_PASSWORD` ve `ADMIN_SESSION_SECRET` değerlerini `.env.local` dosyasında
   (canlıda barındırma hizmetinin ortam değişkenlerinde) tanımlayın. Şifreyi değiştirmek açık oturumları kapatır.
2. Değişiklikler yerelde `data/` klasörüne yazılır (`DATA_DIR` ile değiştirilebilir). Bu klasör git'e girmez; yedeğini alın.

### Vercel

1. Projeyi GitHub deposundan içe aktarın ve üç `ADMIN_*` değerini ortam değişkenlerine ekleyin.
2. Projenin **Storage** sekmesinden **özel (Private)** bir Blob deposu oluşturup projeye bağlayın, ardından yeniden yayınlayın.

Blob bağlı olduğunda panel verisi ve fotoğraflar oraya yazılır. Bağlı değilse site çalışır ama panel kayıt yapamaz.

`NEXT_PUBLIC_API_URL` tanımlanırsa ürünler ve siparişler o harici API'den okunur/gönderilir.

> Ödeme sağlayıcısı bağlı değildir; siparişler "beklemede" durumunda oluşturulur.
