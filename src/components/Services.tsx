"use client";

import { motion } from "framer-motion";
import {
  Building,
  Cpu,
  HardHat,
  KeyRound,
  Network,
  ArrowUpRight,
} from "lucide-react";

const SERVICES = [
  {
    icon: Building,
    title: "Real Estate Solutions",
    desc: "End-to-end advisory, brokerage and acquisition for premium residential and commercial assets.",
    accent: "from-gold/30 to-gold/0",
  },
  {
    icon: KeyRound,
    title: "Property Management",
    desc: "Concierge-grade operations, leasing automation, and on-demand resident experiences.",
    accent: "from-navy/40 to-navy/0",
  },
  {
    icon: Cpu,
    title: "Smart Infrastructure",
    desc: "IoT, AI and energy intelligence woven into every floorplate, façade and amenity.",
    accent: "from-gold/30 to-navy/10",
  },
  {
    icon: HardHat,
    title: "Construction Technology",
    desc: "Modular delivery, BIM-led pipelines and robotics for predictable, sustainable builds.",
    accent: "from-navy/40 to-gold/10",
  },
  {
    icon: Network,
    title: "Digital Transformation",
    desc: "Bespoke platforms, data lakes and resident apps that turn buildings into products.",
    accent: "from-gold/40 to-gold/0",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-28 md:py-40 bg-space-radial"
    >
      <div className="grain" />

      {/* Floating decorative orbs — warm gold + cool navy washes */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-gold/30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-navy/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">What we orbit</span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-navy-900 md:text-6xl">
            A full-spectrum
            <br />
            <span className="text-gradient-gold">real-estate ecosystem.</span>
          </h2>
          <p className="mt-6 text-base text-navy/65 md:text-lg">
            Five integrated practices that move in concert — from land to
            life — for developers, owners and investors.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.a
              key={s.title}
              href="#contact"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                delay: (i % 3) * 0.1,
                duration: 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-3xl border border-navy/12 bg-gradient-to-br ${s.accent} p-[1px] transition-all duration-500 hover:border-gold/50 ${
                i === SERVICES.length - 1 ? "lg:col-span-1 sm:col-span-2 lg:col-start-2" : ""
              }`}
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
              <div className="spotlight relative flex h-full flex-col rounded-3xl bg-space-deep/90 p-7 backdrop-blur-md shadow-[0_10px_30px_-15px_rgba(30,58,109,0.18)] md:p-8">
                {/* Animated orbit outline */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-gold/25 transition-transform duration-700 group-hover:rotate-45" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-gold/15 transition-transform duration-700 group-hover:-rotate-45" />

                <div className="flex items-center justify-between">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-2xl bg-gold/30 blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/35 to-navy/20 ring-1 ring-gold/30">
                      <s.icon className="h-6 w-6 text-gold-900" />
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-navy/40 transition-all duration-500 group-hover:text-gold-900 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="mt-7 font-display text-2xl font-semibold text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/65 md:text-base">
                  {s.desc}
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold/0 group-hover:text-gold-900 transition-colors duration-500">
                  Discover <span aria-hidden>→</span>
                </div>

                {/* Bottom shine */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
