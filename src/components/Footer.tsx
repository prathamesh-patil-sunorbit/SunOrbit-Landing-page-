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
    <footer className="relative overflow-hidden border-t border-navy/10 bg-space-mid">
      {/* Decorative orbits */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 flex justify-center opacity-100">
        <div className="orbit-ring h-[420px] w-[1200px] rounded-[100%] border-gold/30" />
        <div className="orbit-ring h-[320px] w-[1000px] rounded-[100%] border-gold/20" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
        <div className="h-32 w-[600px] rounded-full bg-gold/30 blur-[80px]" />
      </div>

      {/* Big logo sweep */}
      <div className="relative mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <a href="#home" className="group relative inline-flex items-center">
              <div className="absolute -inset-4 rounded-full bg-gold/15 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <Image
                src="/sunorbit-logo.png"
                alt="SunOrbit"
                width={260}
                height={84}
                className="relative z-10 h-14 md:h-16 w-auto object-contain drop-shadow-[0_0_16px_rgba(244,160,36,0.45)]"
              />
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-navy/70">
              Building the future of real estate — one orbit at a time. Premium
              living, intelligent design, global vision.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-space-deep/70 transition-all hover:border-gold/50 hover:bg-gold/15"
                >
                  <span className="absolute inset-0 rounded-full bg-gold/0 group-hover:bg-gold/20 blur-md transition-all duration-500" />
                  <s.icon className="relative h-4 w-4 text-navy/75 transition-colors group-hover:text-gold-900" />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold-900">
                  {col.title}
                </div>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="group inline-flex items-center gap-2 text-sm text-navy/70 transition-colors hover:text-gold-900"
                      >
                        <span className="h-px w-3 bg-navy/30 transition-all group-hover:w-5 group-hover:bg-gold" />
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Sweep wordmark — SVG auto-scales to container width so the
            full word is always visible regardless of viewport size. */}
        <div className="relative mt-20 w-full">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <svg
              viewBox="0 0 1200 220"
              preserveAspectRatio="xMidYMid meet"
              className="block w-full h-auto"
              aria-hidden
            >
              <defs>
                <linearGradient id="sweepFill" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="rgba(244,160,36,0)" />
                  <stop offset="50%" stopColor="rgba(244,160,36,0.55)" />
                  <stop offset="100%" stopColor="rgba(244,160,36,0)" />
                  <animate
                    attributeName="x1"
                    values="-1;1"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="x2"
                    values="0;2"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                </linearGradient>
              </defs>
              {/* Outline stroke layer — textLength forces the word to
                  exactly fit the available width, no matter the font. */}
              <text
                x="600"
                y="170"
                textAnchor="middle"
                textLength="1140"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="var(--font-syne), system-ui, sans-serif"
                fontWeight="800"
                fontSize="190"
                fill="none"
                stroke="rgba(244,160,36,0.45)"
                strokeWidth="1.4"
              >
                SUNORBIT
              </text>
              {/* Animated gold sweep on top */}
              <text
                x="600"
                y="170"
                textAnchor="middle"
                textLength="1140"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="var(--font-syne), system-ui, sans-serif"
                fontWeight="800"
                fontSize="190"
                fill="url(#sweepFill)"
              >
                SUNORBIT
              </text>
            </svg>
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-space-mid via-space-mid/60 to-transparent" />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-navy/10 py-8 text-xs text-navy/55 md:flex-row">
          <div>
            © {new Date().getFullYear()} SunOrbit Real Estate. All rights
            reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gold-900 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-gold-900 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-gold-900 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
