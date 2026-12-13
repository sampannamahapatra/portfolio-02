"use client";

import Image from "next/image";
import { useContext, useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ScrollContainerContext } from "../engineer/ScrollLight";
import { eyebrow, mono, serif } from "./styles";

const FRAMES = [
  { src: "/images/gallery/live-01.jpg", title: "Under the Floodlights", alt: "Sampanna playing bass on an open-air stage at night, black and white", pos: "50% 30%" },
  { src: "/images/gallery/live-02.jpg", title: "Red Room", alt: "Sampanna and the band performing under deep red stage light", pos: "50% 45%" },
  { src: "/images/gallery/live-03.jpg", title: "Blue Hour", alt: "The band playing to a crowd under blue stage lights", pos: "50% 50%" },
  { src: "/images/gallery/live-04.jpg", title: "Lean Into It", alt: "Close-up of Sampanna playing a five-string bass, black and white", pos: "50% 40%" },
  { src: "/images/gallery/live-05.jpg", title: "The Pit", alt: "Crowd and band on a red-lit stage mid-song", pos: "50% 50%" },
  { src: "/images/gallery/live-06.jpg", title: "In WARSITE Colours", alt: "Sampanna in a WARSITE shirt playing bass on stage", pos: "50% 35%" },
  { src: "/images/gallery/live-07.jpg", title: "Ember", alt: "Sampanna playing bass in red light with the band behind", pos: "50% 45%" },
  { src: "/images/gallery/live-08.jpg", title: "Green Room Glow", alt: "The band performing under green stage lights", pos: "50% 50%" },
  { src: "/images/gallery/live-09.jpg", title: "Static", alt: "Sampanna leaning into a bass line on stage, black and white", pos: "50% 40%" },
  { src: "/images/gallery/live-10.jpg", title: "Crimson Stage", alt: "Sampanna playing bass on a red-lit stage", pos: "50% 55%" },
  { src: "/images/gallery/live-11.jpg", title: "Full Band, Full Volume", alt: "The full band performing on stage, black and white", pos: "50% 50%" },
  { src: "/images/gallery/live-12.jpg", title: "Spotlight", alt: "Band members moving across a red-lit stage", pos: "50% 55%" },
];

const SPROCKETS = "bg-[length:28px_100%] bg-[repeating-linear-gradient(90deg,transparent_0_8px,rgba(250,250,249,0.14)_8px_20px,transparent_20px_28px)]";

function Frame({ f, i }: { f: (typeof FRAMES)[number]; i: number }) {
  return (
    <figure className="group relative w-[78vw] max-w-[520px] shrink-0 snap-center @3xl:w-[min(40cqw,480px)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-900">
        <Image
          src={f.src}
          alt={f.alt}
          style={{ objectPosition: f.pos }}
          fill
          sizes="(min-width: 1024px) 40vw, 80vw"
          className="object-cover brightness-[0.8] contrast-[1.1] saturate-[0.85] transition-all duration-[1.6s] ease-out group-hover:scale-[1.06] group-hover:brightness-100 group-hover:saturate-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/20" />
        <div className="bg-noise absolute inset-0 opacity-20 mix-blend-overlay" />
        <span className={`${mono} absolute left-4 top-3 text-[10px] tracking-[0.3em] text-amber-200/80`}>{String(i + 1).padStart(2, "0")}A</span>
        <figcaption className="absolute bottom-5 left-5 right-5 translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
          <p className={`${mono} text-[10px] uppercase tracking-[0.35em] text-stone-400`}>{String(i + 1).padStart(2, "0")} · Live</p>
          <p className={`${serif} mt-1 text-2xl italic text-stone-50`}>{f.title}</p>
        </figcaption>
      </div>
    </figure>
  );
}

export default function FilmStrip() {
  const container = useContext(ScrollContainerContext);
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const update = () => {
      const wide = section.clientWidth >= 900 && window.innerHeight >= 640;
      setPinned(wide);
      setDistance(Math.max(0, track.scrollWidth - section.clientWidth + 96));
    };
    const ro = new ResizeObserver(update);
    ro.observe(section);
    ro.observe(track);
    window.addEventListener("resize", update);
    update();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const { scrollYProgress } = useScroll({ container: container ?? undefined, target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const progressWidth = useTransform(smooth, (v) => `${v * 100}%`);

  return (
    <section
      id="artist-gallery"
      data-cursor="view"
      ref={sectionRef}
      className="relative w-full border-t border-stone-900"
      style={{ height: pinned ? `calc(100vh + ${distance}px)` : undefined }}
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-28"}>
        <div className="mx-auto mb-12 flex w-full max-w-6xl items-end justify-between gap-6 px-6 @3xl:px-14">
          <div>
            <p className={eyebrow}>Live · Contact sheet</p>
            <h2 className={`${serif} mt-5 text-[clamp(2.6rem,6cqw,4.5rem)] italic leading-none text-stone-100`}>Gallery.</h2>
          </div>
          <p className={`${mono} hidden text-[10px] uppercase tracking-[0.3em] text-stone-500 @xl:block`}>
            {pinned ? "Scroll to advance the reel" : "Swipe the reel"}
          </p>
        </div>

        <div className="relative">
          <div className={`h-5 w-full ${SPROCKETS} opacity-60`} />
          <motion.div
            ref={trackRef}
            style={pinned ? { x } : undefined}
            className={`flex gap-5 bg-[#070605] px-6 py-5 @3xl:px-14 ${
              pinned ? "w-max" : "snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
            }`}
          >
            {FRAMES.map((f, i) => (
              <Frame key={f.src} f={f} i={i} />
            ))}
          </motion.div>
          <div className={`h-5 w-full ${SPROCKETS} opacity-60`} />
        </div>

        {pinned && (
          <div className="mx-auto mt-10 h-px w-full max-w-6xl bg-stone-800 px-6 @3xl:px-14">
            <motion.div className="h-px bg-gradient-to-r from-amber-400 to-red-500" style={{ width: progressWidth }} />
          </div>
        )}
      </div>
    </section>
  );
}
