"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Mail, MapPin, Users } from "lucide-react";

const EMAIL = "sampannamahapatra6@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;
const NAME = "Sampanna Mahapatra";

type Variant = "engineer" | "artist";
type NavLink = { label: string; href: string };

const THEME: Record<
  Variant,
  {
    root: string;
    rule: string;
    glow: string;
    display: string;
    label: string;
    heading: string;
    link: string;
    accent: string;
    dot: string;
    button: string;
    wordmark: string;
    signature: string;
    signatureSize: string;
    tagline: string;
    grain: boolean;
  }
> = {
  engineer: {
    root: "bg-[#0a0c13] text-slate-300 font-[family-name:var(--font-inter)]",
    rule: "bg-gradient-to-r from-transparent via-[#4A94BA]/60 to-transparent",
    glow: "bg-[#4A94BA]/10",
    display: "font-[family-name:var(--font-sora)] font-bold tracking-[-0.03em]",
    label: "font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.28em] text-slate-500",
    heading: "font-[family-name:var(--font-sora)] text-white",
    link: "text-slate-400 hover:text-white",
    accent: "text-[#7cc4e4]",
    dot: "bg-emerald-400",
    button: "border-white/10 text-slate-200 hover:border-[#4A94BA] hover:bg-[#4A94BA] hover:text-white",
    wordmark:
      "font-[family-name:var(--font-sora)] font-bold tracking-[-0.06em] text-transparent bg-clip-text bg-gradient-to-b from-white/[0.14] to-white/0",
    signature: "CALM SYSTEMS",
    signatureSize: "text-[clamp(2.25rem,9.5cqw,7.5rem)]",
    tagline: "Full-stack & machine learning engineer. Disciplined backends, applied AI, sharp interfaces.",
    grain: false,
  },
  artist: {
    root: "bg-[#0c0a09] text-stone-300 font-sans",
    rule: "bg-gradient-to-r from-transparent via-amber-500/50 to-transparent",
    glow: "bg-red-700/10",
    display: "font-[family-name:var(--font-playfair)] italic",
    label: "font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.32em] text-stone-500",
    heading: "font-[family-name:var(--font-playfair)] italic text-stone-100",
    link: "text-stone-400 hover:text-amber-100",
    accent: "text-amber-300",
    dot: "bg-amber-400",
    button: "border-stone-700 text-stone-200 hover:border-amber-400/70 hover:bg-amber-400/10 hover:text-amber-100",
    wordmark: "font-[family-name:var(--font-playfair)] italic text-transparent bg-clip-text bg-gradient-to-b from-stone-100/[0.14] to-stone-100/0",
    signature: "Let it resonate.",
    signatureSize: "text-[clamp(2.5rem,10.5cqw,8.5rem)]",
    tagline: "Bassist in the Bangladeshi underground. Low end, heavy emotion, stories told through sound.",
    grain: true,
  },
};

function DhakaClock({ className }: { className: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className={className}>{now ?? "--:--"} GMT+6</span>;
}

function CopyEmail({ className }: { className: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          setCopied(true);
        } catch {
          window.prompt("Copy my email:", EMAIL);
        }
      }}
      className={className}
    >
      {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

export default function SiteFooter({ variant, nav }: { variant: Variant; nav: NavLink[] }) {
  const t = THEME[variant];
  const markRef = useRef<HTMLDivElement>(null);
  const markInView = useInView(markRef, { once: true, amount: 0.3 });
  const year = new Date().getFullYear();

  const connect = [
    { label: "Email", href: GMAIL_COMPOSE, icon: Mail, external: true },
    { label: "GitHub", href: "https://github.com/sampannamahapatra", icon: Github, external: true },
    { label: "HaorGrix profile", href: "https://haorgrix.com/team/sampanna-mahapatra", icon: Users, external: true },
  ];

  const toTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    const scroller = e.currentTarget.closest(".overflow-y-auto");
    (scroller ?? window).scrollTo({ top: 0, behavior: "smooth" });
  };

  const linkBase = `group/l inline-flex items-center gap-2 text-sm transition-colors ${t.link}`;
  const pill = `inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${t.button}`;

  return (
    <footer className={`relative w-full overflow-hidden ${t.root}`} aria-label={`${NAME} site footer`}>
      <div className={`h-px w-full ${t.rule}`} />
      <div className={`pointer-events-none absolute left-1/2 top-0 h-64 w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${t.glow}`} />
      {t.grain && <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay" />}

      <div className="@container relative mx-auto w-full max-w-6xl px-6 pb-28 pt-16 @3xl:px-14 @3xl:pb-10 @3xl:pt-20">
        <div className="grid gap-12 @3xl:grid-cols-[1.4fr_1fr_1fr_1fr] @3xl:gap-10">
          <div>
            <p className={`${t.display} text-2xl text-white @3xl:text-3xl`}>{NAME}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-80">{t.tagline}</p>
            <p className={`mt-6 inline-flex items-center gap-2.5 ${t.label}`}>
              <span className="relative flex h-2 w-2">
                <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${t.dot}`} />
                <span className={`relative inline-flex h-2 w-2 rounded-full ${t.dot}`} />
              </span>
              <span className={t.accent}>Open to work</span>
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className={t.label}>Navigate</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={linkBase}>
                    <span className={`h-px w-0 transition-all duration-300 group-hover/l:w-3 ${variant === "engineer" ? "bg-[#7cc4e4]" : "bg-amber-300"}`} />
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={t.label}>Connect</p>
            <ul className="mt-5 space-y-3">
              {connect.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className={linkBase}>
                    <c.icon size={14} className="opacity-70" />
                    {c.label}
                    <ArrowUpRight size={12} className="opacity-0 transition-all group-hover/l:-translate-y-0.5 group-hover/l:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={t.label}>Based in</p>
            <p className={`mt-5 flex items-center gap-2 text-sm ${t.heading}`}>
              <MapPin size={14} className={t.accent} />
              Dhaka, Bangladesh
            </p>
            <p className="mt-2 text-sm opacity-70">
              Local time <DhakaClock className={`font-[family-name:var(--font-jetbrains)] ${t.accent}`} />
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className={`mt-4 block break-all font-[family-name:var(--font-jetbrains)] text-xs underline-offset-4 transition-colors hover:underline ${t.accent}`}
            >
              {EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          <a href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer" className={pill}>
            <Mail size={14} /> Start a conversation
          </a>
          <CopyEmail className={pill} />
        </div>

        <motion.div
          ref={markRef}
          aria-hidden="true"
          initial={{ y: "35%", opacity: 0 }}
          animate={markInView ? { y: "0%", opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-14 select-none whitespace-nowrap pb-[0.12em] text-center leading-[0.95] ${t.signatureSize} ${t.wordmark}`}
        >
          {t.signature}
        </motion.div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-5 border-t border-white/[0.06] pt-6 @xl:flex-row @xl:items-center">
          <p className={t.label}>
            © {year} {NAME} · Hosted on HaorGrix infrastructure
          </p>
          <button type="button" onClick={toTop} className={pill} aria-label="Back to top">
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
