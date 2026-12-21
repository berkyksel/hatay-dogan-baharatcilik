/**
 * İşletmenin iletişim bilgileri. İletişim sayfası ve alt bilgi buradan okur.
 * TODO: Telefon, WhatsApp ve e-posta yer tutucudur; gerçek bilgilerle değiştirin.
 */
export const contact = {
  address: ["Uzun Çarşı", "Antakya / Hatay"],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Uzun+%C3%87ar%C5%9F%C4%B1+Antakya+Hatay",
  phone: "+90 326 000 00 00",
  whatsapp: "+90 500 000 00 00",
  email: "info@hataydogangida.com",
  hours: [
    { days: "Pazartesi – Cumartesi", time: "08:30 – 19:00" },
    { days: "Pazar", time: "Kapalı" }
  ]
} as const;

/** "+90 326 000 00 00" → "+903260000000" (tel: / wa.me bağlantıları için) */
export function phoneHref(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}
