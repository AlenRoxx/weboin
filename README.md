# Vertex — Premium Design Agency Homepage

A portfolio-grade, Awwwards-style homepage for a fictional digital design agency, built to showcase advanced frontend engineering: real-time WebGL, choreographed motion design, and a production-ready Next.js architecture.

![Next.js](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-19-61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38BDF8)

## Overview

Vertex is a fully custom, dark-themed agency landing page covering Hero, Services, Portfolio, and Contact — elevated with a React Three Fiber 3D scene, Framer Motion choreography, Lenis smooth scrolling, glassmorphism, and an accessible, performant component architecture. No site templates were used; every component is hand-built.

## Features

- **3D Hero scene** — mouse-reactive distorted glass icosahedron rendered with React Three Fiber + Drei, lazy-loaded client-side with a graceful gradient-orb fallback during load and for `prefers-reduced-motion`.
- **Glass floating navbar** — scroll-aware blur, animated active-link pill (via `layoutId`), and a full-screen animated mobile menu.
- **Cinematic hero** — staggered word-reveal headline, animated stat counters, infinite client-logo marquee, parallax mouse tracking, and a bouncing scroll indicator.
- **Service cards** — 3D tilt-on-hover, glare highlight, gradient borders, and a CSS grid-rows accordion that reveals feature tags on hover.
- **Portfolio grid** — magnetic hover buttons, image zoom, gradient overlays, and tilt interaction across six real project case studies.
- **Contact form** — floating-label inputs, inline validation, animated error states, a loading button, and a success confirmation animation — no external form library.
- **Ambient backgrounds** — animated aurora gradients, an animated grid, SVG noise texture, and a lightweight canvas particle field, all respecting `prefers-reduced-motion`.
- **Custom cursor & scroll progress bar**, both desktop-only and motion-safe.
- **Full SEO** — Open Graph, Twitter cards, JSON-LD structured data, `robots.ts`, and `sitemap.ts`.
- **Accessibility** — semantic landmarks, keyboard-navigable menus, `aria-live` form errors, visible focus states, and global reduced-motion handling.

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 (CSS-first theme, no config file) |
| Motion | Framer Motion |
| 3D | React Three Fiber + Drei + Three.js |
| Smooth scroll | Lenis |
| Icons | lucide-react + hand-built brand-icon SVGs |
| UI primitives | Custom shadcn-style components (`class-variance-authority`, Radix Label/Slot) |
| Images | `next/image` with Unsplash remote source |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Folder Structure

```
app/                   App Router entry: layout, page, globals.css, robots/sitemap
components/
  background/           Aurora, grid, noise, particle-field, combined SiteBackground
  common/                Reusable UI behavior: TiltCard, MagneticWrap, TextReveal,
                         SectionHeading, AnimatedCounter, FloatingField, CustomCursor,
                         ScrollProgress
  icons/                 Hand-built brand SVG icons (lucide-react ships no brand icons)
  layout/                Navbar, MobileMenu, Footer
  providers/             Lenis SmoothScrollProvider
  sections/              Hero, Services, Portfolio, Contact
  three/                 R3F Canvas scene, floating object, dynamic loader
  ui/                    Button, Input, Textarea, Label primitives
constants/              Site metadata (name, tagline, SEO)
data/                   Services, portfolio, stats, nav/social — rendered via map()
hooks/                  useMediaQuery, useMousePosition, useActiveSection
lib/                    cn() class merge helper, Lenis instance accessor
types/                  Shared TypeScript interfaces
```

## Deployment

Optimized for [Vercel](https://vercel.com):

```bash
npx vercel
```

Or connect the repository in the Vercel dashboard — zero extra configuration required. Update `constants/site.ts` with your production URL before deploying so Open Graph/Twitter metadata and `sitemap.ts` resolve correctly.

## Performance Notes

- The R3F scene is dynamically imported with `ssr: false` and excluded entirely for `prefers-reduced-motion`, keeping it off the critical path.
- All decorative motion (cursor, particles, aurora) is skipped under `prefers-reduced-motion`, both via a React hook and a CSS media query fallback in `globals.css`.
- Images are served through `next/image` (AVIF/WebP, responsive `sizes`).
- `next/font` self-hosts and subsets Geist and Space Grotesk, avoiding render-blocking font requests.
- Canvas particle field is capped at a low device-pixel ratio and a fixed particle count to stay GPU/CPU-light.

## Future Improvements

- Wire the contact form to a real email/CRM endpoint (e.g. Resend, Formspree, or a Route Handler).
- Add a CMS-backed portfolio (Sanity/Contentful) instead of the static `data/portfolio.ts` source.
- Add per-project case study pages with shared-element transitions from the portfolio grid.
- Add automated visual regression and accessibility tests (Playwright + axe-core).
