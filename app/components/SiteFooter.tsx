"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Facebook, Github, Instagram, Linkedin, Mail, MapPin, Users } from "lucide-react";

const EMAIL = "sampannamahapatra6@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;
const NAME = "Sampanna Mahapatra";
const WHATSAPP = "8801732288706";

function WhatsAppIcon({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.31l-.35-.21-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.44 9.43m8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.6 23.3l5.7-1.5a11.34 11.34 0 0 0 5.75 1.47h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.33-8.03" />
    </svg>
  );
}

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
    signature: "Nutshell",
    signatureSize: "text-[clamp(3.5rem,20cqw,14rem)]",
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
    signature: "Become the Warm Jets",
    signatureSize: "text-[clamp(1.75rem,8cqw,6.5rem)]",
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
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sampanna-mahapatra-9901853aa/", icon: Linkedin, external: true },
    { label: "Facebook", href: "https://www.facebook.com/sampanna.mahapatra.2024", icon: Facebook, external: true },
    { label: "Instagram", href: "https://www.instagram.com/_brain_damage__/", icon: Instagram, external: true },
    { label: "WhatsApp", href: `https://wa.me/${WHATSAPP}`, icon: WhatsAppIcon, external: true },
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
