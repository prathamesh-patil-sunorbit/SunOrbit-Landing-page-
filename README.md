# SunOrbit — Premium 3D Real Estate Landing Page

A futuristic, cinematic landing page for **SunOrbit**, a luxury real-estate
brand inspired by space, the solar system and intelligent architecture.

The Sun sits at the centre of the experience — surrounded by glowing orbital
rings, floating satellites, ambient cosmic dust and a faint skyline of
buildings. Everything is built as a single immersive landing page (no auth,
no dashboard) with a strong identity and cinematic motion.

## ✨ Features

- **Real-time 3D hero** built with React Three Fiber + custom GLSL shaders
  - Plasma-noise sun surface, additive corona and outer glow
  - 5 tilted orbital rings with traveling satellite particles
  - Ambient particle field (cosmic dust)
  - Floating futuristic skyline ring
  - Bloom · Vignette · Chromatic Aberration post-processing
  - Mouse-driven parallax camera
- **Smooth scrolling** via Lenis
- **GSAP ScrollTrigger** reveals
- **Framer Motion** micro-interactions and section transitions
- **Glassmorphism** cards, gold/navy accent system
- **Animated cinematic loader** with orbital rings + brand logo
- **Mobile-first responsive** layout (desktop, tablet, mobile)
- **Cinematic project carousel** with smooth crossfades
- **Animated wordmark** sweep in footer

## 🎨 Brand System

| Token       | Value     |
|-------------|-----------|
| Navy        | `#1E3A6D` |
| Gold/Orange | `#F4A024` |
| Off-white   | `#F8F8F8` |
| Space       | `#050816` |

Typography: **Syne** (display) + **Inter** (body)

## 🧱 Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS 3**
- **Three.js** + **@react-three/fiber** + **@react-three/drei**
- **@react-three/postprocessing** (Bloom, Vignette, Chromatic Aberration)
- **GSAP** + **ScrollTrigger**
- **Framer Motion**
- **Lenis** (smooth scroll)
- **Lucide React** (icons)
- **TypeScript**

## 🚀 Getting Started

```bash
# install dependencies
npm install

# run dev server
npm run dev

# build for production
npm run build
npm start
```

The site runs on **http://localhost:3000** by default.

## 🗂 Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with Inter + Syne fonts
│   ├── page.tsx         # Single landing page composition
│   ├── not-found.tsx    # 404 ("Lost in orbit")
│   └── globals.css      # Tailwind + custom design tokens
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── Marquee.tsx
    ├── About.tsx
    ├── Services.tsx
    ├── Projects.tsx
    ├── CTA.tsx
    ├── Footer.tsx
    ├── Loader.tsx
    ├── SmoothScroll.tsx
    ├── ScrollReveal.tsx
    └── three/
        ├── SolarScene.tsx   # Combines all 3D elements + post-fx
        ├── SunCore.tsx      # Shader-driven sun + corona + glow
        ├── OrbitRing.tsx    # Single ring with traveling satellite
        ├── Particles.tsx    # Ambient cosmic dust
        └── Buildings.tsx    # Floating skyline ring
```

## 📐 Sections

1. **Hero** — fullscreen 3D solar system + headline + CTAs + stats strip
2. **Marquee** — scrolling identity strip
3. **About** — parallax glass cards + brand stats
4. **Services** — 5 floating service cards with hover orbit accents
5. **Projects** — cinematic 3D-feeling property carousel
6. **CTA** — animated orbital invitation card with contact details
7. **Footer** — animated wordmark sweep + columns + glowing socials

## ⚙️ Performance Notes

- 3D scene renders only on the client (`dynamic` import, `ssr:false`)
- DPR clamped between 1–2
- `mipmapBlur` enabled for cheap, beautiful bloom
- Particle count, building count and post-fx are tunable in
  `src/components/three/SolarScene.tsx`
- `intensity="subtle"` prop on `<SolarScene />` reduces particle count
  and disables building skyline for low-power devices

---

© SunOrbit Real Estate · Building the future of real estate.
# SunOrbit-Landing-page-
# SunOrbit-Landing-page-
