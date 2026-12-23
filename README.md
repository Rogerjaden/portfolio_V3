# Roger Jaden — Portfolio V3

Minimalist monochrome editorial portfolio built in React + Vite + Tailwind CSS + Framer Motion + Lenis, faithfully reproducing the layout, physics, hover curtains, modals, vinyl player, and floating assistant from the reverse-engineered reference while using Roger Jaden's content and assets from `portfolioV1`.

## Local Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Features Included

- **Hero**: Sticky scroll-driven black curtain wipe with live color inversion, live 24-hour clock, interactive draggable spring-tethered physics letters (`ROGER`), scramble-text last name (`JADEN`), infinite tech marquee, and scroll-linked word-by-word reveal statements.
- **Navigation & Atmosphere**: Animated 12fps canvas film grain overlay, Lenis smooth scrolling, subtle floating background code snippets, and right-side magnetic indicator nav with automatic light/dark contrast inversion.
- **Vinyl Audio Player**: Top-right spinning vinyl disc playing `/music/portfolio-track.mp3` with click toggle and hover preview.
- **Interactive Drawers & Modals**: Scroll-progress Experience timeline with full-screen `clipPath` drawer, split-screen Education modal, full-bleed hover-curtain Projects with View More toggle and horizontal wipe modal, interactive Certifications grid with dark modal, and 3-second liquid-wave hover-to-preview Resume modal.
- **Live Coding Stats**: Animated LeetCode SVG progress rings + GitHub stats grid with live API fetching and graceful fallbacks.
- **Blog Routes**: Full `/blog` tag-filterable archive and `/blog/:slug` reader plus custom `404` page.
- **Rogyy Floating Assistant + Voice**: Floating ghost chat widget with streaming markdown responses, built-in portfolio knowledge base, optional Render backend API, and optional ElevenLabs TTS (with Web Speech API fallback).

## Deploying on Render

A `render.yaml` Blueprint is included for deploying both the static site (`dist/`) and the optional `server/` Express API (cached GitHub stats, LeetCode proxy, and ElevenLabs `/api/tts` proxy).
