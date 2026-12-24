# Hatay Doğan Gıda

Next.js 16 (App Router) + Tailwind CSS ile yazılmış baharat e-ticaret sitesi.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # üretim derlemesi
```

## Yapı

- `app/` — sayfalar: ana sayfa, `/urunler`, `/urunler/[slug]`, `/sepet`, `/odeme`, `/hesap`
- `app/api/` — `GET /api/products`, `GET /api/products/[slug]`, `POST /api/orders`
- `lib/catalog.ts` — ürün listesi (fiyat, stok, açıklama burada düzenlenir)
- `lib/orders.ts` — sipariş doğrulama ve bellek içi depo (sunucu yeniden başlayınca sıfırlanır)
- `components/` — sepet (localStorage), ürün kartı, başlık vb.
- `public/urunler/<slug>.jpg` — ürün fotoğrafları (JPG dışındakiler `lib/catalog.ts` içindeki `imageExtensions`'ta)

`NEXT_PUBLIC_API_URL` tanımlanırsa ürünler ve siparişler o harici API'den okunur/gönderilir.

> Ödeme sağlayıcısı bağlı değildir; siparişler "beklemede" durumunda oluşturulur.
