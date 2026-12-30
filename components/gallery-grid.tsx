"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "@/lib/types";

const control = "flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl text-white transition hover:bg-white/30";

/** Fotoğraf ızgarası; tıklanan fotoğraf tam ekran açılır, ok tuşlarıyla gezilir. */
export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;
  const current = index === null ? undefined : photos[index];

  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const step = (amount: number) =>
    setIndex((value) => (value === null ? null : (value + amount + photos.length) % photos.length));

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {photos.map((photo, position) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => setIndex(position)}
              aria-label={`${photo.caption || "Galeri fotoğrafı"} – büyüt`}
              className="group block w-full text-left"
            >
              <span className="relative block aspect-square overflow-hidden rounded-2xl bg-[#e8e4d8]">
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  loading={position < 3 ? "eager" : "lazy"}
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              {photo.caption && <span className="mt-3 block text-sm text-ink/70">{photo.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Fotoğraf görüntüleyici"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
      >
        {current && (
          <div className="flex h-full flex-col p-4 md:p-6">
            <div className="flex justify-end">
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Kapat" className={control}>✕</button>
            </div>
            <div className="relative my-4 min-h-0 flex-1" onClick={() => dialog.current?.close()}>
              <Image key={current.id} src={current.src} alt={current.caption || "Galeri fotoğrafı"} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Önceki fotoğraf" className={control}>←</button>
              <p aria-live="polite" className="text-center text-sm">
                {current.caption}
                <span className="block text-xs text-white/60">{index! + 1} / {photos.length}</span>
              </p>
              <button type="button" onClick={() => step(1)} aria-label="Sonraki fotoğraf" className={control}>→</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
