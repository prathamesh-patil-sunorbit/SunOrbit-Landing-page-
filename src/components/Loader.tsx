"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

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
          {/* Background ambient glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="h-[420px] w-[420px] rounded-full bg-gold/15 blur-[100px]" />
          </div>
          <div className="grain" />

          {/* Orbital loader */}
          <div className="relative h-56 w-56">
            {/* Orbit rings with traveling satellites */}
            {[
              { size: 100, dur: 4.5, color: "rgba(244,160,36,0.45)", dot: 8 },
              { size: 78, dur: 3.2, color: "rgba(248,248,248,0.35)", dot: 6 },
              { size: 56, dur: 2.4, color: "rgba(30,58,109,0.6)", dot: 5 },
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

          {/* Brand logo (full PNG at proper aspect ratio) + tagline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-12 flex flex-col items-center"
          >
            <div className="absolute -inset-6 rounded-full bg-gold/15 blur-2xl" />
            <Image
              src="/sunorbit-logo.png"
              alt="SunOrbit"
              width={320}
              height={104}
              priority
              className="relative h-14 w-auto object-contain drop-shadow-[0_0_18px_rgba(244,160,36,0.55)] md:h-16"
            />
            <p className="relative mt-3 text-[10px] uppercase tracking-[0.45em] text-white/45">
              Real Estate · Reimagined
            </p>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute bottom-16 flex flex-col items-center gap-3"
          >
            <div className="relative h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-gold via-[#FFD27A] to-gold"
                style={{
                  boxShadow: "0 0 12px rgba(244,160,36,0.8)",
                }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.05, ease: "linear" }}
              />
            </div>
            <div className="flex w-56 items-center justify-between text-[10px] uppercase tracking-[0.4em] text-white/45">
              <span>Initialising orbit</span>
              <span className="text-gold/80">{pct}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
