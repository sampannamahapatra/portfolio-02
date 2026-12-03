"use client";

import { useEffect, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

export type CursorMode = "default" | "spot" | "lens" | "diamond" | "cross" | "view" | "hello" | "link" | "vinyl";
export type CursorTheme = "engineer" | "artist";

const SIZE: Record<CursorMode, number> = {
  default: 34,
  spot: 220,
  lens: 120,
  diamond: 58,
  cross: 46,
  view: 92,
  hello: 130,
  link: 64,
  vinyl: 84,
};

const LABEL: Partial<Record<CursorMode, string>> = { view: "View", hello: "Say hi" };

const PALETTE: Record<CursorTheme, { spot: string; line: string; fill: string; glow: string; dot: string; ring: string }> = {
  engineer: {
    spot: "bg-[radial-gradient(circle,rgba(124,196,228,0.28),rgba(74,148,186,0.08)_45%,transparent_70%)]",
    line: "#7cc4e4",
    fill: "bg-[#4A94BA] shadow-[0_0_40px_rgba(74,148,186,0.55)]",
    glow: "shadow-[0_0_18px_rgba(124,196,228,0.5)]",
    dot: "bg-[#a5dcf3]",
    ring: "border-[#7cc4e4] bg-[#7cc4e4]/10",
  },
  artist: {
    spot: "bg-[radial-gradient(circle,rgba(251,191,36,0.26),rgba(220,38,38,0.1)_45%,transparent_70%)]",
    line: "#fbbf24",
    fill: "bg-amber-500 text-stone-950 shadow-[0_0_40px_rgba(245,158,11,0.5)]",
    glow: "shadow-[0_0_18px_rgba(251,191,36,0.5)]",
    dot: "bg-amber-200",
    ring: "border-amber-300 bg-amber-300/10",
  },
};

function modeAt(el: Element | null): CursorMode {
  if (!el) return "default";
  const owner = el.closest<HTMLElement>("[data-cursor]");
  const declared = owner?.dataset.cursor as CursorMode | undefined;
  if (el.closest("a, button")) return declared === "view" || declared === "vinyl" ? declared : "link";
  return declared ?? "default";
}

function Shape({ mode, theme }: { mode: CursorMode; theme: CursorTheme }) {
  const p = PALETTE[theme];
  switch (mode) {
    case "spot":
      return <div className={`h-full w-full rounded-full ${p.spot}`} />;
    case "lens":
      return <div className="h-full w-full rounded-full bg-white mix-blend-difference" />;
    case "diamond":
      return (
        <motion.div
          className={`h-full w-full rotate-45 border ${p.glow}`}
          style={{ borderColor: p.line }}
          animate={{ rotate: [45, 225] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      );
    case "cross":
      return (
        <div className="relative h-full w-full">
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2" style={{ background: p.line }} />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2" style={{ background: p.line }} />
          <span className="absolute inset-[30%] rounded-full border opacity-70" style={{ borderColor: p.line }} />
        </div>
      );
    case "vinyl":
      return (
        <motion.div
          className="relative h-full w-full rounded-full bg-[#0a0a0a] shadow-[0_0_30px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        >
          {[14, 24, 34].map((m) => (
            <span key={m} className="absolute rounded-full border border-white/[0.07]" style={{ inset: `${m}%` }} />
          ))}
          <span className="absolute inset-[38%] rounded-full bg-gradient-to-br from-red-500 to-amber-500" />
          <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0a0a0a]" />
          <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.12)_30deg,transparent_70deg)]" />
        </motion.div>
      );
    case "view":
    case "hello":
      return (
        <div className={`flex h-full w-full items-center justify-center rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] text-white ${p.fill}`}>
          {LABEL[mode]}
        </div>
      );
    case "link":
      return <div className={`h-full w-full rounded-full border ${p.ring}`} />;
    default:
      return <div className="h-full w-full rounded-full border border-white/50" />;
  }
}

export default function SectionCursor({
  scope,
  enabled,
  theme = "engineer",
}: {
  scope: RefObject<HTMLElement | null>;
  enabled: boolean;
  theme?: CursorTheme;
}) {
  const [finePointer, setFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 });
  const dx = useSpring(x, { stiffness: 1200, damping: 50 });
  const dy = useSpring(y, { stiffness: 1200, damping: 50 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const active = finePointer && enabled;

  useEffect(() => {
    const root = scope.current;
    if (!root || !active) return;
    root.classList.add("custom-cursor");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setMode(modeAt(e.target as Element));
    };
    const onLeave = () => setVisible(false);

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("custom-cursor");
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [scope, active, x, y]);

  if (!active || typeof document === "undefined") return null;

  const size = SIZE[mode];
  const showDot = mode !== "view" && mode !== "hello" && mode !== "vinyl";

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cursor"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`pointer-events-none fixed left-0 top-0 z-[9999] ${mode === "lens" ? "mix-blend-difference" : ""}`}
        >
          <motion.div style={{ x: sx, y: sy }} className="absolute left-0 top-0">
            <motion.div
              animate={{ width: size, height: size }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="-translate-x-1/2 -translate-y-1/2"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                  className="h-full w-full"
                >
                  <Shape mode={mode} theme={theme} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
          {showDot && (
            <motion.div style={{ x: dx, y: dy }} className="absolute left-0 top-0">
              <div className={`h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${PALETTE[theme].dot}`} />
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
