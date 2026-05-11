import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1E3A6D",
          50: "#E8EEF8",
          100: "#C6D5EC",
          500: "#1E3A6D",
          900: "#0B1A36",
        },
        gold: {
          DEFAULT: "#F4A024",
          50: "#FEF6E7",
          100: "#FDE8C2",
          500: "#F4A024",
          900: "#7A4F0E",
        },
        // "space" now means SunOrbit daylight surfaces (warm ivory/champagne).
        // Class names are kept (bg-space, bg-space-deep, bg-space-mid) so the
        // whole site re-themes via tokens — no class renames needed.
        space: {
          DEFAULT: "#FBF5E6",
          deep: "#FDF9EE",
          mid: "#F4E9CB",
        },
        // "offwhite" now points at the deep navy ink so existing
        // text-offwhite usages become high-contrast text on the cream bg.
        offwhite: "#0B1A36",
        // New explicit ink scale derived from the navy brand color for
        // borders / secondary text on the light surface.
        ink: {
          DEFAULT: "#0B1A36",
          500: "#1E3A6D",
          400: "#3A4A6E",
          300: "#5B6B8C",
          200: "#94A1BC",
          100: "#C3CEE2",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 30s linear infinite",
        "spin-reverse": "spin-reverse 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "gradient-x": "gradient-x 8s ease infinite",
      },
      keyframes: {
        "spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": {
            boxShadow:
              "0 0 30px rgba(244, 160, 36, 0.5), 0 0 60px rgba(244, 160, 36, 0.3)",
          },
          "50%": {
            boxShadow:
              "0 0 50px rgba(244, 160, 36, 0.85), 0 0 110px rgba(244, 160, 36, 0.5)",
          },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "gradient-x": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
