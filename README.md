# A D M Tanim Tasnam — 3D Immersive Portfolio

An original, immersive 3D portfolio for **A D M Tanim Tasnam**, a Seoul-based
Full-Stack & AI Engineer. Built with Next.js, TypeScript, Three.js and GSAP.

**Live demo:** https://portfolio-3d-immersive.vercel.app

![Desktop — 1440×900](docs/screenshots/desktop.png)
![Mobile — 390×844](docs/screenshots/mobile.png)

## Highlights

- **Loading screen** — name-letter reveal with a progress counter and bar,
  sliding away into the hero (skipped for reduced-motion users).
- **Original 3D character** — a low-poly avatar built entirely from Three.js
  primitives (no external models or images): waving arm, idle bob, glowing
  headphones, orbiting shapes and mouse parallax.
- **What I Do desk scene** — a second primitives-only scene: the character
  seated at a desk, typing at a monitor with glowing code bars, chair, lamp,
  mug and plant.
- **Career & experience timeline** with a scroll-scrubbed progress line.
- **My Work** — all **18 real, public projects** as a numbered list with
  hover wash, category filters and live search; every row links to its
  GitHub repository under [ShadowLee11](https://github.com/ShadowLee11).
  No invented clients, testimonials, pricing or stats.
- **My Techstack** — 14 floating, labelled, colourful spheres in Three.js.
- **GSAP scroll choreography** (free GSAP core + ScrollTrigger only) with
  `prefers-reduced-motion` support throughout; canvases pause off-screen.
- Responsive and accessible: skip link, focus-visible states, aria-pressed
  filters, live result count, semantic landmarks, labelled canvases.

## Sections

Loading screen · Hero (3D character) · About Me · What I Do (desk scene) ·
Career & Experience timeline · My Work (18 projects) · My Techstack
(floating spheres) · Contact

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm test
npm run build
```

## Inspiration & credit

Layout and motion are inspired by the immersive 3D portfolio format
popularised by [MoncyDev/Portfolio-Website](https://github.com/MoncyDev/Portfolio-Website).
That project's license is for learning/inspiration only (no replication or
reposting), so this site is an **original implementation** — every line of
code, the character, the desk scene, the spheres and all copy were written
from scratch; no code, design assets, avatar or text were copied, and no
GSAP Club/trial plugins are used. Credit to MoncyDev for the inspiration.

## Tech

Next.js 15 · React 19 · TypeScript · Three.js · GSAP · Vercel
