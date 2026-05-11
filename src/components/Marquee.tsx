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
    <div className="relative overflow-hidden border-y border-navy/10 bg-[linear-gradient(90deg,#FDF9EE_0%,#FBF5E6_30%,#F4E9CB_50%,#FBF5E6_70%,#FDF9EE_100%)] py-6">
      {/* Soft gold halo behind the band so it doesn't read flat on cream */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-12 w-3/4 bg-gold/12 blur-3xl" />

      <div className="relative flex w-max marquee gap-12">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-6 font-display text-2xl font-medium text-navy/55 md:text-3xl"
          >
            <span>{item}</span>
            <Sparkles className="h-5 w-5 text-gold-900" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-space-deep to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-space-deep to-transparent" />
    </div>
  );
}
