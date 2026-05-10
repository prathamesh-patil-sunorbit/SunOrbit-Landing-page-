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
          className="relative overflow-hidden rounded-[32px] border border-gold/20 bg-gradient-to-br from-navy/50 via-space to-space p-10 md:p-20"
        >
          {/* Animated orbits in background */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-70">
            <div className="orbit-ring h-[120%] w-[120%] animate-spin-slow border-gold/15" />
            <div className="orbit-ring h-[90%] w-[90%] animate-spin-reverse border-gold/10" />
            <div className="orbit-ring h-[60%] w-[60%] animate-spin-slow border-navy/40" />
          </div>

          {/* Glowing core */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="h-72 w-72 rounded-full bg-gold/20 blur-[100px]" />
          </div>

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="section-eyebrow">Get in touch</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                Let’s engineer your
                <br />
                <span className="text-gradient-gold">next landmark.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base text-white/65 md:text-lg">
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
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-all hover:border-gold/40 hover:bg-gold/5"
                >
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
                      {c.label}
                    </div>
                    <div className="mt-1 font-display text-lg text-offwhite md:text-xl">
                      {c.value}
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-white/30 transition-all group-hover:text-gold group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
