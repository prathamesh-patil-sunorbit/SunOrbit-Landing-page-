"use client";

import { Sparkles } from "lucide-react";

const ITEMS = [
  "Premium Architecture",
  "Smart Living",
  "Energy Intelligence",
  "Connected Spaces",
  "Sustainable Cities",
  "Luxury Hospitality",
  "AI-Powered Concierge",
  "Iconic Skylines",
];

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-gradient-to-r from-space via-space-mid to-space py-6">
      <div className="flex w-max marquee gap-12">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-6 font-display text-2xl font-medium text-white/30 md:text-3xl"
          >
            <span>{item}</span>
            <Sparkles className="h-5 w-5 text-gold/70" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-space to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-space to-transparent" />
    </div>
  );
}
