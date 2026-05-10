"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

const SolarScene = dynamic(
  () => import("./three/SolarScene").then((m) => m.SolarScene),
  { ssr: false }
);

const fadeUp = {
  hidden: { y: 40, opacity: 0 },
  show: (i: number = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.2 + i * 0.12,
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-space"
    >
      {/* 3D Scene full background */}
      <div className="absolute inset-0">
        <SolarScene className="absolute inset-0 h-full w-full" />
      </div>

      {/* Top fade for navbar legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-space via-space/60 to-transparent z-10" />
      {/* Bottom fade for transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-space via-space/85 to-transparent z-10" />
      {/* Side vignettes */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-space/60 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-space/60 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-5 text-center md:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-2 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          <span className="text-[11px] uppercase tracking-[0.32em] text-gold/90">
            Property Technology · Reimagined
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-7 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-[88px]"
        >
          Building the{" "}
          <span className="relative inline-block">
            <span className="text-gradient-gold">Future</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-2 left-0 right-0 h-px origin-left bg-gradient-to-r from-transparent via-gold to-transparent"
            />
          </span>
          <br />
          of <span className="text-offwhite">Real Estate</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-7 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg"
        >
          SunOrbit delivers innovative real estate experiences powered by
          technology, design, and intelligent digital solutions — orbiting a
          new era of luxury living.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a href="#projects" className="btn-primary">
            Explore Projects
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#contact" className="btn-ghost">
            <Play className="h-4 w-4" />
            Contact Us
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-16 grid w-full max-w-3xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-space/40 backdrop-blur-md md:mt-20"
        >
          {[
            { value: "120+", label: "Premium Projects" },
            { value: "$2.4B", label: "Assets Managed" },
            { value: "35+", label: "Cities Worldwide" },
          ].map((s) => (
            <div key={s.label} className="px-4 py-5 md:py-6">
              <div className="font-display text-2xl font-bold text-gradient-gold md:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-white/50 md:text-xs">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/40">
            Scroll
          </span>
          <div className="h-10 w-[1px] bg-gradient-to-b from-gold/60 to-transparent">
            <motion.div
              animate={{ y: [0, 30, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-[1px] bg-gold"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
