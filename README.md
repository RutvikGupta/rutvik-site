# rutvik.dev

Personal site for Rutvik Gupta — Next.js 14 + Tailwind, minimal dark design.

**Live:** https://kivtur.vercel.app

## Dev

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deploy

Hosted on Vercel. Pushes to `main` auto-deploy via the Vercel GitHub integration.

## Structure

```
app/
├── layout.tsx                              # Root: fonts, js flag, reveal observer
├── page.tsx                                # Home: intro, work, contact
├── globals.css                             # Tokens, type, motion, preview frames
└── projects/
    └── dad-bot/
        └── page.tsx                        # Dad Bot case study

components/
├── header.tsx                              # Name + text nav
├── journey-item.tsx                        # One work entry: text + preview
├── disclosure.tsx                          # Animated "read more" toggle
├── preview-player.tsx                      # Pauses preview animations off-screen
├── reveal.tsx                              # Shared IntersectionObserver reveal
└── previews/                               # One animated SVG per journey entry
    ├── anim.ts                             # Eased SMIL helper
    ├── fathom-preview.tsx
    ├── lyra-preview.tsx
    ├── whatsapp-preview.tsx
    ├── smarts-preview.tsx
    ├── draftkings-preview.tsx
    ├── td-preview.tsx
    └── utsc-preview.tsx

lib/
└── content.ts                              # Journey entries + per-entry accents
```

## Design — minimal

- **Palette:** near-black `#070709`, off-white text at a few opacities, one
  accent per entry (a dot in the meta line and the preview's own colors).
- **Typography:** Aspekta (display + body), Instrument Serif italic accents in
  the headline, JetBrains Mono for small labels and stacks.
- **Motion:** one easing curve (`--ease-out`, expo-out) everywhere. Headline
  lines rise out of a mask on load; sections fade up once on scroll (desktop
  only, via a single shared observer); hover underlines draw in. Preview SVGs
  use eased splines, start mid-loop, and pause when off-screen. Everything
  respects `prefers-reduced-motion`.

See `design-directions.md` for earlier design research.
