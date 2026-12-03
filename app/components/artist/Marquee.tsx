"use client";

import { motion } from "framer-motion";

export default function Marquee({
  items,
  duration = 30,
  reverse = false,
  className = "",
  itemClassName = "",
}: {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}) {
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] ${className}`}>
      <motion.div
        className="flex shrink-0 items-center gap-10 whitespace-nowrap pr-10"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className={`flex items-center gap-10 ${itemClassName}`}>
            {item}
            <span aria-hidden="true" className="text-amber-500/70">
              ✦
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
