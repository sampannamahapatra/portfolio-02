"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from "lucide-react";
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

const INTERVAL = 4500;
const pad = (n: number) => String(n).padStart(2, "0");

function useSwipe(onSwipe: (dir: 1 | -1) => void) {
  const x = useRef<number | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      x.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (x.current === null) return;
      const dx = e.changedTouches[0].clientX - x.current;
      x.current = null;
      if (Math.abs(dx) > 50) onSwipe(dx < 0 ? 1 : -1);
    },
  };
}

export default function StageWall() {
  const total = PHOTOS.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);
  const step = useCallback((d: number) => setIndex((i) => (i + d + total) % total), [total]);
  const userStep = useCallback((d: number) => { setPlaying(false); step(d); }, [step]);
  const stageSwipe = useSwipe(userStep);
  const boxSwipe = useSwipe(step);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && visible && !hovered && !open && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => step(1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, index, step]);

  useEffect(() => {
    const rail = railRef.current;
    const thumb = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !thumb) return;
    rail.scrollTo({ left: thumb.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = PHOTOS[index];

  return (
    <section ref={sectionRef} id="artist-stage-wall" className="relative w-full border-t border-stone-900 py-20 @3xl:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 @3xl:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={eyebrow}>On stage · Every frame</p>
            <h2 className={`${serif} mt-5 text-[clamp(2.2rem,5cqw,3.75rem)] italic leading-none text-stone-100`}>The full reel.</h2>
          </div>
          <p className={`${mono} text-[10px] uppercase tracking-[0.3em] text-stone-500`}>
            {total} photos · swipe or tap a frame
          </p>
        </div>

        <div
          className="relative mt-8 overflow-hidden rounded-md bg-black ring-1 ring-white/10 outline-none focus-visible:ring-amber-300"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Stage photos"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") userStep(1);
            if (e.key === "ArrowLeft") userStep(-1);
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          {...stageSwipe}
        >
          <div className="relative aspect-[4/5] w-full @xl:aspect-[4/3] @3xl:aspect-[16/9] @3xl:max-h-[68vh]">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={current.src}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image src={current.src} alt="" aria-hidden fill sizes="10vw" className="scale-110 object-cover opacity-50 blur-2xl" />
                <button type="button" onClick={() => setOpen(true)} aria-label={`Open photo ${index + 1} full screen`} className="absolute inset-0 cursor-zoom-in">
                  <Image src={current.src} alt={current.alt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-contain" priority={index === 0} />
                </button>
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 to-transparent" />
            <div className="bg-noise pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay" />

            <button type="button" onClick={() => userStep(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-stone-100 backdrop-blur-md transition hover:bg-amber-400 hover:text-stone-950 @3xl:left-4">
              <ChevronLeft size={22} />
            </button>
            <button type="button" onClick={() => userStep(1)} aria-label="Next photo" className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-stone-100 backdrop-blur-md transition hover:bg-amber-400 hover:text-stone-950 @3xl:right-4">
              <ChevronRight size={22} />
            </button>

            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 @3xl:inset-x-5 @3xl:bottom-5">
              <p className={`${mono} text-[11px] tracking-[0.3em] text-stone-200`} aria-live="polite">
                <span className="text-amber-300">{pad(index + 1)}</span> / {pad(total)}
              </p>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-stone-100 backdrop-blur-md transition hover:bg-amber-400 hover:text-stone-950">
                  {playing ? <Pause size={16} /> : <Play size={16} className="translate-x-px" />}
                </button>
                <button type="button" onClick={() => setOpen(true)} aria-label="Full screen" className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-stone-100 backdrop-blur-md transition hover:bg-amber-400 hover:text-stone-950">
                  <Expand size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="h-[3px] w-full bg-white/10">
            <div
              key={`${index}-${running}`}
              className="h-full bg-gradient-to-r from-amber-400 to-red-500"
              style={running ? { animation: `reel-progress ${INTERVAL}ms linear forwards` } : { width: playing ? "0%" : "100%", opacity: playing ? 1 : 0.35 }}
            />
          </div>
        </div>

        <div ref={railRef} className="mt-3 flex snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {PHOTOS.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => { setPlaying(false); go(i); }}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={`relative h-16 w-16 shrink-0 snap-center overflow-hidden rounded-sm transition-all duration-300 @3xl:h-20 @3xl:w-28 ${
                i === index ? "opacity-100 ring-2 ring-amber-300" : "opacity-45 hover:opacity-90"
              }`}
            >
              <Image src={p.src} alt="" fill sizes="112px" className="object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {open && createPortal(
        <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[100] flex items-center justify-center bg-black" onClick={() => setOpen(false)}>
          <div className="relative h-[85dvh] w-[94vw] touch-pan-y" onClick={(e) => e.stopPropagation()} {...boxSwipe}>
            <Image src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" priority />
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-stone-900/80 p-3 text-stone-100">
            <X size={20} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-stone-900/80 p-3 text-stone-100">
            <ChevronLeft size={22} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-stone-900/80 p-3 text-stone-100">
            <ChevronRight size={22} />
          </button>
          <p className={`${mono} absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-stone-400`}>
            {index + 1} / {total}
          </p>
        </div>,
        document.body,
      )}
    </section>
  );
}
