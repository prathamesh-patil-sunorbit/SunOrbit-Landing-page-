"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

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

      {/* Top fade for navbar legibility (cream daylight) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-space-deep/90 via-space-deep/40 to-transparent z-10" />
      {/* Bottom fade for transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-space via-space/60 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-5 text-center md:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-4 py-2 shadow-[0_4px_18px_-6px_rgba(244,160,36,0.45)] backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold-900" />
          <span className="text-[11px] uppercase tracking-[0.32em] text-gold-900">
            Property Technology · Reimagined
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-7 font-display text-5xl font-bold leading-[1.05] tracking-tight text-navy-900 md:text-7xl lg:text-[88px]"
        >
          Building the{" "}
          <span className="relative inline-block">
            <span className="text-gradient-gold">Future</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-2 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_12px_rgba(244,160,36,0.6)]"
            />
          </span>
          <br />
          of <span className="text-navy">Real Estate</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-7 max-w-2xl text-base leading-relaxed text-navy/70 md:text-lg"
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
          {/* <a href="#projects" className="btn-primary group">
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </a>
          <a href="#contact" className="btn-ghost group">
            <MessageCircle className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
            <span>Contact Us</span>
          </a> */}
        </motion.div>

        {/* Stats strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-16 grid w-full max-w-3xl grid-cols-3 divide-x divide-navy/15 rounded-2xl border border-navy/15 bg-space-deep/70 backdrop-blur-md shadow-[0_10px_40px_-10px_rgba(30,58,109,0.18)] md:mt-20"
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
              <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-navy/60 md:text-xs">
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
          <span className="text-[10px] uppercase tracking-[0.4em] text-navy/60">
            Scroll
          </span>
          <div className="relative h-10 w-[2px] overflow-hidden rounded-full bg-gradient-to-b from-gold/80 via-gold/40 to-transparent">
            <motion.div
              animate={{ y: [-12, 40, -12] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-0 h-3 w-full rounded-full bg-gold shadow-[0_0_12px_rgba(244,160,36,0.9)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
