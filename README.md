# Portfolio — Next.js + TypeScript + Tailwind

A dark, technical-minimalist developer portfolio built from your Stitch design
and `DESIGN.md` design system.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS, themed entirely from `tailwind.config.ts` (colors, spacing,
  radii, and the type scale come straight from `DESIGN.md`)
- No extra UI libraries — small, dependency-light components

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/
  layout.tsx       Root layout: fonts, metadata, no-flash theme script
  page.tsx          Assembles the page from section components
  globals.css       Tailwind layers + small custom utilities (pulse, reveal)
components/
  Navbar.tsx        Sticky nav + theme toggle
  Hero.tsx          Intro section
  Experience.tsx    Work history list (data-driven)
  Skills.tsx        Skill category cards (data-driven)
  Projects.tsx      Project grid (data-driven)
  CTA.tsx           "Get in touch" section
  Footer.tsx        Social links
  ThemeToggle.tsx   Dark/light class toggle, persisted to localStorage
  RevealOnScroll.tsx  Scroll-triggered fade/slide-in wrapper
  ImagePlaceholder.tsx  Shows a dashed placeholder until a real image is set
  Icon.tsx          Thin wrapper around the Material Symbols icon font
data/
  profile.ts        ALL site content lives here — edit this file to change
                     copy, add/remove experience entries, skills, or projects
lib/
  types.ts          Shared TypeScript types for the content above
```

## How to make changes

- **Text/content** (name, role, experience, skills, projects, email, socials):
  edit `data/profile.ts` only. Components just render whatever is in there.
- **Colors, spacing, type scale, radii**: edit `tailwind.config.ts`. Every
  value traces back to `DESIGN.md`.
- **Images**: drop files into `public/images/` and set the `image`/`avatar`
  path in `data/profile.ts` (e.g. `image: "/images/ask-disha.png"`). Until
  you do, a dashed placeholder box renders in that slot so the layout stays
  intact.
- **Resume/CV download**: drop your PDF at `public/resume.pdf` (the Hero
  "Download CV" button already links there).
- **Sections**: add or remove a section by editing `app/page.tsx` — each
  section is a self-contained component.

## Notes

- The theme toggle persists to `localStorage` and applies before paint via an
  inline script in `app/layout.tsx`, so there's no flash of the wrong theme.
  Note the source design only defines one color set (dark), so the toggle
  currently just swaps the icon — wire up light-mode token values in
  `tailwind.config.ts` if you want it to actually change the palette.
- Material Symbols and the Geist/Inter/JetBrains Mono fonts are loaded via
  `<link>` tags in `app/layout.tsx` (matching how the original design loaded
  them), not `next/font`, since Geist isn't available through `next/font/google`.
