"use client";

import { useI18n } from "@/components/I18nProvider";
import { isFeaturedImage } from "@/lib/gallery-utils";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const PREVIEW_COUNT = 6;

function pickPreviewImages(images: string[], count = PREVIEW_COUNT): string[] {
  if (images.length <= count) {
    return images;
  }

  const featured = images.find(isFeaturedImage);
  const rest = featured ? images.filter((src) => src !== featured) : images;

  if (!featured) {
    const step = (images.length - 1) / (count - 1);
    return Array.from({ length: count }, (_, index) => images[Math.round(index * step)]);
  }

  const othersCount = count - 1;

  if (rest.length <= othersCount) {
    return [featured, ...rest];
  }

  const step = (rest.length - 1) / (othersCount - 1);
  const others = Array.from({ length: othersCount }, (_, index) => rest[Math.round(index * step)]);

  return [featured, ...others];
}

type GalleryProps = {
  images: string[];
  propertyName: string;
};

export function Gallery({ images, propertyName }: GalleryProps) {
  const { messages } = useI18n();
  const { ui } = messages;
  const [isOpen, setIsOpen] = useState(false);
  const previewImages = pickPreviewImages(images);
  const hiddenCount = Math.max(0, images.length - PREVIEW_COUNT);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  if (images.length === 0) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-500"
          >
            {ui.galleryEmpty} #{index + 1}
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group relative w-full cursor-pointer text-left"
        aria-label={`${ui.galleryOpen} – ${images.length} ${ui.galleryMorePhotos}`}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {previewImages.map((src, index) => (
            <div
              key={src}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-slate-200 transition group-hover:ring-slate-400"
            >
              <Image
                src={src}
                alt={`${propertyName} – ${ui.galleryPhotoAlt} ${index + 1}`}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-300 group-hover:scale-[1.02]"
              />
              {index === previewImages.length - 1 && hiddenCount > 0 ? (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/55">
                  <span className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-md">
                    +{hiddenCount} {ui.galleryMorePhotos}
                  </span>
                </div>
              ) : null}
            </div>
          ))}
        </div>
        {hiddenCount > 0 ? (
          <p className="mt-3 text-center text-sm text-slate-500 group-hover:text-slate-700">
            {ui.galleryClickAll} ({images.length})
          </p>
        ) : null}
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={ui.gallery}>
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/95"
            aria-label={ui.galleryClose}
            onClick={close}
          />
          <div className="relative z-10 flex h-full flex-col p-4 md:p-8">
            <div className="mx-auto mb-4 flex w-full max-w-6xl items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                {ui.galleryCount.replace("{count}", String(images.length))}
              </h3>
              <button
                type="button"
                onClick={close}
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                {ui.galleryClose}
              </button>
            </div>
            <div className="mx-auto w-full max-w-6xl flex-1 overflow-y-auto">
              <div className="grid gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((src, index) => (
                  <div
                    key={src}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-900 ring-1 ring-white/10"
                  >
                    <Image
                      src={src}
                      alt={`${propertyName} – ${ui.galleryPhotoAlt} ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
