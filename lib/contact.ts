/**
 * İşletmenin iletişim bilgileri. Üst şerit, iletişim sayfası ve alt bilgi buradan okur.
 */
export const contact = {
  address: ["Haraparası Mah. İzzet Güçlü Cad. No:1.1/Tic15 SP1 1.Blok", "Merkez Antakya / HATAY"],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Harapara%C4%B1s%C4%B1+Mah.+%C4%B0zzet+G%C3%BC%C3%A7l%C3%BC+Cad.+Antakya+Hatay",
  phone: "0536 263 96 23",
  whatsapp: "0536 263 96 23",
  email: "hataydogangida@gmail.com",
  hours: [
    { days: "Pazartesi – Pazar", time: "08:30 – 19:00" },
  ]
} as const;

/** Sosyal medya hesapları. `url` boş bırakılan hesap sitede gösterilmez. */
export const socialAccounts: { name: string; url: string }[] = [
  { name: "Instagram", url: "https://www.instagram.com/doganbaharatcilik/" },
  { name: "Facebook", url: "https://www.facebook.com/doganbaharat" }
];

/** "+90 326 000 00 00" → "+903260000000" (tel: / wa.me bağlantıları için) */
export function phoneHref(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}

/** "0536 263 96 23" → "905362639623" (wa.me ülke koduyla, başında + olmadan ister) */
export function whatsappNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `90${digits.slice(1)}` : digits;
}
