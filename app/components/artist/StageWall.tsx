"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { eyebrow, mono, serif } from "./styles";

// Width and height of each /images/gallery/all/stage-NN.jpg, in order, so the masonry reserves space before load.
const SIZES: [number, number][] = [
  [1599, 1600], [995, 1600], [900, 1600], [1080, 608], [1080, 608], [1080, 608], [1080, 608], [1080, 608], [1080, 608], [1599, 1600],
  [1080, 1080], [1080, 1080], [1080, 1080], [1080, 1080], [1080, 1080], [1080, 1080], [1080, 1080], [1080, 1080], [718, 1600], [1200, 1600],
  [1200, 1600], [1600, 1200], [1200, 1600], [1200, 1600], [1200, 1600], [1200, 1600], [1600, 1067], [1600, 1066], [1600, 1066], [1600, 1066],
  [1600, 1066], [1600, 1066], [1600, 1066], [1600, 1066], [1600, 1066], [1600, 1066], [1600, 1066], [1600, 1066], [1600, 1066], [1600, 1066],
  [1600, 1066], [1600, 1066], [1584, 1600], [1080, 1080], [1080, 1350], [1080, 1350], [1080, 1350], [1080, 1350], [1080, 1350], [1600, 1066],
  [1280, 853], [1280, 853], [1280, 853], [1600, 1200], [1200, 1600], [1600, 1200], [1600, 1200], [1080, 1350], [1080, 1350], [1080, 720],
  [1080, 720], [1080, 720], [1600, 1069], [1600, 1066], [1080, 608], [1080, 608], [1080, 608], [1560, 1040], [1560, 1040], [1368, 912],
];

const PHOTOS = SIZES.map(([w, h], i) => ({
  src: `/images/gallery/all/stage-${String(i + 1).padStart(2, "0")}.jpg`,
  w,
  h,
  alt: `Sampanna on stage with guitar and band, photo ${i + 1} of ${SIZES.length}`,
}));

export default function StageWall() {
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + PHOTOS.length) % PHOTOS.length)), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  const current = open === null ? null : PHOTOS[open];

  return (
    <section id="artist-stage-wall" className="relative w-full border-t border-stone-900 py-24">
      <div className="mx-auto w-full max-w-6xl px-4 @3xl:px-14">
        <p className={eyebrow}>On stage · Every frame</p>
        <h2 className={`${serif} mt-5 text-[clamp(2.2rem,5cqw,3.75rem)] italic leading-none text-stone-100`}>The full reel.</h2>
        <p className={`${mono} mt-4 text-[10px] uppercase tracking-[0.3em] text-stone-500`}>{PHOTOS.length} photos · tap to open</p>

        <div className="mt-10 columns-2 gap-2 @2xl:columns-3 @2xl:gap-3 @5xl:columns-4">
          {PHOTOS.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo ${i + 1}`}
              className="group mb-2 block w-full overflow-hidden rounded-sm bg-stone-900 @2xl:mb-3"
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                sizes="(min-width: 1024px) 25vw, (min-width: 672px) 33vw, 50vw"
                className="h-auto w-full brightness-[0.85] transition-all duration-700 group-hover:scale-[1.04] group-hover:brightness-100"
              />
            </button>
          ))}
        </div>
      </div>

      {current && open !== null && createPortal(
        <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[100] flex items-center justify-center bg-black" onClick={close}>
          <div className="relative h-[85dvh] w-[94vw] touch-pan-y" onClick={(e) => e.stopPropagation()} onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (touchX.current === null) return; const dx = e.changedTouches[0].clientX - touchX.current; touchX.current = null; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }}>
            <Image src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" priority />
          </div>
          <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-stone-900/80 p-3 text-stone-100">
            <X size={20} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-stone-900/80 p-3 text-stone-100">
            <ChevronLeft size={22} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-stone-900/80 p-3 text-stone-100">
            <ChevronRight size={22} />
          </button>
          <p className={`${mono} absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-stone-400`}>
            {open + 1} / {PHOTOS.length}
          </p>
        </div>,
        document.body,
      )}
    </section>
  );
}
