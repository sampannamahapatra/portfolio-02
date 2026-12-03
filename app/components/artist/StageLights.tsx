"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const BEAMS = [
  { left: "12%", color: "rgba(251,191,36,0.18)", from: -16, to: 10, duration: 11 },
  { left: "48%", color: "rgba(220,38,38,0.16)", from: 12, to: -12, duration: 14 },
  { left: "82%", color: "rgba(251,146,60,0.14)", from: -8, to: 16, duration: 12 },
];

function Dust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = true;
    let motes: { x: number; y: number; r: number; v: number; drift: number; a: number }[] = [];

    const seed = () => {
      const count = Math.min(70, Math.floor((w * h) / 16000));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        v: Math.random() * 0.25 + 0.05,
        drift: Math.random() * Math.PI * 2,
        a: Math.random() * 0.5 + 0.15,
      }));
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw();
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        ctx.fillStyle = `rgba(253, 230, 138, ${m.a})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const step = () => {
      for (const m of motes) {
        m.y -= m.v;
        m.drift += 0.01;
        m.x += Math.sin(m.drift) * 0.2;
        if (m.y < -5) {
          m.y = h + 5;
          m.x = Math.random() * w;
        }
      }
      draw();
      frame = requestAnimationFrame(step);
    };
    const start = () => {
      if (!reduce && visible && !frame) frame = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    resize();
    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

export default function StageLights({ dust = true }: { dust?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {BEAMS.map((b) => (
        <motion.div
          key={b.left}
          className="absolute -top-[10%] h-[130%] w-[42%] origin-top mix-blend-screen blur-2xl"
          style={{
            left: b.left,
            x: "-50%",
            background: `linear-gradient(180deg, ${b.color}, transparent 75%)`,
            clipPath: "polygon(46% 0, 54% 0, 100% 100%, 0 100%)",
          }}
          animate={{ rotate: [b.from, b.to, b.from] }}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.div
        className="absolute -bottom-1/4 left-1/4 h-2/3 w-2/3 rounded-full bg-red-800/20 blur-[120px]"
        animate={{ x: ["-10%", "10%", "-10%"], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -top-1/4 right-0 h-1/2 w-1/2 rounded-full bg-amber-600/10 blur-[120px]"
        animate={{ y: ["0%", "15%", "0%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      {dust && <Dust />}
    </div>
  );
}
