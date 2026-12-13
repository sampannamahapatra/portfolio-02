"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, TouchEvent as ReactTouchEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Grid3x3, Pause, Play, X } from "lucide-react";
import { eyebrow, mono, serif } from "./styles";

// Width and height of each /images/gallery/all/stage-NN.jpg, in order.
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

const INTERVAL = 4200;
const WINDOW = 4;
const pad = (n: number) => String(n).padStart(2, "0");

type View = "reel" | "sheet";

function offsetOf(i: number, index: number, total: number) {
  let d = i - index;
  if (d > total / 2) d -= total;
  if (d < -total / 2) d += total;
  return d;
}

function useSwipe(onSwipe: (dir: 1 | -1) => void) {
  const x = useRef<number | null>(null);
  return {
    onTouchStart: (e: ReactTouchEvent) => {
      x.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: ReactTouchEvent) => {
      if (x.current === null) return;
      const dx = e.changedTouches[0].clientX - x.current;
      x.current = null;
      if (Math.abs(dx) > 50) onSwipe(dx < 0 ? 1 : -1);
    },
  };
}

function Scrubber({ index, total, onScrub }: { index: number; total: number; onScrub: (i: number) => void }) {
  const barRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  const at = (clientX: number) => {
    const bar = barRef.current;
    if (!bar) return 0;
    const r = bar.getBoundingClientRect();
    return Math.min(total - 1, Math.max(0, Math.floor(((clientX - r.left) / r.width) * total)));
  };
  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    onScrub(at(e.clientX));
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const i = at(e.clientX);
    setHover(i);
    if (dragging) onScrub(i);
  };
  const up = () => setDragging(false);
  const peek = hover ?? (dragging ? index : null);

  return (
    <div className="relative mt-6 select-none">
      <AnimatePresence>
        {peek !== null && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute bottom-full z-10 mb-3 -translate-x-1/2"
            style={{ left: `${((peek + 0.5) / total) * 100}%` }}
          >
            <div className="relative h-16 w-24 overflow-hidden rounded-sm ring-1 ring-amber-300/60 shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
              <Image src={PHOTOS[peek].src} alt="" fill sizes="96px" className="object-cover" />
            </div>
            <p className={`${mono} mt-1 text-center text-[10px] tracking-[0.25em] text-amber-200`}>{pad(peek + 1)}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <div
        ref={barRef}
        role="slider"
        tabIndex={0}
        aria-label="Scrub through photos"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={index + 1}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={() => setHover(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") onScrub(Math.min(total - 1, index + 1));
          if (e.key === "ArrowLeft") onScrub(Math.max(0, index - 1));
        }}
        className="flex h-10 cursor-ew-resize touch-none items-end gap-[2px] outline-none focus-visible:ring-1 focus-visible:ring-amber-300"
      >
        {PHOTOS.map((p, i) => {
          const dist = Math.abs(i - index);
          return (
            <span key={p.src} className="flex h-full flex-1 items-end justify-center">
            <span
              className={`w-[2px] rounded-full transition-all duration-300 @3xl:w-[3px] ${i === index ? "bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]" : i % 10 === 0 ? "bg-stone-400/70" : "bg-stone-600/60"}`}
              style={{ height: i === index ? "100%" : dist < 4 ? `${70 - dist * 12}%` : i % 10 === 0 ? "45%" : "25%" }}
            />
            </span>
          );
        })}
      </div>
      <div className={`${mono} mt-2 flex justify-between text-[10px] tracking-[0.3em] text-stone-600`}>
        <span>01</span>
        <span>{pad(Math.ceil(total / 2))}</span>
        <span>{pad(total)}</span>
      </div>
    </div>
  );
}

export default function StageWall() {
  const total = PHOTOS.length;
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<View>("reel");
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const [deckW, setDeckW] = useState(1000);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; t: number; moved: boolean } | null>(null);
  const wheelLock = useRef(0);
  const suppressClick = useRef(false);

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);
  const step = useCallback((d: number) => setIndex((i) => (((i + d) % total) + total) % total), [total]);
  const userGo = useCallback((i: number) => { setPlaying(false); go(i); }, [go]);
  const userStep = useCallback((d: number) => { setPlaying(false); step(d); }, [step]);
  const boxSwipe = useSwipe(step);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = deckRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setDeckW(el.clientWidth));
    ro.observe(el);
    setDeckW(el.clientWidth);
    return () => ro.disconnect();
  }, [view]);

  const running = view === "reel" && playing && visible && !hovered && !open && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => step(1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, index, step]);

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

  const mobile = deckW < 640;
  const cardW = mobile ? deckW * 0.72 : Math.min(deckW * 0.42, 520);
  const spacing = cardW * (mobile ? 0.62 : 0.58);
  const maxH = mobile ? cardW * 1.25 : 520;
  const current = PHOTOS[index];

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, t: performance.now(), moved: false };
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > spacing * 0.5) {
      d.moved = true;
      userStep(dx < 0 ? 1 : -1);
      d.x = e.clientX;
      d.t = performance.now();
    }
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    suppressClick.current = d.moved || Math.abs(dx) > 10;
    const v = dx / Math.max(1, performance.now() - d.t);
    if (Math.abs(v) > 0.6) userStep(-Math.sign(v) * Math.min(4, Math.round(Math.abs(v) * 2)));
    else if (Math.abs(dx) > 30) userStep(dx < 0 ? 1 : -1);
  };

  return (
    <section ref={sectionRef} id="artist-stage-wall" data-cursor="view" className="relative w-full overflow-clip border-t border-stone-900 py-20 @3xl:py-24">
      <AnimatePresence initial={false}>
        <motion.div
          key={current.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 1.2 }}
          className="pointer-events-none absolute inset-0"
          aria-hidden
        >
          <Image src={current.src} alt="" fill sizes="20vw" className="scale-125 object-cover opacity-40 blur-3xl saturate-150" />
        </motion.div>
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0c0a09_75%)]" />
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay" />

      <div className="relative mx-auto w-full max-w-6xl px-4 @3xl:px-14">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className={eyebrow}>On stage · Every frame</p>
            <h2 className={`${serif} mt-5 text-[clamp(2.2rem,5cqw,3.75rem)] italic leading-none text-stone-100`}>The full reel.</h2>
          </div>
          <div role="tablist" aria-label="Gallery view" className={`${mono} flex rounded-full border border-white/10 bg-black/40 p-1 text-[10px] uppercase tracking-[0.25em] backdrop-blur-md`}>
            {(["reel", "sheet"] as const).map((v) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={view === v}
                onClick={() => setView(v)}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors ${view === v ? "text-stone-950" : "text-stone-400 hover:text-stone-100"}`}
              >
                {view === v && <motion.span layoutId="reel-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-300 to-orange-400" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative flex items-center gap-2">
                  {v === "reel" ? <Play size={12} /> : <Grid3x3 size={12} />}
                  {v === "reel" ? "Reel" : "Contact sheet"}
                </span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {view === "reel" ? (
            <motion.div key="reel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
              <div
                ref={deckRef}
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label="Stage photos"
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") userStep(1);
                  if (e.key === "ArrowLeft") userStep(-1);
                  if (e.key === "Enter") setOpen(true);
                }}
                onWheel={(e) => {
                  if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 20) return;
                  const now = performance.now();
                  if (now - wheelLock.current < 350) return;
                  wheelLock.current = now;
                  userStep(e.deltaX > 0 ? 1 : -1);
                }}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={() => { drag.current = null; }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => { setHovered(false); drag.current = null; }}
                style={mobile ? { height: Math.round(maxH + 24) } : undefined}
                className="relative mt-8 h-[min(118vw,520px)] touch-pan-y select-none outline-none [perspective:1600px] focus-visible:ring-1 focus-visible:ring-amber-300 @3xl:mt-12 @3xl:h-[min(62vh,560px)]"
              >
                <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-12%] h-[70%] w-[46%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(253,230,138,0.22),transparent_70%)] blur-xl" />
                {PHOTOS.map((p, i) => {
                  const d = offsetOf(i, index, total);
                  if (Math.abs(d) > WINDOW) return null;
                  const a = Math.abs(d);
                  const ratio = p.w / p.h;
                  const h = Math.min(cardW / Math.max(ratio, 0.72), maxH);
                  return (
                    <motion.button
                      key={p.src}
                      type="button"
                      aria-label={d === 0 ? `Open photo ${i + 1} full screen` : `Show photo ${i + 1}`}
                      onClick={() => {
                        if (suppressClick.current) { suppressClick.current = false; return; }
                        if (d === 0) setOpen(true);
                        else userGo(i);
                      }}
                      initial={false}
                      animate={{
                        x: d * spacing - cardW / 2,
                        y: -h / 2,
                        rotateY: d === 0 ? 0 : -Math.sign(d) * Math.min(55, 32 + a * 6),
                        z: -a * (mobile ? 110 : 170),
                        scale: d === 0 ? 1 : 0.92,
                        opacity: a === WINDOW ? 0 : 1 - a * 0.18,
                        filter: d === 0 ? "brightness(1) grayscale(0)" : `brightness(${0.62 - a * 0.08}) grayscale(0.35)`,
                      }}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 26, mass: 0.9 }}
                      className={`absolute left-1/2 top-1/2 overflow-hidden rounded-md bg-stone-950 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] ${d === 0 ? "cursor-zoom-in ring-1 ring-amber-200/40" : "cursor-pointer ring-1 ring-white/10"}`}
                      style={{ width: cardW, height: h, zIndex: 50 - a, transformStyle: "preserve-3d" }}
                    >
                      <Image src={p.src} alt={d === 0 ? p.alt : ""} fill draggable={false} sizes={mobile ? "75vw" : "(min-width: 1280px) 520px, 42vw"} className="pointer-events-none object-cover" priority={a <= 1} />
                      {d === 0 && <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.07] to-transparent" />}
                    </motion.button>
                  );
                })}
                <div aria-hidden className="pointer-events-none absolute inset-x-[15%] bottom-0 h-10 rounded-[50%] bg-black/60 blur-2xl" />
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <p className={`${serif} italic leading-none text-stone-100`} aria-live="polite">
                  <span className="text-[clamp(2rem,6cqw,3rem)] text-amber-200">{pad(index + 1)}</span>
                  <span className={`${mono} ml-2 text-[11px] not-italic tracking-[0.3em] text-stone-500`}>/ {pad(total)}</span>
                </p>
                <div className="flex items-center gap-2">
                  {[
                    { label: "Previous photo", icon: <ChevronLeft size={20} />, on: () => userStep(-1) },
                    { label: playing ? "Pause slideshow" : "Play slideshow", icon: playing ? <Pause size={16} /> : <Play size={16} className="translate-x-px" />, on: () => setPlaying((v) => !v) },
                    { label: "Next photo", icon: <ChevronRight size={20} />, on: () => userStep(1) },
                    { label: "Full screen", icon: <Expand size={16} />, on: () => setOpen(true) },
                  ].map((b) => (
                    <button key={b.label} type="button" onClick={b.on} aria-label={b.label} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/40 text-stone-100 backdrop-blur-md transition hover:border-amber-300 hover:bg-amber-300 hover:text-stone-950">
                      {b.icon}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 h-px w-full bg-white/10">
                <div key={`${index}-${running}`} className="h-px bg-gradient-to-r from-amber-300 to-red-500" style={running ? { animation: `reel-progress ${INTERVAL}ms linear forwards` } : { width: 0 }} />
              </div>

              <Scrubber index={index} total={total} onScrub={userGo} />
            </motion.div>
          ) : (
            <motion.div key="sheet" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="mt-10">
              <div className="max-h-[min(70vh,620px)] overflow-y-auto overscroll-contain rounded-md border border-white/10 bg-black/40 p-2 backdrop-blur-md [scrollbar-width:thin] @3xl:p-3">
                <div className="grid grid-cols-4 gap-1.5 @xl:grid-cols-6 @3xl:grid-cols-8 @5xl:grid-cols-10">
                  {PHOTOS.map((p, i) => (
                    <motion.button
                      key={p.src}
                      type="button"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: reduce ? 0 : Math.min(i * 0.012, 0.6), duration: 0.35 }}
                      onClick={() => { userGo(i); setView("reel"); }}
                      aria-label={`Show photo ${i + 1} in the reel`}
                      className={`group relative aspect-square overflow-hidden rounded-sm ${i === index ? "ring-2 ring-amber-300" : ""}`}
                    >
                      <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 10vw, 25vw" className="object-cover brightness-75 transition duration-500 group-hover:scale-110 group-hover:brightness-110" loading="lazy" />
                      <span className={`${mono} absolute bottom-1 left-1.5 text-[10px] tracking-[0.2em] text-white/80 drop-shadow`}>{pad(i + 1)}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
              <p className={`${mono} mt-3 text-[10px] uppercase tracking-[0.3em] text-stone-500`}>Tap a frame to play it on the reel</p>
            </motion.div>
          )}
        </AnimatePresence>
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
