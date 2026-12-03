"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Marquee from "./Marquee";
import StageLights from "./StageLights";
import { eyebrow, mono, serif } from "./styles";

const EMAIL = "sampannamahapatra6@gmail.com";
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;
const WHATSAPP = "https://wa.me/8801732288706";
const HEADLINE = "Let's Create.";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.prompt("Copy my email:", EMAIL);
    }
  };

  const ghost = `${mono} inline-flex items-center gap-2 rounded-full border border-stone-700 px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] text-stone-200 transition-colors hover:border-amber-300/70 hover:text-amber-100`;

  return (
    <section id="artist-contact" data-cursor="hello" className="relative w-full overflow-hidden border-t border-stone-900 py-32">
      <StageLights dust={false} />

      <Marquee
        items={["Low end", "Heavy emotion", "Live", "Studio", "Collaborations", "Sessions"]}
        duration={40}
        className="mb-20 opacity-40"
        itemClassName={`${serif} text-[clamp(1.5rem,4cqw,2.5rem)] italic text-stone-400`}
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <p className={eyebrow}>Encore</p>
        <h2 className={`${serif} mt-6 text-[clamp(3.4rem,13cqw,9rem)] italic leading-[0.95] text-stone-100`} aria-label={HEADLINE}>
          {HEADLINE.split("").map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block cursor-default"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: i * 0.04, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -14, color: "#fcd34d", transition: { type: "spring", stiffness: 400, damping: 12 } }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
        </h2>
        <p className="mt-8 max-w-md text-stone-400">Bands, sessions, collaborations or a simple hello. The low end is always listening.</p>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a
            href={GMAIL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${mono} inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-red-500 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-950 shadow-[0_10px_40px_rgba(239,68,68,0.35)] transition-transform hover:-translate-y-0.5`}
          >
            <Mail size={14} /> Send transmission
          </a>
          <button type="button" onClick={copy} aria-live="polite" className={ghost}>
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy email"}
          </button>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={ghost}>
            WhatsApp <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
