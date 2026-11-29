"use client";

import React, { useRef } from "react";
import Image from "next/image";
import SiteFooter from "./SiteFooter";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Music, AudioLines, Hexagon, ExternalLink, Play, ArrowRight } from "lucide-react";

export default function ArtistSide({ isActive, isShrunk }: { isActive: boolean; isShrunk?: boolean }) {
    const containerRef = useRef<HTMLDivElement>(null);

    const contentVariants: Variants = {
        hidden: { opacity: 0, filter: "blur(20px)", scale: 1.05 },
        visible: {
            opacity: 1,
            filter: "blur(0px)",
            scale: 1,
            transition: { duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
        },
        shrunk: {
            opacity: 0.15,
            filter: "blur(10px)",
            scale: 0.95,
            transition: { duration: 0.8, ease: "easeInOut" }
        }
    };

    const scanLineVariants: Variants = {
        animate: {
            y: ["0%", "100%", "0%"],
            transition: { duration: 8, repeat: Infinity, ease: "linear" }
        }
    };

    return (
        <div
            className={`h-full w-full bg-[#0c0a09] text-[#f5f5f4] relative overflow-hidden flex flex-col font-sans transition-all duration-1000 ${isActive ? '' : 'pointer-events-none'}`}
        >
            {/* Cinematic Grain & Warmth */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-noise mix-blend-overlay fixed" />
            <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-white/[0.02] via-transparent to-black fixed" />
            
            <motion.div 
                variants={scanLineVariants}
                animate="animate"
                className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-[5] pointer-events-none"
            />

            {/* Elegant Top Navigation - Now Absolute & Centered in Section */}
            {isActive && (
                <motion.nav
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="absolute top-8 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-6 px-6 py-2 rounded-full glass-nav shadow-[0_8px_32px_rgba(0,0,0,0.5)] text-[10px] uppercase tracking-[0.3em] font-semibold text-stone-300 w-max max-w-[90%] overflow-x-auto no-scrollbar"
                >
                    <div className="flex items-center gap-4">
                        {['Hero', 'Story', 'Gallery', 'Work', 'Contact'].map(item => (
                            <a key={item} href={`#artist-${item.toLowerCase()}`} className="hover:text-white transition-colors relative overflow-hidden group py-2">
                                {item}
                                <span className="absolute -bottom-1 left-0 w-full h-px bg-white -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500" />
                            </a>
                        ))}
                    </div>
                <div className="w-px h-4 bg-stone-800 hidden sm:block" />
                <button
                    onClick={() => containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="hover:text-white transition-all flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/20 group"
                >
                    <Hexagon size={14} className="text-white/60 group-hover:rotate-180 transition-transform duration-700" />
                    <span className="hidden sm:inline">Back to Top</span>
                </button>
                </motion.nav>
            )}

            <div
                ref={containerRef}
                className="h-full w-full overflow-y-auto overflow-x-hidden scroll-smooth scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
            >
                <motion.div
                    className="relative z-10 w-full flex flex-col"
                    variants={contentVariants}
                    initial="hidden"
                    animate={isActive ? "visible" : "shrunk"}
                >
                {/* Editorial Hero Section */}
                <section id="artist-hero" className="min-h-screen w-full flex flex-col justify-center px-6 md:px-16 lg:px-24 relative overflow-hidden">

                    <motion.div className="relative z-20 flex flex-col h-full justify-center pt-20">
                        <div className="flex items-center gap-4 mb-4 md:mb-8 ml-2">
                            <AudioLines className="text-white animate-pulse" size={24} />
                            <span className="text-xs uppercase tracking-[0.4em] text-white/50 font-medium">Bassist & Musician</span>
                        </div>

                        <motion.h1
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.8 }}
                            className="text-4xl sm:text-5xl md:text-[4rem] lg:text-[5rem] text-white font-serif italic mt-6 text-center md:text-left leading-none relative flex flex-col"
                            style={{ fontFamily: 'var(--font-playfair), serif' }}
                        >
                            <span className="relative z-10">The Artist.</span>
                            <motion.span 
                                className="absolute -inset-1 bg-white/5 blur-xl -z-10 rounded-full"
                                animate={{ opacity: [0.2, 0.5, 0.2] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            />
                        </motion.h1>

                        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 mt-12 md:mt-24">
                            {/* Rhythm Section Vinyl Disc - NEW Redesigned */}
                            <motion.a 
                                href="#artist-work"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.2, duration: 0.8 }}
                                className="flex-none relative group w-[65vw] max-w-[190px] md:max-w-[170px] aspect-square flex items-center justify-center cursor-pointer"
                            >
                                {/* Vinyl Body */}
                                <div className="absolute inset-0 rounded-full bg-[#0a0a0a] shadow-[0_0_40px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(255,255,255,0.05)] border border-stone-800/50 overflow-hidden">
                                    {/* Grooves */}
                                    {[...Array(12)].map((_, i) => (
                                        <div 
                                            key={i} 
                                            className="absolute inset-0 rounded-full border border-white/[0.03]" 
                                            style={{ margin: `${(i + 1) * 4}%` }} 
                                        />
                                    ))}
                                    {/* Reflection */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent rotate-45" />
                                </div>

                                {/* Central Red Label */}
                                <motion.div 
                                    className="absolute z-10 w-[40%] h-[40%] rounded-full bg-[#dc2626] flex items-center justify-center shadow-inner relative"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                >
                                    {/* Hole */}
                                    <div className="w-2 h-2 rounded-full bg-[#0c0a09] shadow-xl" />
                                    
                                    {/* Link Icon Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-full">
                                        <ExternalLink size={14} className="text-white" />
                                    </div>

                                    {/* Circular Text on Label */}
                                    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full p-2 overflow-visible">
                                        <defs>
                                            <path id="labelPath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
                                        </defs>
                                        <text className="fill-white/80 text-[7px] font-mono uppercase tracking-[0.2em] font-bold">
                                            <textPath href="#labelPath" textAnchor="middle" startOffset="50%">
                                                The Rhythm Section • Underground
                                            </textPath>
                                        </text>
                                    </svg>
                                </motion.div>

                                {/* Hover tooltip */}
                                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                    <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Listen to Latest release</span>
                                </div>
                            </motion.a>

                            <div className="flex-1 max-w-lg relative md:before:absolute before:-left-8 before:top-2 before:w-px before:h-full before:bg-gradient-to-b before:from-white/30 before:to-transparent text-center md:text-left">
                                <p className="text-sm md:text-lg font-light leading-relaxed text-stone-300 md:text-stone-400">
                                    <strong className="text-white font-normal">Bass Guitar</strong> is the art of grounding the melody and driving the rhythm.
                                    It&apos;s a visceral way to tell stories through low frequencies and <span className="text-white/90 font-medium italic select-none">share heavy emotions</span> with the crowd.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Center Editorial Image - Redesigned for Balance */}
                    <div className="absolute top-[45%] md:top-1/2 left-1/2 -translate-x-1/2 md:-translate-x-[5%] -translate-y-1/2 md:-translate-y-[45%] w-[90%] max-w-[380px] sm:max-w-[500px] md:max-w-[650px] lg:max-w-[750px] aspect-[4/5] z-10 pointer-events-none opacity-50 md:opacity-90">
                        <motion.div
                            className="w-full h-full rounded-t-[180px] md:rounded-t-[300px] rounded-b-[30px] md:rounded-b-[60px] overflow-hidden relative border border-stone-800/50 shadow-[0_0_100px_rgba(0,0,0,0.8)]"
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: [0, 15, 0]
                            }}
                            transition={{
                                opacity: { duration: 1.5 },
                                scale: { duration: 1.5 },
                                y: { duration: 8, repeat: Infinity, ease: "easeInOut" }
                            }}
                        >
                            <Image
                                src="/images/artist-profile.jpg"
                                alt="Sampanna Mahapatra playing bass on stage"
                                fill
                                priority
                                sizes="(min-width: 768px) 45vw, 90vw"
                                className="object-cover contrast-[1.2] hover:scale-110 transition-transform duration-[3s] ease-out"
                            />
                            {/* X-AI Grain & Overlay */}
                            <div className="absolute inset-0 bg-stone-900/10 pointer-events-none" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/10 mix-blend-screen opacity-60" />
                            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0c0a09] via-[#0c0a09]/50 to-transparent" />

                            {/* Scanning Pulse */}
                            <motion.div
                                animate={{ opacity: [0.05, 0.15, 0.05] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute inset-0 bg-white/10"
                            />
                        </motion.div>

                        {/* Ornamental Corner Pieces */}
                        <div className="absolute -top-4 -right-4 w-12 h-12 border-t border-r border-white/30 rounded-tr-3xl" />
                        <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b border-l border-white/30 rounded-bl-3xl" />
                    </div>

                    {/* Collapsed Ribbon Mode - NEW */}
                    <AnimatePresence>
                        {isShrunk && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 z-50 bg-[#0c0a09]/95 backdrop-blur-xl flex flex-col items-center justify-between py-12 px-2 pointer-events-none"
                            >
                                <div className="flex flex-col items-center gap-8">
                                    <div className="w-12 h-12 rounded-full border border-white/10 p-1">
                                        <Image src="/images/artist-profile.jpg" alt="" width={48} height={48} className="w-full h-full object-cover rounded-full grayscale brightness-75" />
                                    </div>
                                    <div className="h-32 w-px bg-gradient-to-b from-transparent via-stone-500/50 to-transparent" />
                                </div>

                                <div className="flex items-center justify-center h-full">
                                    <h3 className="text-[10px] uppercase tracking-[1em] text-stone-400/50 font-bold [writing-mode:vertical-lr] rotate-180 whitespace-nowrap">
                                        Rhythm_Poetry
                                    </h3>
                                </div>

                                <div className="flex flex-col items-center gap-4 opacity-50">
                                    <Music size={14} className="text-stone-400" />
                                    <div className="w-2 h-2 rounded-full bg-white/20 animate-pulse" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </section>

                {/* Biography Section */}
                <section id="artist-story" className="w-full px-6 md:px-24 py-32 z-20 relative bg-[#0c0a09]">
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center">

                        <div className="w-full md:w-1/3 flex justify-center">
                            <div className="w-32 h-32 md:w-56 md:h-56 rounded-full flex items-center justify-center relative group">
                                {/* Trace Glow Layers */}
                                <motion.div 
                                    animate={{ 
                                        scale: [1, 1.1, 1],
                                        opacity: [0.03, 0.08, 0.03]
                                    }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="absolute inset-0 rounded-full bg-amber-500/20 blur-[40px] -z-10 group-hover:opacity-20 transition-opacity"
                                />

                                {/* Base Static Ring */}
                                <div className="absolute inset-0 rounded-full border border-stone-800/40" />
                                
                                {/* Core Hexagon - Now with Amber highlight */}
                                <div className="relative z-20 flex items-center justify-center">
                                    <Hexagon className="text-stone-500 group-hover:text-amber-500 transition-all duration-700 scale-75 md:scale-100" size={32} />
                                    <motion.div 
                                        animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0, 0.3] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="absolute inset-0 bg-amber-500/20 blur-md rounded-full -z-10"
                                    />
                                </div>

                                {/* Layer 1: Slow Clockwise Ring with Gradient Trace */}
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: isActive ? 20 : 40, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 rounded-full border border-white/[0.05] group-hover:border-amber-500/20 transition-all"
                                />

                                {/* Layer 2: Fast Counter-Clockwise Dash - Amber Highlights */}
                                <motion.div 
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: isActive ? 12 : 25, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-4 rounded-full border border-dashed border-stone-700/40 group-hover:border-amber-900/40 transition-all"
                                />

                                {/* Layer 2.5: NEW Electric Cyan Precision Ring (Inner) */}
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: isActive ? 5 : 10, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-8 rounded-full border border-cyan-500/10 group-hover:border-cyan-400/30 transition-all opacity-0 group-hover:opacity-100"
                                />

                                {/* Layer 3: Energy Scanning Arcs (Amber) */}
                                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                                    {/* Tracking Glow Arc 1 - Amber */}
                                    <motion.circle
                                        cx="50"
                                        cy="50"
                                        r="49.5"
                                        stroke="url(#amberGradient)"
                                        strokeWidth="1.5"
                                        strokeDasharray="60 250"
                                        strokeLinecap="round"
                                        fill="transparent"
                                        className="opacity-40 group-hover:opacity-80 transition-opacity"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    />
                                    {/* Counter Tracking Arc 2 - White/Stone */}
                                    <motion.circle
                                        cx="50"
                                        cy="50"
                                        r="46"
                                        stroke="currentColor"
                                        strokeWidth="0.5"
                                        strokeDasharray="20 300"
                                        fill="transparent"
                                        className="text-stone-400 opacity-20"
                                        animate={{ rotate: -360 }}
                                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                    />
                                    {/* Gradient Definition */}
                                    <defs>
                                        <linearGradient id="amberGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
                                            <stop offset="100%" stopColor="#f59e0b" stopOpacity="1" />
                                        </linearGradient>
                                    </defs>
                                </svg>

                                {/* Layer 4: Orbiting Energy Dots (Amber) */}
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0"
                                >
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-amber-500 rounded-full shadow-[0_0_10px_#f59e0b]" />
                                </motion.div>

                                {/* Background Ambient Particles */}
                                <div className="absolute top-1/4 left-1/4 w-0.5 h-0.5 bg-amber-500/40 rounded-full animate-ping" />
                                <div className="absolute bottom-1/4 right-1/4 w-0.5 h-0.5 bg-stone-500/40 rounded-full animate-ping [animation-delay:2s]" />
                            </div>
                        </div>

                        <div className="w-full md:w-2/3">
                            <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 block mb-6 font-mono">Biography</span>
                            <h2 className="text-4xl md:text-5xl font-serif italic text-stone-200 mb-8" style={{ fontFamily: 'var(--font-playfair), serif' }}>A Tapestry of Sound</h2>

                            <div className="space-y-6 text-stone-400 font-light text-lg leading-loose">
                                <p>
                                    My musical journey is woven through the vibrant underground scenes of Bangladesh. Currently grounding the profound low end for <strong className="text-amber-50 font-normal">WARSITE</strong> and <strong className="text-amber-50 font-normal">Strive Bangladesh</strong>, I firmly believe bass is the critical bridge between rhythm and melody.
                                </p>
                                <p>
                                    I have previously lent my sonic signature to acts like <span className="italic text-stone-300">Plasmic Knock</span>, <span className="italic text-stone-300">Nikhonj</span>, and stood as a founding member of <span className="italic text-stone-300">Sindhur Pathyatri</span>.
                                </p>
                                <p>
                                    Beyond live performance, I cultivate the next generation of sound as a Guitar Instructor at <span className="border-b border-stone-700 pb-1 text-stone-300">Focus Rising Stars</span>.
                                </p>
                            </div>

                            <div className="mt-12 flex flex-wrap gap-3">
                                {[
                                    { name: 'Warsite', href: 'https://www.facebook.com/warsitebd' },
                                    { name: 'Strive', href: 'https://www.facebook.com/profile.php?id=61556223094139' },
                                    { name: 'Plasmic Knock', href: 'https://www.facebook.com/PlasmicKnock' },
                                    { name: 'Nikhonj', href: 'https://www.facebook.com/weare6ds' },
                                    { name: 'Sindhur Pathyatri', href: 'https://www.facebook.com/profile.php?id=100076567860427' },
                                ].map((band) => (
                                    <a
                                        key={band.name}
                                        href={band.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 border border-stone-800 rounded-full text-[10px] uppercase tracking-widest text-stone-500 hover:text-white hover:border-white transition-colors cursor-pointer"
                                    >
                                        {band.name}
                                    </a>
                                ))}
                            </div>
                        </div>

                    </div>
                </section>

                {/* Scanned Archives - NEW Gallery Section */}
                <section id="artist-gallery" className="w-full px-6 md:px-24 py-32 z-20 relative bg-[#0c0a09] border-t border-white/5">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-center gap-4 mb-16">
                            <span className="text-[10px] tracking-[0.4em] uppercase text-white font-mono">Archive_01</span>
                            <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[1000px]">
                            {/* Large Feature Item */}
                            <motion.div 
                                whileHover={{ scale: 0.99 }}
                                className="aspect-[4/3] md:aspect-auto md:col-span-8 md:row-span-2 relative overflow-hidden group cursor-pointer rounded-sm border border-white/5"
                            >
                                <Image 
                                    src="/images/artist_showcase_1_1775469254138.png" 
                                    fill
                                    sizes="(min-width: 768px) 60vw, 100vw"
                                    className="object-cover transition-all duration-[2s] group-hover:scale-110 group-hover:rotate-1 brightness-75 group-hover:brightness-100" 
                                    alt="Live Performance"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                                <div className="absolute bottom-10 left-10">
                                    <span className="text-[10px] font-mono text-white/50 block mb-2 tracking-[0.2em]">01_Performance</span>
                                    <h3 className="text-2xl text-white font-serif italic">The Visceral Response</h3>
                                </div>
                                <motion.div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-white/20 m-4" />
                            </motion.div>

                            {/* Detail Item 1 */}
                            <motion.div 
                                whileHover={{ scale: 0.99 }}
                                className="aspect-[4/3] md:aspect-auto md:col-span-4 relative overflow-hidden group cursor-pointer rounded-sm border border-white/5"
                            >
                                <Image 
                                    src="/images/artist_showcase_2_1775469270702.png" 
                                    fill
                                    sizes="(min-width: 768px) 30vw, 100vw"
                                    className="object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[1.5s]" 
                                    alt="Instrument Detail"
                                />
                                <div className="absolute inset-0 bg-red-900/10 mix-blend-overlay" />
                                <div className="absolute top-6 left-6">
                                    <span className="text-[8px] font-mono text-white/40 tracking-[0.4em]">Detail_02</span>
                                </div>
                            </motion.div>

                            {/* Detail Item 2 */}
                            <motion.div 
                                whileHover={{ scale: 0.99 }}
                                className="aspect-[4/3] md:aspect-auto md:col-span-4 relative overflow-hidden group cursor-pointer rounded-sm border border-white/5"
                            >
                                <Image 
                                    src="/images/artist_showcase_3_1775469288323.png" 
                                    fill
                                    sizes="(min-width: 768px) 30vw, 100vw"
                                    className="object-cover transition-all duration-1000 group-hover:scale-105" 
                                    alt="Studio Session"
                                />
                                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-white/30 transition-all" />
                            </motion.div>

                            {/* Medium Feature Item */}
                            <motion.div 
                                whileHover={{ scale: 0.99 }}
                                className="aspect-[4/3] md:aspect-auto md:col-span-4 md:row-span-1 relative overflow-hidden group cursor-pointer rounded-sm border border-white/5"
                            >
                                <Image 
                                    src="/images/artist_showcase_4_1775469303104.png" 
                                    fill
                                    sizes="(min-width: 768px) 30vw, 100vw"
                                    className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-700" 
                                    alt="Concert Energy"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:scale-125 group-hover:border-white/50 transition-all duration-500">
                                        <div className="w-1 h-1 bg-white rounded-full" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Discography Section - Vinyl Style */}
                <section id="artist-work" className="w-full px-6 md:px-24 py-32 z-20 relative bg-stone-950 border-t border-stone-900">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20">
                            <h2 className="text-5xl md:text-7xl text-stone-200 font-serif italic" style={{ fontFamily: 'var(--font-playfair), serif' }}>Discography</h2>
                            <div className="flex items-center gap-2 text-white/50 mt-6 md:mt-0">
                                <Music size={16} />
                                <span className="text-[10px] tracking-[0.2em] uppercase font-mono">Latest Releases</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 md:gap-8">

                            {[
                                { title: "Bikkhob", artist: "Strive", status: "Released", color: "from-stone-900/80", link: "https://youtu.be/p-0fFCdOKmw?si=7ZBHo1a0lYwgl6P7" },
                                { title: "Punorutthan", artist: "Warsite", status: "Upcoming", color: "from-stone-800/80", link: "" },
                                { title: "Amar Cokher Paane", artist: "Sindhur Pathyatri", status: "Released", color: "from-stone-700/80", link: "https://youtu.be/_x5HyPwO37M?si=2-p2UZdaRxjCOYFS" },
                                { title: "Bishorjon", artist: "Nikhonj", status: "Released", color: "from-stone-900/80", link: "https://youtu.be/gIAck51vVK0?si=EYw5MyB2Q30LTZQL" },
                                { title: "Ashokiyota", artist: "", status: "Upcoming", color: "from-stone-800/80", link: "" }
                            ].map((album, i) => {
                                const CardTag = album.link ? 'a' : 'div';
                                return (
                                <CardTag
                                    key={i}
                                    {...(album.link ? { href: album.link, target: "_blank", rel: "noopener noreferrer" } : {})}
                                    className="group cursor-pointer block"
                                >
                                    <div className={`aspect-square bg-gradient-to-br ${album.color} to-stone-950 border border-stone-800 mb-6 relative overflow-hidden rounded-sm group-hover:border-stone-500 transition-colors duration-500 shadow-2xl`}>
                                        {/* XAI Style Scanline for Vinyl */}
                                        <motion.div 
                                            animate={{ y: ["-100%", "200%"] }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                            className="absolute inset-x-0 h-px bg-white/10 z-20"
                                        />

                                        {/* Vinyl Record Hover Animation */}
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] rounded-full bg-[#0a0a0a] border border-stone-800 shadow-2xl flex items-center justify-center group-hover:translate-x-[10%] group-hover:rotate-180 transition-all duration-700 ease-out">
                                            {/* Vinyl Grooves */}
                                            <div className="absolute inset-1 rounded-full border border-stone-800/50" />
                                            <div className="absolute inset-3 rounded-full border border-stone-800/50" />
                                            <div className="absolute inset-5 rounded-full border border-stone-800/50" />
                                            {/* Label */}
                                            <div className={`w-1/3 h-1/3 rounded-full bg-gradient-to-br ${album.color} to-stone-800 flex items-center justify-center`}>
                                                <div className="w-2 h-2 rounded-full bg-[#0c0a09]" />
                                            </div>
                                        </div>

                                        {/* Play Button */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white pl-1">
                                                <Play fill="currentColor" size={20} />
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className="text-lg md:text-2xl text-stone-200 mb-2 font-serif italic" style={{ fontFamily: 'var(--font-playfair), serif' }}>{album.title}</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-[10px] uppercase tracking-widest text-stone-500">{album.artist}</p>
                                        <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 border border-stone-800 text-stone-600 rounded-full">{album.status}</span>
                                    </div>
                                </CardTag>
                                );
                            })}

                        </div>
                    </div>
                </section>

                {/* Cinematic Contact Footer */}
                <section id="artist-contact" className="w-full px-6 py-40 z-20 relative bg-[#0c0a09] flex flex-col items-center justify-center text-center overflow-hidden">
                    <div className="absolute w-[600px] h-[600px] bg-white/[0.02] blur-[150px] rounded-full pointer-events-none" />

                    <h2 className="text-6xl md:text-9xl text-stone-200 mb-12 opacity-40 hover:opacity-100 transition-opacity duration-1000 cursor-pointer font-serif italic relative z-10" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                        Let&apos;s Create.
                    </h2>

                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sampannamahapatra6%40gmail.com" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-4 text-stone-400 hover:text-white transition-colors z-10">
                        <span className="uppercase tracking-[0.3em] text-xs font-medium">Send Transmission</span>
                        <span className="w-12 h-px bg-stone-700 group-hover:bg-white group-hover:w-20 transition-all duration-500" />
                        <ArrowRight size={16} className="-ml-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-3 transition-all duration-500" />
                    </a>
                </section>

                <SiteFooter
                    variant="artist"
                    nav={[
                        { label: "Hero", href: "#artist-hero" },
                        { label: "Story", href: "#artist-story" },
                        { label: "Gallery", href: "#artist-gallery" },
                        { label: "Discography", href: "#artist-work" },
                        { label: "Contact", href: "#artist-contact" },
                    ]}
                />
                </motion.div>
            </div>
        </div>
    );
}
