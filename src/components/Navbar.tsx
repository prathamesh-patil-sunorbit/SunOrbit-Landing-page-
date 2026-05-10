"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 backdrop-blur-2xl bg-space/60 border-b border-white/5"
            : "py-5 bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="group flex items-center gap-3">
            <div className="relative h-10 w-10 md:h-12 md:w-12">
              <div className="absolute inset-0 rounded-full bg-gold/20 blur-xl group-hover:bg-gold/40 transition-all duration-500" />
              <Image
                src="/sunorbit-logo.png"
                alt="SunOrbit"
                fill
                className="object-contain relative z-10 drop-shadow-[0_0_12px_rgba(244,160,36,0.5)]"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg md:text-xl tracking-wide">
                <span className="text-gold">Sun</span>
                <span className="text-offwhite">Orbit</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mt-0.5 hidden md:block">
                Real Estate
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1 glass rounded-full px-2 py-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative px-4 py-2 text-sm text-white/75 hover:text-gold transition-colors duration-300 rounded-full group"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute inset-0 rounded-full bg-gold/0 group-hover:bg-gold/10 transition-colors duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex btn-primary !py-2.5 !px-5 text-sm"
          >
            Get Started
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden p-2 text-offwhite"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden bg-space-deep/95 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between px-5 py-5 border-b border-white/5">
              <Link
                href="#home"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3"
              >
                <div className="relative h-10 w-10">
                  <Image
                    src="/sunorbit-logo.png"
                    alt="SunOrbit"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="font-display font-bold text-lg">
                  <span className="text-gold">Sun</span>
                  <span className="text-offwhite">Orbit</span>
                </span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="p-2"
                aria-label="Close menu"
              >
                <X className="h-6 w-6 text-offwhite" />
              </button>
            </div>

            <ul className="px-5 py-8 space-y-2">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 px-4 rounded-2xl text-2xl font-display text-offwhite hover:text-gold hover:bg-white/5 transition-colors"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="px-5 mt-4">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
