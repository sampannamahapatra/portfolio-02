"use client";

import { motion } from "framer-motion";
import { serif } from "./styles";

export default function LightLine({ text }: { text: string }) {
  return (
    <div className="relative overflow-hidden border-y border-stone-900 bg-[#090807] px-6 py-10 @3xl:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto flex max-w-5xl items-center justify-center gap-4 @3xl:gap-8"
      >
        <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-amber-400/40 @xl:block" />

        <span aria-hidden="true" className="relative flex h-3 w-3 shrink-0">
          <span className="absolute inset-0 animate-ping rounded-full bg-amber-300/60" />
          <span className="relative h-3 w-3 animate-[flicker_2.8s_ease-in-out_infinite] rounded-full bg-amber-300 shadow-[0_0_18px_6px_rgba(251,191,36,0.55)]" />
        </span>

        <p
          className={`${serif} light-sweep text-balance text-center text-[clamp(1.4rem,4.6cqw,3rem)] italic leading-tight text-transparent`}
        >
          {text}
        </p>

        <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-amber-400/40 @xl:block" />
      </motion.div>
    </div>
  );
}
