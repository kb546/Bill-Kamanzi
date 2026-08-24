# Bill Kamanzi — Portfolio

Personal portfolio site for [www.bilkamanzi.com](https://www.bilkamanzi.com). A single-page
scroll experience plus statically generated case-study pages for each project.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (webpack), then `next-sitemap` via `postbuild` |
| `npm start` | Serve the production build |
| `npm run lint` | Next.js ESLint |

Requires Node 18+.

## Project structure

```
app/
  layout.tsx              Root layout — fonts, metadata, JSON-LD, analytics, theme script
  page.tsx                Homepage composition
  globals.css             Design tokens (CSS custom properties) + Tailwind layers
  error.tsx               500 boundary
  not-found.tsx           404
  fonts/                  Self-hosted Satoshi + General Sans (woff2)
  projects/[slug]/
    page.tsx              Project case study — SSG via generateStaticParams
    not-found.tsx         Per-project 404

components/
  layout/                 Header, Footer
  sections/               Hero, Projects, About, Contact, ExperienceTimeline,
                          ProjectHero, ProjectOverview, ProjectResults, ProjectGallery
  ui/                     Button, ProjectCard, TextReveal, AnimateOnScroll,
                          ThemeToggle, BackToTop

lib/
  data/projectsReal.ts    Project type + all project content (the main content store)
  data/about.ts           Timeline, education, contact links
  hooks/useReducedMotion.ts
```

## Content model

Nearly all site content lives in [`lib/data/projectsReal.ts`](lib/data/projectsReal.ts).

Each entry implements the `Project` interface — overview, role, challenges/solutions,
results, technologies, links, gallery images, and per-page SEO metadata. Adding an object
to the `projects` array is all that's needed to produce a new case study: the homepage grid,
the `/projects/[slug]` page, its metadata, and its sitemap entry are all derived from it.

Helpers: `getProjectBySlug`, `getAllProjects`, `getProjectsByCategory`, `getFeaturedProjects`.

Bio, work timeline, and social links live in [`lib/data/about.ts`](lib/data/about.ts).

## Design system

Colors are CSS custom properties defined in [`app/globals.css`](app/globals.css) — one set on
`:root`, one on `:root.dark` — and surfaced to Tailwind as semantic tokens in
[`tailwind.config.ts`](tailwind.config.ts):

| Token | Usage |
| --- | --- |
| `bg`, `bg-surface`, `bg-hover` | Backgrounds |
| `border`, `border-strong` | Borders |
| `accent`, `accent-hover`, `accent-muted`, `accent-section` | Accent (`#3c71ec`) |
| `text-primary`, `text-secondary`, `text-muted` | Text |

Always use these tokens rather than hard-coded colors, so both themes stay correct.

**Typography** — Satoshi for body (`font-sans`), General Sans for display (`font-display`).
Custom scale: `text-hero`, `text-hero-sm`, `text-section`, `text-section-sm`, `text-body-lg`.

**Signature treatment** — `.clip-corner` / `.clip-corner-sm` utilities apply diagonal cut
corners via `clip-path`.

**Theming** — class-based dark mode. An inline script in `layout.tsx` reads `localStorage`
(falling back to `prefers-color-scheme`) before paint to avoid a flash; `ThemeToggle` writes
back to it.

## Motion

Three primitives, all of which degrade gracefully under `prefers-reduced-motion`:

- **`TextReveal`** — headline animation with `chars`, `words`, and `scramble` modes, plus
  per-word highlighting.
- **`AnimateOnScroll`** — fade-and-rise wrapper driven by `useInView`.
- **`ExperienceTimeline`** — scroll-linked spring-animated progress line with alternating
  cards; nodes light up as the line passes them.

`ProjectResults` also counts its metrics up when scrolled into view.

## SEO

- Per-page `generateMetadata` with canonical URLs, Open Graph, and Twitter cards.
- JSON-LD `ProfilePage` / `Person` schema in the root layout.
- `next-sitemap` runs on `postbuild`, writing `sitemap.xml` and `robots.txt` into `public/`.
  Priorities are set in [`next-sitemap.config.js`](next-sitemap.config.js) — homepage `1.0`,
  flagship projects `0.8`, everything else `0.6`.
- Apex → `www` redirect configured in [`next.config.js`](next.config.js).

## Accessibility

Skip-to-content link, semantic landmarks, ARIA labels on icon-only controls, visible
focus rings, keyboard-navigable gallery lightbox (arrows + escape), and a global
`prefers-reduced-motion` fallback.

## Deployment

Deployed on Vercel from `main`; no additional configuration required.

`SITE_URL` may be set to override the sitemap base URL (defaults to
`https://www.bilkamanzi.com`).

## License

MIT.
