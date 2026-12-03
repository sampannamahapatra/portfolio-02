"use client";

import { useEffect, useRef } from "react";

const STRINGS = [
  { amp: 26, freq: 0.006, speed: 0.9, alpha: 0.55, width: 1.6 },
  { amp: 18, freq: 0.009, speed: 1.3, alpha: 0.35, width: 1.2 },
  { amp: 12, freq: 0.013, speed: 1.8, alpha: 0.22, width: 1 },
  { amp: 34, freq: 0.004, speed: 0.6, alpha: 0.18, width: 2 },
];

export default function BassWave({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let t = 0;
    let frame = 0;
    let visible = true;
    const mouse = { x: -9999, energy: 0, target: 0 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const mid = h / 2;
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(251,191,36,0)");
      grad.addColorStop(0.25, "rgba(251,191,36,1)");
      grad.addColorStop(0.7, "rgba(239,68,68,1)");
      grad.addColorStop(1, "rgba(239,68,68,0)");
      for (const s of STRINGS) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const near = Math.exp(-Math.pow((x - mouse.x) / 140, 2)) * mouse.energy;
          const pulse = 0.6 + 0.4 * Math.sin(t * 0.7);
          const y = mid + Math.sin(x * s.freq + t * s.speed) * s.amp * pulse * (1 + near * 1.8) + Math.sin(x * s.freq * 3 + t * 2) * near * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.globalAlpha = s.alpha;
        ctx.lineWidth = s.width;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      t += 0.03;
      mouse.energy += (mouse.target - mouse.energy) * 0.06;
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

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const inside = e.clientY > r.top - 120 && e.clientY < r.bottom + 120 && e.clientX >= r.left && e.clientX <= r.right;
      mouse.x = e.clientX - r.left;
      mouse.target = inside ? 1 : 0;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    resize();
    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block w-full ${className}`} />;
}
