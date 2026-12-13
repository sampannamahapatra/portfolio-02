"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Trophy } from "lucide-react";
import { Preview, hostOf, type Project } from "./ProjectCard";
import { ScrollContainerContext } from "./ScrollLight";
import { mono, sora } from "./styles";

const STACK_MIN_WIDTH = 900;
const STACK_MIN_HEIGHT = 720;

type Chapter = { label: string; projects: Project[] };
type Entry = { project: Project; chapter: string };

const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function DeployLine({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const command = `$ deploy ${slug(project.title)} --prod`;
  const result = project.live ? `✓ live · ${hostOf(project.live)}` : "✓ shipped";

  return (
    <div ref={ref} className={`${mono} overflow-hidden rounded-xl border border-white/[0.06] bg-black/40 px-4 py-3 text-[11px] leading-relaxed @xl:text-[12px]`}>
      <motion.span
        className="block max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-slate-300"
        initial={{ width: 0 }}
        animate={inView ? { width: `${command.length}ch` } : {}}
        transition={{ duration: command.length * 0.035, ease: "linear" }}
      >
        {command}
      </motion.span>
      <motion.span
        className="block truncate text-emerald-400"
        initial={{ opacity: 0, y: 4 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: command.length * 0.035 + 0.25, duration: 0.4 }}
      >
        {result}
      </motion.span>
    </div>
  );
}

function CaseFile({
  entry,
  index,
  total,
  progress,
  stacked,
}: {
  entry: Entry;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
}) {
  const { project } = entry;
  const isLast = index === total - 1;
  const covered = Math.min(1, (index + 1) / total);
  const coverStart = Math.min(covered, (index + 0.55) / total);
  const scale = useTransform(progress, [coverStart, 1], [1, isLast || !stacked ? 1 : 1 - (total - index) * 0.035]);
  const shade = useTransform(progress, [coverStart, covered], [0, isLast || !stacked ? 0 : 0.6]);
  const top = `calc(7rem + ${index * 14}px)`;

  return (
    <div
      className={stacked ? "sticky" : undefined}
      style={stacked ? { top, paddingBottom: isLast ? 0 : "32vh" } : undefined}
    >
      <motion.article
        data-cursor="view"
        style={{
          scale,
          transformOrigin: "top center",
          height: stacked ? `min(37rem, calc(100vh - ${top} - 1.25rem))` : undefined,
        }}
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`group relative grid gap-6 overflow-hidden @3xl:gap-8 rounded-3xl border border-white/[0.08] bg-[linear-gradient(160deg,#1a1e2e,#0c0e16)] p-5 shadow-[0_-20px_60px_rgba(0,0,0,0.45)] @3xl:p-6 @5xl:grid-cols-[1.1fr_1fr] @5xl:items-center [&>*]:min-w-0`}
      >
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-30 rounded-3xl bg-[#07080d]" style={{ opacity: shade }} />
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#4A94BA]/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

        <div className="relative [&_img]:duration-[6s] [&_img]:group-hover:scale-[1.08]">
          <Preview project={project} />
        </div>

        <div className="relative flex flex-col">
          <div className="flex items-baseline justify-between gap-4">
            <span className={`${sora} whitespace-nowrap text-4xl font-bold tracking-[-0.05em] text-white/90 @3xl:text-5xl`}>
              {String(index + 1).padStart(2, "0")}
              <span className="text-lg font-medium text-slate-600"> / {String(total).padStart(2, "0")}</span>
            </span>
            <span className={`${mono} hidden text-right text-[10px] uppercase tracking-[0.25em] text-slate-500 @xl:inline`}>{entry.chapter}</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className={`${mono} rounded-full bg-[#4A94BA]/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#7cc4e4]`}>
              {project.role}
            </span>
            <span className={`${mono} text-[10px] uppercase tracking-[0.2em] text-slate-500`}>{project.kind}</span>
          </div>

          <h3 className={`${sora} mt-3 text-[clamp(1.5rem,2.6cqw,2.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white`}>
            {project.title}
          </h3>

          {project.award && (
            <p className="mt-3 flex items-start gap-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2 text-xs text-amber-200">
              <Trophy size={14} className="mt-px shrink-0 text-amber-300" />
              {project.award}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.body}</p>

          <ul className="mt-3 space-y-1.5 text-[13px] leading-snug text-slate-300">
            {project.highlights.map((h, i) => (
              <motion.li
                key={h}
                className="flex gap-2.5"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
              >
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#4A94BA]" />
                {h}
              </motion.li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-3 @xl:flex-row @xl:items-center">
            <div className="min-w-0 flex-1">
              <DeployLine project={project} />
            </div>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={`${sora} group/link inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#4A94BA] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.1em] text-white shadow-[0_0_24px_rgba(74,148,186,0.35)] transition hover:bg-[#5aa5cb] focus-visible:outline-2`}
              >
                Visit site
                <ArrowUpRight size={13} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function StackedWork({ chapters }: { chapters: Chapter[] }) {
  const container = useContext(ScrollContainerContext);
  const stackRef = useRef<HTMLDivElement>(null);
  const entries: Entry[] = chapters.flatMap((c) => c.projects.map((project) => ({ project, chapter: c.label })));
  const total = entries.length;
  const [active, setActive] = useState(0);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const el = stackRef.current;
    if (!el) return;
    const update = () => setStacked(el.clientWidth >= STACK_MIN_WIDTH && window.innerHeight >= STACK_MIN_HEIGHT);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    container: container ?? undefined,
    target: stackRef,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(total - 1, Math.max(0, Math.floor(v * total)))));

  return (
    <div className="relative">
      <div className={`pointer-events-none sticky top-[7rem] z-20 mb-6 h-0 ${stacked ? "block" : "hidden"}`}>
        <div className="absolute -left-10 top-0 flex flex-col items-center gap-2">
          {entries.map((e, i) => (
            <span
              key={e.project.title}
              className={`${mono} flex h-6 w-6 items-center justify-center rounded-full text-[10px] transition-all duration-300 ${
                i === active ? "scale-110 bg-[#4A94BA] text-white shadow-[0_0_14px_rgba(124,196,228,0.7)]" : i < active ? "bg-white/15 text-slate-300" : "bg-white/[0.04] text-slate-600"
              }`}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>

      <div className={`${mono} sticky top-[4.75rem] z-20 mb-4 text-[11px] uppercase tracking-[0.3em] text-slate-500 ${stacked ? "block" : "hidden"}`}>
        <span className="text-[#7cc4e4]">{entries[active]?.chapter}</span>
        <span className="text-slate-700"> · {String(active + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}</span>
      </div>

      <div ref={stackRef} className={stacked ? "" : "space-y-8"}>
        {entries.map((e, i) => (
          <CaseFile key={e.project.title} entry={e} index={i} total={total} progress={scrollYProgress} stacked={stacked} />
        ))}
      </div>
    </div>
  );
}
