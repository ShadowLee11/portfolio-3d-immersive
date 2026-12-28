# A D M Tanim Tasnam — 3D Immersive Portfolio

An original, immersive 3D portfolio for **A D M Tanim Tasnam**, a Seoul-based
Full-Stack & AI Engineer. Built with Next.js, TypeScript, Three.js and GSAP.

**Live demo:** https://portfolio-3d-immersive.vercel.app

![Desktop — 1440×900](docs/screenshots/desktop.png)
![Mobile — 390×844](docs/screenshots/mobile.png)

## Highlights

- **Original Three.js hero scene** — floating wireframe "tech orbs" with orbiting
  rings, a torus knot, an icosahedron core and a 900-point particle field,
  driven by mouse parallax and scroll. Reduced-motion users get a static frame.
- **GSAP scroll choreography** (free GSAP core + ScrollTrigger only) with
  `prefers-reduced-motion` support throughout.
- **18 real, public projects** with category filters and live search — every
  card links to its GitHub repository under
  [ShadowLee11](https://github.com/ShadowLee11). No invented clients,
  testimonials, pricing or stats.
- Responsive and accessible: skip link, focus-visible states, aria-pressed
  filters, live result count, semantic landmarks.

## Sections

Hero (3D scene + portrait) · About · What I Do · Work (3 flagships + all 18
projects) · Techstack · Contact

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

Inspired by the idea of an immersive 3D portfolio, as popularised by
[MoncyDev/Portfolio-Website](https://github.com/MoncyDev/Portfolio-Website).
That project's license is for learning/inspiration only, so this site is an
**original implementation** — no code, design, assets or copy were cloned or
replicated, and no GSAP Club/trial plugins are used. Credit to MoncyDev for
the inspiration.

## Tech

Next.js 15 · React 19 · TypeScript · Three.js · GSAP · Vercel
