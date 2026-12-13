"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig, Variants, Transition } from "framer-motion";
import EngineerSide from "./components/EngineerSide";
import ArtistSide from "./components/ArtistSide";
import EngineerAmbient from "./components/engineer/EngineerAmbient";
import ArtistAmbient from "./components/ArtistAmbient";
import { Code2, Music } from "lucide-react";

export default function Home() {
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeMobileSide, setActiveMobileSide] = useState<"engineer" | "artist">("engineer");

  useEffect(() => {
    const checkDesktop = () => {
      const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 560px) and (hover: hover)").matches;
      setIsDesktop(desktop);
      if (!desktop) setHoveredSide(null);
    };
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  const [hintSide, setHintSide] = useState<"engineer" | "artist" | null>(null);
  const [fabHidden, setFabHidden] = useState(false);

  useEffect(() => {
    let idle: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      setFabHidden(true);
      clearTimeout(idle);
      idle = setTimeout(() => setFabHidden(false), 700);
    };
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const shown = setTimeout(() => setHintSide(activeMobileSide), 0);
    const hidden = setTimeout(() => setHintSide(null), 3000);
    return () => {
      clearTimeout(shown);
      clearTimeout(hidden);
    };
  }, [isOpen, activeMobileSide]);

  // Premium Apple-like spring physics
  // Precise XAI-inspired motion physics
  const transition: Transition = { 
    type: "spring", 
    stiffness: 180, 
    damping: 24, 
    mass: 1, 
    restDelta: 0.001 
  };
  const curtainTransition: Transition = { duration: 1.8, ease: [0.16, 1, 0.3, 1] }; // Custom cubic-bezier for elegance

  const leftSideVariants: Variants = {
    initial: { width: "50%", opacity: 0 },
    hoverLeft: { width: "80%" },
    hoverRight: { width: "20%" },
    default: { width: "50%", opacity: 1 },
  };

  const rightSideVariants: Variants = {
    initial: { width: "50%", opacity: 0 },
    hoverRight: { width: "80%" },
    hoverLeft: { width: "20%" },
    default: { width: "50%", opacity: 1 },
  };

  // Phones and tablets: full width, overriding any split width left inline from a desktop session.
  const mobileSideVariants: Variants = {
    initial: { width: "100%", opacity: 1 },
    hoverLeft: { width: "100%", opacity: 1 },
    hoverRight: { width: "100%", opacity: 1 },
    default: { width: "100%", opacity: 1 },
  };

  const toggleMobileSide = () => {
    setActiveMobileSide((prev) => (prev === "engineer" ? "artist" : "engineer"));
  };

  return (
    <MotionConfig reducedMotion="user">
    <main
      className="flex h-[100dvh] split:h-screen flex-col split:flex-row overflow-hidden bg-black text-[var(--foreground)] relative"
      onMouseMove={() => !isOpen && setIsOpen(true)}
      onClick={() => !isOpen && setIsOpen(true)}
    >

      {/* Intro Curtain */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="curtain"
            exit={{ opacity: 1 }}
            transition={curtainTransition}
            className="absolute inset-0 z-50 flex flex-col split:flex-row pointer-events-none"
          >
            {/* Left Curtain */}
            <motion.div
              initial={{ x: "0%", filter: "blur(0px)" }}
              animate={{ x: isOpen ? "-100%" : "0%", filter: isOpen ? "blur(10px)" : "blur(0px)" }}
              exit={{ x: "-100%" }}
              transition={curtainTransition}
              className="w-full split:w-1/2 h-[50vh] split:h-full bg-[#030712] flex items-center justify-center split:justify-end pr-0 split:pr-12 split:border-r border-white/5 relative shadow-[20px_0_50px_rgba(0,0,0,0.5)] z-20"
            >
              <h1 className="text-4xl split:text-5xl lg:text-7xl font-light tracking-[0.3em] uppercase text-white font-sans drop-shadow-lg">
                Sampanna
              </h1>
            </motion.div>

            {/* Right Curtain */}
            <motion.div
              initial={{ x: "0%", filter: "blur(0px)" }}
              animate={{ x: isOpen ? "100%" : "0%", filter: isOpen ? "blur(10px)" : "blur(0px)" }}
              exit={{ x: "100%" }}
              transition={curtainTransition}
              className="w-full split:w-1/2 h-[50vh] split:h-full bg-[#0c0a09] flex items-center justify-center split:justify-start pl-0 split:pl-12 relative shadow-[-20px_0_50px_rgba(0,0,0,0.5)] z-20"
            >
              <h1 className="text-4xl split:text-5xl lg:text-7xl font-light tracking-[0.3em] uppercase text-white font-sans drop-shadow-lg">
                Mahapatra
              </h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Toggle Button */}
      {!isDesktop && isOpen && (
        <div
          className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-[60] flex flex-col items-end gap-3 transition-all duration-300 ${fabHidden ? "pointer-events-none translate-y-24 opacity-0" : "translate-y-0 opacity-100"}`}
        >
          <AnimatePresence>
            {hintSide === activeMobileSide && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                key={activeMobileSide}
                className="px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-[10px] uppercase tracking-widest text-white whitespace-nowrap"
              >
                Switch to {activeMobileSide === "engineer" ? "Artist" : "Professional"} mode
              </motion.div>
            )}
          </AnimatePresence>
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring" }}
            onClick={toggleMobileSide}
            aria-label={`Switch to ${activeMobileSide === "engineer" ? "artist" : "professional"} mode`}
            className="p-3.5 rounded-full shadow-2xl glass-nav border border-white/20 flex items-center justify-center transition-all duration-500 hover:scale-110 active:scale-90 group relative"
            style={{
              boxShadow: activeMobileSide === "engineer" ? "0 0 30px rgba(34,211,238,0.3)" : "0 0 30px rgba(245,158,11,0.3)"
            }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            {activeMobileSide === "engineer" ? <Music size={22} className="text-amber-500" /> : <Code2 size={22} className="text-cyan-400" />}
          </motion.button>
        </div>
      )}

      {/* Left Side (Engineer) */}
      <motion.div
        className={`relative flex-1 split:flex-none w-full h-full split:h-screen split:w-1/2 bg-black ${!isDesktop && activeMobileSide !== "engineer" ? "hidden" : "block"}`}
        onMouseEnter={() => isDesktop && setHoveredSide("left")}
        onMouseLeave={() => isDesktop && setHoveredSide(null)}
        animate={isDesktop && isOpen ? (hoveredSide === "left" ? "hoverLeft" : hoveredSide === "right" ? "hoverRight" : "default") : (isOpen ? "default" : "initial")}
        variants={isDesktop ? leftSideVariants : mobileSideVariants}
        transition={transition}
      >
        <EngineerSide
          isActive={isOpen && (!isDesktop || hoveredSide === "left" || hoveredSide === null)}
          isShrunk={isDesktop && hoveredSide === "right"}
        />
        <AnimatePresence>{isOpen && isDesktop && hoveredSide === "right" && <EngineerAmbient key="engineer-ambient" />}</AnimatePresence>
      </motion.div>

      {/* Right Side (Artist) */}
      <motion.div
        className={`relative flex-1 split:flex-none w-full h-full split:h-screen split:w-1/2 bg-black ${!isDesktop && activeMobileSide !== "artist" ? "hidden" : "block"}`}
        onMouseEnter={() => isDesktop && setHoveredSide("right")}
        onMouseLeave={() => isDesktop && setHoveredSide(null)}
        animate={isDesktop && isOpen ? (hoveredSide === "right" ? "hoverRight" : hoveredSide === "left" ? "hoverLeft" : "default") : (isOpen ? "default" : "initial")}
        variants={isDesktop ? rightSideVariants : mobileSideVariants}
        transition={transition}
      >
        <ArtistSide
          isActive={isOpen && (!isDesktop || hoveredSide === "right" || hoveredSide === null)}
          isShrunk={isDesktop && hoveredSide === "left"}
        />
        <AnimatePresence>{isOpen && isDesktop && hoveredSide === "left" && <ArtistAmbient key="artist-ambient" />}</AnimatePresence>
      </motion.div>

    </main>
    </MotionConfig>
  );
}
