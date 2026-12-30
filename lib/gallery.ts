import "server-only";
import { randomUUID } from "node:crypto";
import { readJson, updateJson } from "@/lib/store";
import type { GalleryPhoto } from "@/lib/types";
import { removeUpload, withUpload } from "@/lib/uploads";

const FILE = "gallery.json";

/** Ana sayfada gösterilen fotoğraf sayısı (galerinin ilk fotoğrafları). */
export const HOME_PHOTO_COUNT = 5;

/** Panelden henüz değişiklik yapılmadıysa gösterilen başlangıç galerisi. */
const defaultPhotos: GalleryPhoto[] = [
  ["cok-aci-pul-biber-samandag", "Samandağ pul biberi"],
  ["zeytinyagi", "Altınözü zeytinyağı"],
  ["patlican-kurusu", "İpe dizilmiş kurutmalıklar"],
  ["sumak", "Sumak"],
  ["sade-kombe", "Tepside kömbe"],
  ["siyah-zeytin", "Siyah zeytin"],
  ["kuru-biber", "Kuru biber"],
  ["sivi-uzum-pekmezi", "Üzüm pekmezi"],
  ["halhali-yesil-zeytin", "Halhalı zeytin"],
  ["hurmali-kombe", "Hurmalı kömbe"],
  ["ozel-karisim-biberli-ekmek", "Biberli ekmek"],
  ["kabak-tatlisi", "Kabak tatlısı"]
].map(([slug, caption]) => ({ id: slug, src: `/urunler/${slug}.jpg`, caption }));

export function getGallery() {
  return readJson(FILE, defaultPhotos);
}

/** Yeni fotoğraf galerinin başına eklenir. */
export function addPhoto(image: Buffer, caption: string) {
  return withUpload(image, (src) =>
    updateJson(FILE, defaultPhotos, (photos) => [{ id: randomUUID(), src, caption }, ...photos])
  );
}

export function setCaption(id: string, caption: string) {
  return updateJson(FILE, defaultPhotos, (photos) => photos.map((photo) => (photo.id === id ? { ...photo, caption } : photo)));
}

export function movePhoto(id: string, direction: "first" | "up" | "down") {
  return updateJson(FILE, defaultPhotos, (photos) => {
    const from = photos.findIndex((photo) => photo.id === id);
    if (from < 0) return photos;
    const to = direction === "first" ? 0 : direction === "up" ? from - 1 : from + 1;
    if (to < 0 || to >= photos.length) return photos;
    const next = [...photos];
    next.splice(to, 0, ...next.splice(from, 1));
    return next;
  });
}

export async function deletePhoto(id: string) {
  let removed: GalleryPhoto | undefined;
  await updateJson(FILE, defaultPhotos, (photos) => {
    removed = photos.find((photo) => photo.id === id);
    return photos.filter((photo) => photo.id !== id);
  });
  if (removed) await removeUpload(removed.src);
}
