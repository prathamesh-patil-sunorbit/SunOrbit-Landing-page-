"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-space-deep"
        >
          {/* Orbital loader */}
          <div className="relative h-48 w-48">
            {/* Orbits */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border border-gold/25"
                style={{ rotate: i * 30 }}
                animate={{ rotate: [i * 30, i * 30 + 360] }}
                transition={{
                  duration: 6 - i * 1.2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <div
                  className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_12px_rgba(244,160,36,0.9)]"
                />
              </motion.div>
            ))}

            {/* Logo center */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="relative h-20 w-20">
                <div className="absolute inset-0 rounded-full bg-gold/30 blur-2xl animate-pulse-glow" />
                <Image
                  src="/sunorbit-logo.png"
                  alt="SunOrbit"
                  fill
                  className="object-contain relative z-10"
                  priority
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.5em] text-gold/70"
          >
            Initialising orbit
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
