// Ürün görsellerini (public/urunler/*.svg) katalogdan üretir.
// Çalıştırma: npm run images
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { productColors, products } from "../lib/catalog.ts";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "urunler");
mkdirSync(outDir, { recursive: true });

function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(v + amount * 255)));
  const r = ch(n >> 16), g = ch((n >> 8) & 255), b = ch(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

// Rengi krem (#f7f4ec) ile karıştırır: weight 0 → renk, 1 → krem
function mix(hex: string, weight: number) {
  const a = parseInt(hex.slice(1), 16), b = 0xf7f4ec;
  const ch = (shift: number) => Math.round(((a >> shift) & 255) * (1 - weight) + ((b >> shift) & 255) * weight);
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
}

function escape(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Basit, tekrarlanabilir rastgele sayı üreteci: her ürün hep aynı görseli alır.
function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) % 10000) / 10000;
}

for (const product of products) {
  const color = productColors[product.slug];
  const rand = rng(product.slug);
  const words = product.name.split(" ");
  const lines = words.length > 2 ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")] : [product.name];
  const grains = Array.from({ length: 70 }, () => {
    const angle = rand() * Math.PI;
    const radius = rand();
    const x = 400 + Math.cos(angle) * 230 * radius;
    const y = 790 - Math.sin(angle) * 95 * radius;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2 + rand() * 4).toFixed(1)}" fill="${shade(color, rand() * 0.3 - 0.15)}" opacity="0.9"/>`;
  }).join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 940" role="img" aria-label="${escape(product.name)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(color, 0.86)}"/><stop offset="1" stop-color="${mix(color, 0.74)}"/></linearGradient>
    <linearGradient id="bag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9a77a"/><stop offset="0.55" stop-color="#d8b98d"/><stop offset="1" stop-color="#b8956a"/></linearGradient>
    <radialGradient id="mound" cx="0.5" cy="0.25" r="0.8"><stop offset="0" stop-color="${shade(color, 0.12)}"/><stop offset="1" stop-color="${shade(color, -0.12)}"/></radialGradient>
  </defs>
  <rect width="800" height="940" fill="url(#bg)"/>
  <ellipse cx="400" cy="805" rx="330" ry="40" fill="#24251d" opacity="0.12"/>
  <path d="M235 215 L565 215 L590 760 L210 760 Z" fill="url(#bag)"/>
  <path d="M235 215 L265 160 L535 160 L565 215 Z" fill="#b38e62"/>
  <path d="M265 160 L285 130 L515 130 L535 160 Z" fill="#a07c52"/>
  <rect x="270" y="330" width="260" height="250" rx="14" fill="#f7f4ec"/>
  <rect x="285" y="345" width="230" height="220" rx="8" fill="none" stroke="${color}" stroke-width="2" opacity="0.5"/>
  <text x="400" y="385" text-anchor="middle" font-family="Georgia, serif" font-size="18" letter-spacing="4" fill="${shade(color, -0.05)}">HATAY DOĞAN GIDA</text>
  ${lines.map((line, i) => `<text x="400" y="${(lines.length === 1 ? 465 : 445) + i * 44}" text-anchor="middle" font-family="Georgia, serif" font-size="${line.length > 12 ? 32 : 38}" font-weight="bold" fill="#24251d">${escape(line)}</text>`).join("\n  ")}
  <text x="400" y="540" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" letter-spacing="3" fill="#5f6841">HATAY · ${escape(product.weight.toUpperCase())}</text>
  <path d="M170 800 Q400 560 630 800 Z" fill="url(#mound)"/>
  ${grains}
  <g transform="rotate(-18 640 780)"><ellipse cx="560" cy="800" rx="50" ry="28" fill="#8a5a33"/><ellipse cx="560" cy="796" rx="40" ry="19" fill="${color}"/><rect x="605" y="790" width="170" height="16" rx="8" fill="#8a5a33"/></g>
</svg>
`;
  writeFileSync(join(outDir, `${product.slug}.svg`), svg);
}

console.log(`${products.length} ürün görseli üretildi → ${outDir}`);
