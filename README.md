# MakeHealthHuman® — Interactive Hero

A modern, interactive hero section for the **MakeHealthHuman** premium health
ecosystem, built with **React 19**, **Tailwind CSS v4**, and **Framer Motion
(`motion/react`)**.

> _"Premium organ support. Made human."_ — Science-backed herbal formulations
> with pharmaceutical-grade transparency.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## What's inside

| Area | Detail |
| --- | --- |
| **Fonts** | Inter (Google Fonts), wired into Tailwind via `--font-sans` in `@theme`. |
| **Typewriter headline** | Custom `useTypewriter(text, speed, startDelay)` hook returning `{ displayed, done }`, with a gold blinking cursor (`@keyframes blink` / `.animate-blink`). |
| **Background video** | Full-bleed CloudFront footage with **native desktop mouse-scrubbing** (delta-based `currentTime` seeking, clamped to duration, `seeked`-driven frame chasing) and **mobile autoplay** fallback below `1024px`. |
| **Interactive navbar** | Spinning Gold Medallion mark + `MakeHealthHuman®` wordmark, comma-divided links, animated hamburger → "X", and a full-screen blurred mobile overlay. |
| **Service pills** | Multi-select `motion.button` pills with spring-animated `lucide-react` check icons and a contingent status banner ("Ready to inquire about…"). |

## Brand identity

Implements the **MakeHealthHuman Brand Identity Guide v1.0**:

- **Palette** — Deep Forest Green `#2D5016`, Amber/Gold `#C9942A`, Charcoal
  `#2C2C2C`, Cream `#FAF6EE`, Living Leaf `#4A7A28`, Pale Mint `#F2F7EE`.
- **The Gold Medallion** — the molten-gold human figure in a rounded organic
  medallion, rebuilt as an SVG (`src/components/GoldMedallion.jsx`) with the
  slow coin-like spin the brand currently uses (`.animate-medallion`).
- **Voice** — precise, warm, clinically grounded; FDA-safe language only.

## Project structure

```
index.html
src/
  main.jsx
  index.css                 # Inter import, @theme tokens, keyframes
  App.jsx                   # hero, hooks, navbar, pills
  components/
    GoldMedallion.jsx       # spinning gold medallion logo
public/
  medallion.svg             # favicon
```
