"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ScrollLight from "../engineer/ScrollLight";
import { eyebrow, mono, serif, warmGradient } from "./styles";

const SETLIST = [
  { name: "WARSITE", role: "Bass · Current", href: "https://www.facebook.com/warsitebd", current: true },
  { name: "Strive Bangladesh", role: "Bass · Current", href: "https://www.facebook.com/profile.php?id=61556223094139", current: true },
  { name: "Plasmic Knock", role: "Previously", href: "https://www.facebook.com/PlasmicKnock", current: false },
  { name: "Nikhonj", role: "Previously", href: "https://www.facebook.com/weare6ds", current: false },
  { name: "Sindhur Pathyatri", role: "Founding member", href: "https://www.facebook.com/profile.php?id=100076567860427", current: false },
];

export default function Story() {
  return (
    <section id="artist-story" data-cursor="lens" className="relative w-full px-6 py-32 @3xl:px-14">
      <div className="mx-auto grid max-w-6xl gap-16 @4xl:grid-cols-[0.9fr_1.1fr]">
        <div className="@4xl:sticky @4xl:top-28 @4xl:self-start">
          <p className={eyebrow}>Biography</p>
          <ScrollLight direction="right" dim={0.12}>
            <h2 className={`${serif} mt-6 text-[clamp(2.6rem,6cqw,4.5rem)] italic leading-[1] text-stone-100`}>
              A Tapestry
              <br />
              of <span className={warmGradient}>Sound.</span>
            </h2>
          </ScrollLight>
          <blockquote className="relative mt-10 border-l border-amber-400/40 pl-6">
            <span aria-hidden="true" className={`${serif} absolute -left-2 -top-8 text-7xl text-amber-400/20`}>
              &ldquo;
            </span>
            <p className={`${serif} text-2xl italic leading-snug text-amber-50/90`}>Bass is the critical bridge between rhythm and melody.</p>
          </blockquote>
        </div>

        <div>
          <div className="space-y-7 text-lg font-light leading-loose text-stone-300">
            <ScrollLight>
              <p>
                My musical journey is woven through the vibrant underground scenes of Bangladesh. Currently grounding the profound low end for{" "}
                <strong className="font-normal text-amber-50">WARSITE</strong> and <strong className="font-normal text-amber-50">Strive Bangladesh</strong>
                , I firmly believe bass is the critical bridge between rhythm and melody.
              </p>
            </ScrollLight>
            <ScrollLight>
              <p>
                I have previously lent my sonic signature to acts like <em className="text-stone-100">Plasmic Knock</em> and{" "}
                <em className="text-stone-100">Nikhonj</em>, and stood as a founding member of <em className="text-stone-100">Sindhur Pathyatri</em>.
              </p>
            </ScrollLight>
            <ScrollLight>
              <p>
                Beyond live performance, I cultivate the next generation of sound as a Guitar Instructor at{" "}
                <span className="border-b border-amber-400/40 pb-0.5 text-stone-100">Focus Rising Stars</span>.
              </p>
            </ScrollLight>
          </div>

          <div className="mt-16">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <p className={eyebrow}>Setlist</p>
              <p className={`${mono} text-[10px] uppercase tracking-[0.3em] text-stone-600`}>{SETLIST.length} acts</p>
            </div>
            <ol>
              {SETLIST.map((band, i) => (
                <motion.li
                  key={band.name}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={band.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center gap-5 overflow-hidden border-b border-stone-800/80 py-5"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-amber-500/10 via-red-500/5 to-transparent transition-transform duration-700 group-hover:translate-x-0" />
                    <span className={`${mono} relative w-8 text-xs text-stone-600 transition-colors group-hover:text-amber-300`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`${serif} relative flex-1 text-2xl italic text-stone-200 transition-all duration-500 group-hover:translate-x-2 group-hover:text-white @3xl:text-3xl`}
                    >
                      {band.name}
                    </span>
                    <span
                      className={`${mono} relative hidden text-[10px] uppercase tracking-[0.25em] @xl:inline ${band.current ? "text-amber-300" : "text-stone-500"}`}
                    >
                      {band.current && <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 align-middle" />}
                      {band.role}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="relative text-stone-600 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber-200"
                    />
                  </a>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
