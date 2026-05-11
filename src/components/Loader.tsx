"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const BRAND_PRIMARY = "SUNORBIT";
const BRAND_SECONDARY = "CONSULTING";
const BRAND_FULL = "SunOrbit Consulting";

export function Loader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;

    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pct = Math.round(progress * 100);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-space-deep overflow-hidden"
        >
          {/* Background ambient glow — warm halo on cream */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(244,160,36,0.45)_0%,rgba(244,160,36,0.18)_40%,transparent_75%)] blur-[100px]" />
          </div>
          <div className="grain" />

          {/* Orbital loader */}
          <div className="relative h-56 w-56">
            {/* Orbit rings with traveling satellites — adjusted for cream bg */}
            {[
              { size: 100, dur: 4.5, color: "rgba(244,160,36,0.70)", dot: 8 },
              { size: 78, dur: 3.2, color: "rgba(30,58,109,0.45)", dot: 6 },
              { size: 56, dur: 2.4, color: "rgba(30,58,109,0.70)", dot: 5 },
            ].map((o, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 rounded-full"
                style={{
                  width: `${o.size}%`,
                  height: `${o.size}%`,
                  marginLeft: `-${o.size / 2}%`,
                  marginTop: `-${o.size / 2}%`,
                  border: `1px solid ${o.color}`,
                }}
                animate={{ rotate: 360 }}
                transition={{
                  duration: o.dur,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <div
                  className="absolute left-1/2 -translate-x-1/2 rounded-full bg-gold"
                  style={{
                    top: `-${o.dot / 2}px`,
                    width: `${o.dot}px`,
                    height: `${o.dot}px`,
                    boxShadow:
                      "0 0 12px rgba(244,160,36,0.95), 0 0 24px rgba(244,160,36,0.55)",
                  }}
                />
              </motion.div>
            ))}

            {/* Center — glowing sun (CSS, matches the 3D hero) */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative h-16 w-16">
                {/* Outer halo */}
                <div className="absolute -inset-6 rounded-full bg-gold/25 blur-2xl animate-pulse-glow" />
                {/* Mid glow */}
                <div className="absolute -inset-2 rounded-full bg-gold/40 blur-xl" />
                {/* Sun core */}
                <div
                  className="relative h-16 w-16 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #FFE4B0 0%, #FFD27A 25%, #F4A024 55%, #C77A12 100%)",
                    boxShadow:
                      "inset 0 0 20px rgba(255,255,255,0.35), 0 0 30px rgba(244,160,36,0.7), 0 0 60px rgba(244,160,36,0.35)",
                  }}
                />
                {/* Inner highlight */}
                <div
                  className="absolute left-3 top-3 h-3 w-3 rounded-full bg-white/60 blur-[2px]"
                />
              </div>
            </motion.div>
          </div>

          {/* Brand wordmark — same Syne 800 SVG treatment as the Footer,
              filled with a dark metallic-bronze gradient and animated in
              letter-by-letter. */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-12 flex w-full max-w-[640px] flex-col items-center px-6"
          >
            <div className="absolute -inset-10 rounded-full bg-gold/25 blur-3xl" />

            <svg
              viewBox="0 0 1200 320"
              preserveAspectRatio="xMidYMid meet"
              className="relative block w-full h-auto"
              aria-label={BRAND_FULL}
              role="img"
            >
              <defs>
                {/* Dark metallic bronze fill (matches the brand wordmark). */}
                <linearGradient id="bronzeFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#2a1a08" />
                  <stop offset="18%" stopColor="#6b4419" />
                  <stop offset="42%" stopColor="#a87a2c" />
                  <stop offset="55%" stopColor="#d6a13a" />
                  <stop offset="72%" stopColor="#8a5a1f" />
                  <stop offset="100%" stopColor="#3a230b" />
                </linearGradient>
                <filter id="bronzeGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Primary wordmark — SUNORBIT.
                  Rendered as a single <text> with textLength +
                  lengthAdjust="spacingAndGlyphs" so the letters get
                  proper horizontal advance with no overlap (matches the
                  Footer). The whole word slides + blurs in via the
                  outer <motion.g>, while each <motion.tspan> fades in
                  on a staggered timeline for the per-letter feel. */}
              <motion.g
                initial={{ y: 50, opacity: 0, filter: "blur(8px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <text
                  x="600"
                  y="180"
                  textAnchor="middle"
                  textLength="1080"
                  lengthAdjust="spacingAndGlyphs"
                  fontFamily="var(--font-syne), system-ui, sans-serif"
                  fontWeight={800}
                  fontSize={190}
                  fill="url(#bronzeFill)"
                  filter="url(#bronzeGlow)"
                >
                  {BRAND_PRIMARY.split("").map((ch, i) => (
                    <motion.tspan
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        delay: 0.5 + i * 0.07,
                        duration: 0.5,
                        ease: "easeOut",
                      }}
                    >
                      {ch}
                    </motion.tspan>
                  ))}
                </text>
              </motion.g>

              {/* Secondary wordmark — CONSULTING, slim and letter-spaced,
                  fades in after the primary line lands. */}
              <motion.text
                x="600"
                y="265"
                textAnchor="middle"
                textLength="780"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="var(--font-syne), system-ui, sans-serif"
                fontWeight={500}
                fontSize={48}
                letterSpacing="14"
                fill="rgba(244,160,36,0.78)"
                initial={{ opacity: 0, y: 12, letterSpacing: "24" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "14" }}
                transition={{
                  delay: 0.45 + BRAND_PRIMARY.length * 0.07 + 0.1,
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {BRAND_SECONDARY}
              </motion.text>

              {/* Hairline gold underline between the two lines */}
              <motion.line
                x1="430"
                x2="770"
                y1="215"
                y2="215"
                stroke="rgba(244,160,36,0.55)"
                strokeWidth={1}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  delay: 0.45 + BRAND_PRIMARY.length * 0.07,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="relative mt-4 text-[10px] uppercase tracking-[0.45em] text-navy/55"
            >
              Real Estate · Reimagined
            </motion.p>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute bottom-16 flex flex-col items-center gap-3"
          >
            <div className="relative h-[2px] w-56 overflow-hidden rounded-full bg-navy/15">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-gold via-[#FFD27A] to-gold"
                style={{
                  boxShadow: "0 0 12px rgba(244,160,36,0.8)",
                }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.05, ease: "linear" }}
              />
            </div>
            <div className="flex w-56 items-center justify-between text-[10px] uppercase tracking-[0.4em] text-navy/55">
              <span>Initialising orbit</span>
              <span className="text-gold-900">{pct}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
