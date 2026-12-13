"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { eyebrow, mono, serif, warmGradient } from "./styles";

type Release = { title: string; artist: string; status: "Released" | "Upcoming"; link?: string; hue: string };

const RELEASES: Release[] = [
  { title: "Bikkhob", artist: "Strive", status: "Released", link: "https://youtu.be/p-0fFCdOKmw?si=7ZBHo1a0lYwgl6P7", hue: "from-red-700 via-red-900 to-stone-950" },
  { title: "Punorutthan", artist: "Warsite", status: "Released", link: "https://youtu.be/OuKtZl3GjaM", hue: "from-amber-600 via-orange-900 to-stone-950" },
  { title: "Amar Cokher Paane", artist: "Sindhur Pathyatri", status: "Released", link: "https://youtu.be/_x5HyPwO37M?si=2-p2UZdaRxjCOYFS", hue: "from-stone-500 via-stone-800 to-stone-950" },
  { title: "Bishorjon", artist: "Nikhonj", status: "Released", link: "https://youtu.be/gIAck51vVK0?si=EYw5MyB2Q30LTZQL", hue: "from-rose-800 via-stone-900 to-black" },
  { title: "Ashokiyota", artist: "Strive", status: "Released", link: "https://youtu.be/ktasvO0gGnE", hue: "from-amber-800 via-red-950 to-black" },
];

function thumbOf(link?: string) {
  const id = link?.match(/youtu\.be\/([\w-]{11})/)?.[1];
  return id ? `/images/records/${id}.jpg` : null;
}

function EqBars() {
  return (
    <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="h-1 w-[3px] rounded-full bg-amber-300 group-hover:animate-[eq_0.9s_ease-in-out_infinite]"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}

function Sleeve({ r, i }: { r: Release; i: number }) {
  const released = r.status === "Released";
  const thumb = thumbOf(r.link);
  const Tag = released && r.link ? "a" : "div";
  const linkProps = released && r.link ? { href: r.link, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-0 hover:z-30 focus-within:z-30"
    >
      <Tag {...linkProps} className="group block" aria-label={released ? `Watch ${r.title} on YouTube` : `${r.title}, coming soon`}>
        <div className="relative aspect-square">
          <div className="absolute inset-[6%] translate-x-0 rounded-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[34%]">
            <div className="h-full w-full animate-[spin_3s_linear_infinite] rounded-full bg-[#080706] shadow-[0_10px_40px_rgba(0,0,0,0.8)] ring-1 ring-white/10 [animation-play-state:paused] group-hover:[animation-play-state:running]">
              {[10, 18, 26, 34].map((m) => (
                <span key={m} className="absolute rounded-full border border-white/[0.05]" style={{ inset: `${m}%` }} />
              ))}
              <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.08)_40deg,transparent_90deg)]" />
              <span className={`absolute inset-[37%] rounded-full bg-gradient-to-br ${r.hue}`} />
              <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#080706]" />
            </div>
          </div>

          <div
            className={`relative z-10 flex h-full w-full flex-col justify-between overflow-hidden rounded-sm bg-gradient-to-br ${r.hue} p-4 shadow-[0_30px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/10 transition-transform duration-700 group-hover:-translate-x-[6%] group-hover:-rotate-2`}
          >
            {thumb && (
              <>
                <Image src={thumb} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${r.hue} opacity-55 mix-blend-multiply`} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />
              </>
            )}
            <div className="bg-noise pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full border border-white/10" />
            <span className={`${mono} relative text-[10px] uppercase tracking-[0.3em] text-white/60`}>{String(i + 1).padStart(2, "0")} · Side A</span>
            <div className="relative">
              <p className={`${serif} text-[clamp(1.15rem,3.6cqw,1.9rem)] italic leading-[1.05] text-white drop-shadow`}>{r.title}</p>
              {r.artist && <p className={`${mono} mt-2 text-[10px] uppercase tracking-[0.3em] text-white/70`}>{r.artist}</p>}
            </div>
            {released && (
              <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                <Play size={14} fill="currentColor" className="translate-x-px" />
              </span>
            )}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span
            className={`${mono} inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ${
              released ? "border-amber-400/40 text-amber-200" : "border-stone-700 text-stone-400"
            }`}
          >
            {released ? <EqBars /> : <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />}
            {released ? "Released" : "Coming soon"}
          </span>
          {released && (
            <span className={`${mono} hidden items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-stone-500 transition-colors group-hover:text-amber-200 @3xl:flex`}>
              YouTube <ArrowUpRight size={12} />
            </span>
          )}
        </div>
      </Tag>
    </motion.div>
  );
}

export default function RecordCrate() {
  return (
    <section id="artist-work" data-cursor="vinyl" className="relative w-full border-t border-stone-900 bg-[#0a0908] px-6 py-32 @3xl:px-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.12),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col gap-6 @3xl:flex-row @3xl:items-end @3xl:justify-between">
          <div>
            <p className={eyebrow}>The crate</p>
            <h2 className={`${serif} mt-5 text-[clamp(2.8rem,7cqw,5.5rem)] italic leading-none text-stone-100`}>
              Disco<span className={warmGradient}>graphy.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-stone-400 @3xl:text-right">
            Records I&apos;ve played on, from the underground up. Hover or tap a sleeve to pull the vinyl out.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-14 @3xl:grid-cols-3 @5xl:grid-cols-5">
          {RELEASES.map((r, i) => (
            <Sleeve key={r.title} r={r} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
