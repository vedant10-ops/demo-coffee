# Drift Coffee Roasters (Demo Website)

A premium, multi-page demo website built for Vector Growth Labs to showcase
to prospective food & beverage / specialty retail clients.

**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS v4 + Lucide icons

## What's included

- **Home** (`/`) — hero with a hand-logged "Roast Curve" chart (signature
  element), a four-stage "Farm to Cup" sourcing chain, featured beans,
  testimonial, and CTA.
- **Beans** (`/menu`) — full product menu grouped by single-origin, blends,
  and decaf.
- **Origins** (`/origins`) — sourcing story, founder background, stats, team.
- **Journal** (`/journal`) — blog index with a featured post + grid.
- **Sample journal post** (`/journal/reading-a-roast-curve`) — full article
  template with related posts.
- **Visit** (`/visit`) — café hours, roast-day schedule, and a wholesale /
  café inquiry form (front-end only, clearly marked as a demo).

## Design notes

- Palette: near-black roaster-steel base, unbleached paper cream, medium-
  roast amber, washed-process sage, deep moss — distinct from a warm/coastal
  direction, leaning industrial and precise instead.
- Typography: tight geometric display paired with a humanist sans body and
  a monospace utility face for roast data (origin, process, temperature) —
  reads like an actual roaster's logbook.
- All imagery is built with lightweight CSS/SVG placeholder art
  (`components/RoastArt.tsx`) instead of external photos, so the site has
  zero external image dependencies and will never show broken images —
  swap in real client photography before going live.

## Running locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Building for production

```bash
npm run build
npm run start
```

## Deploying

This is a standard Next.js app — deploys cleanly to Vercel, Netlify, or any
Node hosting.

## Swapping in a real client

1. Replace copy in `app/page.tsx`, `app/menu/page.tsx`, `app/origins/page.tsx`,
   and `lib/posts.ts` with the client's actual business details.
2. Replace `components/RoastArt.tsx` usages with real photography via
   `next/image` once you have client-approved images and an allowed image
   host configured in `next.config.ts`.
3. Update brand colors in `app/globals.css` under `@theme inline`.
4. Wire the `/visit` form to a real backend (email, CRM, or a forms
   provider) before sending to a live client.
