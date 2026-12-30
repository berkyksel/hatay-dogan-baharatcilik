const turkish: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };

/** "Acı Biber Turşusu" → "aci-biber-tursusu"; aynı adres varsa sonuna sayı eklenir. */
export function uniqueSlug(name: string, existing: { slug: string }[]) {
  const base =
    name
      .toLocaleLowerCase("tr")
      .replace(/[çğıöşü]/g, (letter) => turkish[letter])
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "yeni";
  const taken = new Set(existing.map((item) => item.slug));
  let slug = base;
  for (let number = 2; taken.has(slug); number += 1) slug = `${base}-${number}`;
  return slug;
}
