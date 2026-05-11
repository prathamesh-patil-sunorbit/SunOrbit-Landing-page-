"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";

interface Project {
  name: string;
  location: string;
  category: string;
  year: string;
  units: string;
  image: string;
  gradient: string;
}

const PROJECTS: Project[] = [
  {
    name: "Helios Tower",
    location: "Dubai, UAE",
    category: "Mixed-Use Skyscraper",
    year: "2026",
    units: "412 Residences",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
    gradient: "from-gold/40 via-navy/20 to-navy-900/60",
  },
  {
    name: "Aurora Residences",
    location: "Singapore",
    category: "Luxury Condominium",
    year: "2025",
    units: "208 Sky Homes",
    image:
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1600&q=80",
    gradient: "from-navy/50 via-gold/15 to-navy-900/60",
  },
  {
    name: "Nova Heights",
    location: "Mumbai, India",
    category: "Premium Township",
    year: "2027",
    units: "1,240 Homes",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80",
    gradient: "from-gold/35 via-navy/30 to-navy-900/60",
  },
  {
    name: "Solstice Pavilion",
    location: "London, UK",
    category: "Boutique Office Campus",
    year: "2026",
    units: "85,000 sq ft",
    image:
      "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1600&q=80",
    gradient: "from-navy/45 via-gold/20 to-navy-900/60",
  },
  {
    name: "Equinox Marina",
    location: "Miami, USA",
    category: "Waterfront Estate",
    year: "2027",
    units: "62 Villas",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
    gradient: "from-gold/30 via-navy/35 to-navy-900/60",
  },
];

export function Projects() {
  const [active, setActive] = useState(0);

  const next = () => setActive((p) => (p + 1) % PROJECTS.length);
  const prev = () =>
    setActive((p) => (p - 1 + PROJECTS.length) % PROJECTS.length);

  const project = PROJECTS[active];

  return (
    <section id="projects" className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute -top-20 left-10 h-72 w-72 rounded-full bg-navy/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-72 w-72 rounded-full bg-gold/30 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="section-eyebrow">Selected Projects</span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-navy-900 md:text-6xl">
              Properties that
              <br />
              <span className="text-gradient-gold">orbit excellence.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous project"
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-navy/15 bg-space-deep/70 text-navy backdrop-blur-md transition-all hover:bg-gold/15 hover:border-gold/50 hover:text-gold-900"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next project"
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-navy/15 bg-space-deep/70 text-navy backdrop-blur-md transition-all hover:bg-gold/15 hover:border-gold/50 hover:text-gold-900"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Showcase */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Featured visual */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-navy/15 bg-space-mid shadow-[0_20px_50px_-20px_rgba(30,58,109,0.25)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.image}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${project.gradient}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/30 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Orbit overlay */}
              <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full border border-gold/20" />
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-gold/10" />

              <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.location}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.h3
                      key={project.name}
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="mt-2 font-display text-3xl font-bold md:text-5xl"
                    >
                      {project.name}
                    </motion.h3>
                  </AnimatePresence>
                </div>
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/90">
                  <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 backdrop-blur-md">
                    {project.year}
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 backdrop-blur-md">
                    {project.units}
                  </span>
                </div>
              </div>
            </div>

            {/* Indicator */}
            <div className="mt-5 flex items-center gap-1.5">
              {PROJECTS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === active
                      ? "w-10 bg-gold"
                      : "w-4 bg-navy/25 hover:bg-navy/45"
                  }`}
                  aria-label={`Go to project ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Side list */}
          <div className="lg:col-span-4">
            <div className="space-y-3">
              {PROJECTS.map((p, i) => (
                <button
                  key={p.name}
                  onClick={() => setActive(i)}
                  className={`group block w-full rounded-2xl border p-5 text-left transition-all duration-500 ${
                    i === active
                      ? "border-gold/50 bg-gradient-to-br from-gold/20 to-transparent shadow-[0_8px_24px_-12px_rgba(244,160,36,0.35)]"
                      : "border-navy/10 bg-space-deep/60 hover:border-navy/25 hover:bg-space-deep/90"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-navy/50">
                    <span>0{i + 1}</span>
                    <span>{p.category}</span>
                  </div>
                  <div className="mt-2 font-display text-lg font-semibold text-navy-900 md:text-xl">
                    {p.name}
                  </div>
                  <div className="mt-1 text-xs text-navy/60">{p.location}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
