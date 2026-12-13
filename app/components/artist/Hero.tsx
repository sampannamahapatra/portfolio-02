"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, AudioLines } from "lucide-react";
import type { MouseEvent } from "react";
import BassWave from "./BassWave";
import StageLights from "./StageLights";
import { eyebrow, mono, serif } from "./styles";

const TITLE = "The Alchemist";

function Vinyl() {
  return (
    <motion.a
      href="#artist-contact"
      aria-label="Let's jam: go to the contact section"
      initial={{ opacity: 0, scale: 0.8, rotate: -40 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay: 1.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex aspect-square w-32 shrink-0 items-center justify-center @3xl:w-36"
    >
      <motion.div
        className="absolute inset-0 rounded-full bg-[#090807] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(255,255,255,0.05)] ring-1 ring-stone-800"
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        {[8, 14, 20, 26, 32].map((m) => (
          <span key={m} className="absolute rounded-full border border-white/[0.04]" style={{ inset: `${m}%` }} />
        ))}
        <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.09)_40deg,transparent_80deg,transparent_180deg,rgba(255,255,255,0.06)_220deg,transparent_260deg)]" />
        <span className="absolute inset-[34%] flex items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-800">
          <span className="h-2 w-2 rounded-full bg-[#090807]" />
        </span>
      </motion.div>
      <span className={`${mono} absolute -bottom-7 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] text-stone-500 transition-colors group-hover:text-amber-200`}>
        Let&apos;s jam
      </span>
    </motion.a>
  );
}

export default function Hero() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 120, damping: 18 });
  const shiftX = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 80, damping: 20 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <section
      id="artist-hero"
      data-cursor="spot"
      onMouseMove={onMove}
      className="relative flex min-h-screen w-full items-center overflow-hidden px-6 pb-24 pt-28 @3xl:px-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image src="/images/artist-hero-bg.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_35%] opacity-[0.22] grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a09]/70 via-[#0c0a09]/40 to-[#0c0a09]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a09]/80 via-transparent to-[#0c0a09]/60" />
      </div>
      <StageLights />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 @4xl:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 flex flex-col items-center text-center @4xl:order-1 @4xl:items-start @4xl:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={`${eyebrow} flex items-center gap-3`}
          >
            <AudioLines size={16} className="animate-pulse text-amber-300" />
            Bassist &amp; Musician
          </motion.p>

          <h1 className={`${serif} mt-6 whitespace-nowrap text-[clamp(2.6rem,8.4cqw,6.5rem)] italic leading-[0.95] text-stone-50`} aria-label={TITLE}>
            {TITLE.split("").map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="inline-block"
                initial={{ opacity: 0, y: "60%", rotate: 8, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: "0%", rotate: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.5 + i * 0.06, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9 }}
            className="mt-8 max-w-md text-base font-light leading-relaxed text-stone-300 @3xl:text-lg"
          >
            Sound builds <em className="text-amber-100">cathedrals out of nothing at all</em>, raising walls of vibration around whatever words failed
            to stay. A shifting house of half-remembered seasons and quiet mirrors where time loses its straight line.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.9 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 @4xl:justify-start"
          >
            <Vinyl />
            <div className="flex flex-col gap-3">
              <a
                href="#artist-work"
                className={`${mono} inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-red-500 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-950 shadow-[0_10px_40px_rgba(239,68,68,0.35)] transition-transform hover:-translate-y-0.5`}
              >
                Listen
              </a>
              <a
                href="#artist-story"
                className={`${mono} inline-flex items-center justify-center gap-2 rounded-full border border-stone-700 px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-stone-200 transition-colors hover:border-amber-300/70 hover:text-amber-100`}
              >
                My story
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="order-1 mx-auto w-full max-w-[280px] [perspective:1200px] @xl:max-w-[340px] @4xl:order-2 @4xl:max-w-[420px]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative aspect-[4/5] [transform-style:preserve-3d]">
            <div className="absolute -inset-6 rounded-t-[260px] rounded-b-[48px] bg-gradient-to-b from-red-600/30 via-amber-500/10 to-transparent blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-b-[40px] rounded-t-[220px] border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.8)]">
              <motion.div className="absolute -inset-6" style={{ x: shiftX }}>
                <Image
                  src="/images/artist-stage-bw.jpg"
                  alt="Sampanna Mahapatra playing a five-string bass on stage"
                  fill
                  priority
                  sizes="(min-width: 1024px) 30vw, 80vw"
                  className="animate-[kenburns_18s_ease-in-out_infinite_alternate] object-cover contrast-[1.15]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent to-red-900/10" />
              <div className="bg-noise absolute inset-0 opacity-25 mix-blend-overlay" />
              <div className={`${mono} absolute bottom-5 left-0 right-0 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.35em] text-amber-100/80`}>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
                Live · Low end
              </div>
            </div>
            <div className="absolute -right-3 -top-3 h-14 w-14 rounded-tr-[28px] border-r border-t border-amber-200/30" />
            <div className="absolute -bottom-3 -left-3 h-14 w-14 rounded-bl-[28px] border-b border-l border-amber-200/30" />
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-10 z-0 h-40 opacity-90">
        <BassWave className="h-full" />
      </div>

      <motion.a
        href="#artist-story"
        aria-label="Scroll to story"
        className={`${mono} absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-stone-500 hover:text-amber-200`}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        Side A
        <ArrowDown size={14} />
      </motion.a>
    </section>
  );
}
