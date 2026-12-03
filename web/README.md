# Branding Gate website

A rebuild of [brandinggate.com](https://www.brandinggate.com): Home, About, Projects (portfolio and case studies), and Career, sharing one dark, cinematic design system built around the logo's glass arch.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Routes: `/`, `/about`, `/portfolio`, `/portfolio/[slug]`, `/career`. All are statically generated.

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS v4 (tokens in `src/app/globals.css`)
- GSAP 3 with ScrollTrigger, Flip, SplitText; Lenis for smooth wheel scrolling

## Where things are

| Path | What |
| --- | --- |
| `src/lib/projects.ts` | Projects, case copy, stills, accents, grid spans, studio info and nav |
| `src/lib/site.ts` | Home and About copy, services, the client wall |
| `src/lib/careers.ts` | Open roles and their Google Form links |
| `src/components/Backdrop.tsx` | Site-wide CSS backdrop (Navy Haze; Stage Beams on `/portfolio`) and the shared pause state |
| `src/components/home/` | Hero with the client's static logo, services cards, case study stack, client marquee |
| `public/brand/logo-white.webp` | The client's white logo (Drive, "BG logo"), shown on the Home hero |
| `src/components/about/` | About hero |
| `src/components/career/` | Career hero and filterable job board |
| `src/components/PageTransition.tsx` | Route transitions (React `<ViewTransition>`), wrapped around every page |
| `src/components/hero/` | Portfolio hero: auto-playing image slider (`heroSlides` in `projects.ts`) behind the headline |
| `src/components/work/SitePreview.tsx` | Browser-frame preview for website projects (pieces with a `site`, filter "Websites") |
| `src/components/work/` | Filter bar, grid tiles, cursor chip, Flip expansion dialog |
| `src/components/case/` | Case hero, pinned story, before/after slider, gallery, film, next project |
| `src/components/ui/` | Device frames (LED panel, phone), line-mask text reveal |
| `public/work/` | Stills and muted loops extracted from Branding Gate's own footage |

## Adding a role or a post

- Role: add to `roles` in `src/lib/careers.ts` with its `team`, `title`, `summary` and `applyUrl`. Teams with no roles show a disabled filter.

## Adding a project

Add an entry to `projects` in `src/lib/projects.ts`.

- `kind: "case"` gets its own page.
- `kind: "piece"` opens in the expansion view only.
- Grid size is `span: { c, r }` in whole cells on a 12-column grid where each row is one column wide, so `{ c: 8, r: 5 }` is roughly 16:10.
- `frame` picks the presentation: `"screen"` for 16:9 footage, `"phone"` for vertical video, `"plain"` for renders and finished artwork.

## Motion and accessibility

- `prefers-reduced-motion: reduce` turns off Lenis, scrubbing and autoplay. Content stays fully visible and the before/after slider still works.
- Moving content (backdrop drift, the Projects slider, client marquee) has a pause control; the slider does not auto-play under reduced motion.
- The expansion view is a modal dialog: focus trap, `Esc` to close, arrow keys to step, and focus returns to the tile.

## GSAP and React DOM ownership

Under Cache Components, previously visited pages stay mounted (hidden) and React inserts new pages beside them. Two rules prevent DOM conflicts:

- The pinned hero section is wrapped in a React-owned `<div>`, because ScrollTrigger inserts a pin-spacer around the pinned element.
- `RevealText` takes plain strings rendered via `innerHTML`, because SplitText rewrites those text nodes.
