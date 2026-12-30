"use client";

import Image from "next/image";
import { useRef, useState, useTransition } from "react";
import { deletePhotoAction, movePhotoAction, saveCaptionAction, uploadPhotoAction, type ActionResult } from "@/app/admin/actions";
import { toJpeg } from "@/components/admin/to-jpeg";
import type { GalleryPhoto } from "@/lib/types";

const small = "rounded-full border border-ink/20 px-3 py-2 text-xs transition hover:bg-cream disabled:cursor-not-allowed disabled:opacity-35";

export function GalleryManager({ photos, homeCount }: { photos: GalleryPhoto[]; homeCount: number }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  function run(action: () => Promise<ActionResult>, success: string) {
    setErrors([]);
    setMessage("");
    startTransition(async () => {
      try {
        const { error } = await action();
        if (error) setErrors([error]);
        else setMessage(success);
      } catch {
        setErrors(["Sunucuya ulaşılamadı. Tekrar deneyin."]);
      }
    });
  }

  function upload(files: File[]) {
    if (files.length === 0) return;
    setErrors([]);
    startTransition(async () => {
      const failed: string[] = [];
      for (const [index, file] of files.entries()) {
        setMessage(`Yükleniyor: ${index + 1} / ${files.length}`);
        let photo: Blob;
        try {
          photo = await toJpeg(file);
        } catch {
          failed.push(`${file.name}: Bu dosya açılamadı. JPG veya PNG olarak deneyin.`);
          continue;
        }
        try {
          const formData = new FormData();
          formData.set("photo", photo, "foto.jpg");
          const { error } = await uploadPhotoAction(formData);
          if (error) failed.push(`${file.name}: ${error}`);
        } catch {
          failed.push(`${file.name}: Yüklenemedi. Tekrar deneyin.`);
        }
      }
      const uploaded = files.length - failed.length;
      setErrors(failed);
      setMessage(uploaded > 0 ? `${uploaded} fotoğraf eklendi.` : "");
      if (fileInput.current) fileInput.current.value = "";
    });
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="font-serif text-4xl">Galeri</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-ink/65">
            {photos.length} fotoğraf. İlk {homeCount} fotoğraf anasayfada görünür, birincisi büyük gösterilir.
          </p>
        </div>
        <label className={`cursor-pointer rounded-full bg-clay px-6 py-3 text-sm font-medium text-white transition focus-within:ring-2 focus-within:ring-ink hover:bg-ink ${pending ? "pointer-events-none opacity-60" : ""}`}>
          + Fotoğraf ekle
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            multiple
            disabled={pending}
            onChange={(event) => upload(Array.from(event.target.files ?? []))}
            className="sr-only"
          />
        </label>
      </div>

      <p role="status" className="min-h-6 text-sm font-medium text-olive">{message}</p>
      {errors.length > 0 && (
        <ul role="alert" className="mb-2 space-y-1 text-sm font-medium text-[#9c3f22]">
          {errors.map((error) => <li key={error}>{error}</li>)}
        </ul>
      )}

      {photos.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-ink/65">Galeri boş. İlk fotoğrafı ekleyin.</p>}

      <ul className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <li key={photo.id} className="overflow-hidden rounded-2xl bg-white shadow-soft">
            <div className="relative aspect-[4/3] bg-[#e8e4d8]">
              <Image src={photo.src} alt={photo.caption || "Galeri fotoğrafı"} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              {index < homeCount && <span className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1 text-xs font-medium">Anasayfada</span>}
            </div>
            <div className="p-4">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  const caption = String(new FormData(event.currentTarget).get("caption") ?? "");
                  run(() => saveCaptionAction(photo.id, caption), "Açıklama kaydedildi.");
                }}
                className="flex gap-2"
              >
                <input name="caption" defaultValue={photo.caption} maxLength={120} placeholder="Açıklama yazın" aria-label={`${index + 1}. fotoğrafın açıklaması`} className="min-w-0 flex-1 rounded-lg border border-ink/20 px-3 py-2 text-sm outline-none focus:border-olive" />
                <button disabled={pending} className={small}>Kaydet</button>
              </form>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" disabled={pending || index === 0} onClick={() => run(() => movePhotoAction(photo.id, "first"), "Sıra güncellendi.")} className={small}>Başa al</button>
                <button type="button" aria-label="Öne taşı" disabled={pending || index === 0} onClick={() => run(() => movePhotoAction(photo.id, "up"), "Sıra güncellendi.")} className={small}>←</button>
                <button type="button" aria-label="Arkaya taşı" disabled={pending || index === photos.length - 1} onClick={() => run(() => movePhotoAction(photo.id, "down"), "Sıra güncellendi.")} className={small}>→</button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => {
                    if (window.confirm("Bu fotoğraf galeriden silinsin mi? Geri alınamaz.")) run(() => deletePhotoAction(photo.id), "Fotoğraf silindi.");
                  }}
                  className={`${small} ml-auto text-[#9c3f22]`}
                >
                  Sil
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
