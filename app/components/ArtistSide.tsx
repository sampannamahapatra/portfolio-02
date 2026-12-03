"use client";

import React, { useRef } from "react";
import { motion, Variants } from "framer-motion";
import { ArrowUp } from "lucide-react";
import SiteFooter from "./SiteFooter";
import SectionCursor from "./engineer/SectionCursor";
import { ScrollContainerContext } from "./engineer/ScrollLight";
import Hero from "./artist/Hero";
import Story from "./artist/Story";
import FilmStrip from "./artist/FilmStrip";
import RecordCrate from "./artist/RecordCrate";
import Contact from "./artist/Contact";
import Marquee from "./artist/Marquee";
import { mono, serif } from "./artist/styles";

const NAV = [
  { label: "Stage", id: "artist-hero" },
  { label: "Story", id: "artist-story" },
  { label: "Gallery", id: "artist-gallery" },
  { label: "Records", id: "artist-work" },
  { label: "Contact", id: "artist-contact" },
];

const contentVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(16px)", scale: 1.03 },
  visible: { opacity: 1, filter: "blur(0px)", scale: 1, transition: { duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] } },
  shrunk: { opacity: 0.15, filter: "blur(10px)", scale: 0.97, transition: { duration: 0.8, ease: "easeInOut" } },
};

export default function ArtistSide({ isActive, isShrunk }: { isActive: boolean; isShrunk?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={rootRef}
      className={`relative flex h-full w-full flex-col overflow-hidden bg-[#0c0a09] font-sans text-stone-100 ${isActive ? "" : "pointer-events-none"}`}
    >
      <SectionCursor scope={rootRef} enabled={isActive && !isShrunk} theme="artist" />
      <div className="bg-noise pointer-events-none absolute inset-0 z-[1] opacity-[0.14] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55))]" />

      {isActive && (
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          aria-label="Artist sections"
          className={`${mono} absolute left-1/2 top-5 z-[100] flex w-max max-w-[94%] -translate-x-1/2 items-center gap-3.5 overflow-x-auto rounded-full border border-stone-800/80 bg-[#0c0a09]/75 px-5 py-2 text-[10px] uppercase tracking-[0.18em] text-stone-400 backdrop-blur-md [scrollbar-width:none] sm:gap-5 sm:tracking-[0.25em]`}
        >
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="group relative shrink-0 py-1.5 transition-colors hover:text-amber-100">
              {n.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-amber-300 transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
          <button
            onClick={() => containerRef.current?.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="hidden shrink-0 rounded-full bg-gradient-to-br from-amber-400 to-red-500 p-1.5 text-stone-950 transition-transform hover:-translate-y-0.5 sm:block"
          >
            <ArrowUp size={13} />
          </button>
        </motion.nav>
      )}

      <ScrollContainerContext.Provider value={containerRef}>
        <div ref={containerRef} className="relative z-[2] h-full w-full overflow-y-auto overflow-x-hidden scroll-smooth">
          <motion.div className="@container relative w-full" variants={contentVariants} initial="hidden" animate={isActive ? "visible" : "shrunk"}>
            <Hero />

            <div className="border-y border-stone-900 bg-[#090807] py-6">
              <Marquee
                items={["WARSITE", "Strive Bangladesh", "Plasmic Knock", "Nikhonj", "Sindhur Pathyatri"]}
                duration={26}
                itemClassName={`${serif} text-[clamp(1.6rem,4.5cqw,3rem)] italic text-stone-300`}
              />
            </div>

            <Story />
            <FilmStrip />
            <RecordCrate />
            <Contact />

            <SiteFooter
              variant="artist"
              nav={NAV.map((n) => ({ label: n.label, href: `#${n.id}` }))}
            />
          </motion.div>
        </div>
      </ScrollContainerContext.Provider>
    </div>
  );
}
