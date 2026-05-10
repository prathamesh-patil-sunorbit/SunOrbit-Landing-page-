"use client";

import Image from "next/image";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Real Estate", href: "#services" },
      { label: "Property Mgmt", href: "#services" },
      { label: "Smart Infra", href: "#services" },
      { label: "Construction Tech", href: "#services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Press", href: "#" },
      { label: "Insights", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Investors", href: "#" },
    ],
  },
];

const SOCIALS = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-space-deep">
      {/* Decorative orbits */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 flex justify-center opacity-50">
        <div className="orbit-ring h-[420px] w-[1200px] rounded-[100%] border-gold/15" />
        <div className="orbit-ring h-[320px] w-[1000px] rounded-[100%] border-gold/10" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
        <div className="h-32 w-[600px] rounded-full bg-gold/15 blur-[80px]" />
      </div>

      {/* Big logo sweep */}
      <div className="relative mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <a href="#home" className="group flex items-center gap-3">
              <div className="relative h-12 w-12">
                <div className="absolute inset-0 rounded-full bg-gold/20 blur-xl group-hover:bg-gold/40 transition-all duration-500" />
                <Image
                  src="/sunorbit-logo.png"
                  alt="SunOrbit"
                  fill
                  className="object-contain relative z-10 drop-shadow-[0_0_12px_rgba(244,160,36,0.5)]"
                />
              </div>
              <span className="font-display font-bold text-2xl tracking-wide">
                <span className="text-gold">Sun</span>
                <span className="text-offwhite">Orbit</span>
              </span>
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
              Building the future of real estate — one orbit at a time. Premium
              living, intelligent design, global vision.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-all hover:border-gold/50 hover:bg-gold/10"
                >
                  <span className="absolute inset-0 rounded-full bg-gold/0 group-hover:bg-gold/15 blur-md transition-all duration-500" />
                  <s.icon className="relative h-4 w-4 text-white/70 transition-colors group-hover:text-gold" />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
                  {col.title}
                </div>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-gold"
                      >
                        <span className="h-px w-3 bg-white/20 transition-all group-hover:w-5 group-hover:bg-gold" />
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Sweep wordmark */}
        <div className="relative mt-20 overflow-hidden">
          <motion.div
            initial={{ x: "-10%", opacity: 0 }}
            whileInView={{ x: "0%", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[18vw] font-extrabold leading-none tracking-tight text-transparent"
            style={{
              WebkitTextStroke: "1px rgba(244,160,36,0.35)",
            }}
          >
            SUNORBIT
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-space-deep via-space-deep/60 to-transparent" />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 py-8 text-xs text-white/45 md:flex-row">
          <div>
            © {new Date().getFullYear()} SunOrbit Real Estate. All rights
            reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gold transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
