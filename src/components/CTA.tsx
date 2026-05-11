"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[32px] border border-gold/35 bg-gradient-to-br from-gold/10 via-space-mid to-space-deep p-10 shadow-[0_30px_80px_-30px_rgba(244,160,36,0.35)] md:p-20"
        >
          {/* Animated orbits in background */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-100">
            <div className="orbit-ring h-[120%] w-[120%] animate-spin-slow border-gold/35" />
            <div className="orbit-ring h-[90%] w-[90%] animate-spin-reverse border-gold/25" />
            <div className="orbit-ring h-[60%] w-[60%] animate-spin-slow border-navy/30" />
          </div>

          {/* Glowing core */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="h-72 w-72 rounded-full bg-gold/35 blur-[100px]" />
          </div>

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="section-eyebrow">Get in touch</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-navy-900 md:text-6xl">
                Let’s engineer your
                <br />
                <span className="text-gradient-gold">next landmark.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base text-navy/70 md:text-lg">
                Whether you’re developing a single residence or a city-scale
                masterplan, our orbit team is ready to translate vision into a
                living, intelligent reality.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="mailto:hello@sunorbit.com" className="btn-primary">
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#projects" className="btn-ghost">
                  View Portfolio
                </a>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  label: "Email",
                  value: "hello@sunorbit.com",
                  href: "mailto:hello@sunorbit.com",
                },
                {
                  label: "Headquarters",
                  value: "Burj Vista, Downtown Dubai",
                  href: "#",
                },
                {
                  label: "Phone",
                  value: "+971 4 555 0188",
                  href: "tel:+97145550188",
                },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="group flex items-center justify-between rounded-2xl border border-navy/12 bg-space-deep/70 p-5 backdrop-blur-md transition-all hover:border-gold/50 hover:bg-gold/10"
                >
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-gold-900">
                      {c.label}
                    </div>
                    <div className="mt-1 font-display text-lg text-navy-900 md:text-xl">
                      {c.value}
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-navy/45 transition-all group-hover:text-gold-900 group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
