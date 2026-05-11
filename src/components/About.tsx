"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { Building2, Globe2, Sparkles } from "lucide-react";

const FEATURES = [
  {
    icon: Building2,
    title: "Architectural Vision",
    desc: "Crafting iconic spaces where engineering precision meets artistic intent.",
  },
  {
    icon: Globe2,
    title: "Global Footprint",
    desc: "A connected portfolio of luxury developments orbiting key world cities.",
  },
  {
    icon: Sparkles,
    title: "Intelligent Living",
    desc: "Smart infrastructure powered by data, sustainability and human design.",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden py-28 md:py-40"
    >
      {/* Decorative orbits — beefed up for visibility on cream */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-100">
        <div className="orbit-ring h-[140%] w-[140%] animate-spin-slow border-gold/30" />
        <div className="orbit-ring h-[110%] w-[110%] animate-spin-reverse border-navy/25" />
        <div className="orbit-ring h-[80%] w-[80%] animate-spin-slow border-gold/20" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(244,160,36,0.30)_0%,rgba(244,160,36,0.10)_45%,transparent_75%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left — heading */}
          <motion.div style={{ y: yLeft }}>
            <span className="section-eyebrow">About SunOrbit</span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-navy-900 md:text-6xl">
              A new <span className="text-gradient-gold">orbit</span> for
              <br />
              luxury real estate.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-navy/70 md:text-lg">
              We design, build and operate the next generation of intelligent
              spaces. Every SunOrbit development is conceived as a system —
              each tower, residence and amenity orbiting a single core idea:{" "}
              <span className="text-navy-900 font-medium">elevated human experience</span>.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div>
                <div className="font-display text-3xl font-bold text-gradient-gold">
                  12+
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.25em] text-navy/55">
                  Years of Vision
                </div>
              </div>
              <div className="h-10 w-px bg-navy/15" />
              <div>
                <div className="font-display text-3xl font-bold text-gradient-gold">
                  98%
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.25em] text-navy/55">
                  Client Retention
                </div>
              </div>
              <div className="h-10 w-px bg-navy/15" />
              <div>
                <div className="font-display text-3xl font-bold text-gradient-gold">
                  24/7
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.25em] text-navy/55">
                  Concierge AI
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — feature cards */}
          <motion.div style={{ y: yRight }} className="space-y-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group glass-card spotlight relative overflow-hidden rounded-2xl p-6 md:p-7"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    "--mx",
                    `${e.clientX - rect.left}px`
                  );
                  e.currentTarget.style.setProperty(
                    "--my",
                    `${e.clientY - rect.top}px`
                  );
                }}
              >
                <div className="flex items-start gap-5">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/30 to-navy/15 ring-1 ring-gold/40">
                    <f.icon className="h-6 w-6 text-gold-900" />
                    <div className="absolute inset-0 rounded-2xl bg-gold/0 group-hover:bg-gold/15 transition-colors duration-500" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-navy-900 md:text-2xl">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy/65 md:text-base">
                      {f.desc}
                    </p>
                  </div>
                </div>

                {/* Animated orbit accent */}
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full border border-gold/15 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
