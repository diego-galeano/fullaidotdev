# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**fullai.dev** - Profile site of Diego Galeano, Product-Minded Full-Stack & AI Engineer, with a clean, restrained technical craft aesthetic. Copy is first person singular ("I", not "we").

**Domain**: fullai.dev
**Headline**: "From problem to production." / "Del problema a producción."
**Design Philosophy**: Restrained graphite dark theme (`#0b0d11`) with subtle mint-teal accents (`#3dd6b5` grounded in the logo palette), crisp hairline borders, `IBM Plex Sans` for readable prose, and `JetBrains Mono` for technical metadata and architecture diagrams—no neon blobs or decorative animations.

## Current State

The project is an Astro 5 application sharing design tokens from `src/styles/global.css`. The home page is `src/components/HomePage.astro`, rendered in English at `/` and in Spanish at `/es/`: write visible copy as `t('English', 'Español')`. Project metadata and interactive architecture diagram specs live in `src/data/projects.ts` and `src/data/diagrams.ts` (rendered by `src/components/ArchitectureDiagram.astro`). The job title, "How I work" text, "About me" text, page titles and search engine data are in `src/data/home.ts`. The blog has one URL for both languages and swaps text in the browser through `data-en`/`data-es`.

## Design System

### Color Palette
```css
--color-bg: #0b0d11              /* Deep graphite background */
--color-surface: #11141a         /* Card and toolbar surface */
--color-surface-elevated: #171b23 /* Elevated interactive nodes */
--color-primary: #3dd6b5         /* Restrained mint-teal accent */
--color-accent: #60a5fa          /* Secondary data accent */
--color-amber: #f5b942           /* Guardrail / queue / status accent */
--color-text: #edf0f5            /* Off-white */
--color-text-secondary: #a1abbb  /* Readable prose */
--color-text-dim: #848e9e        /* Muted metadata */
--color-border: #232934          /* Crisp 1px hairline borders */
```

### Typography
- **Primary / Display font**: IBM Plex Sans (headings and readable prose)
- **Technical / Label font**: JetBrains Mono (stack tags, diagram nodes, indices, metadata)
- Both fonts loaded via Google Fonts

### Key Visual Elements
- Asymmetric hero with an immediate "Systems shipped & shipping" index card above the fold
- Stacked case study cards with framed UI previews (`public/work/*.webp`), interactive request-flow architecture diagrams (`ArchitectureDiagram.astro`), and structured "Technical details" ledgers
- "How I work" split into a decision ledger ("How I decide") and a numbered connected pipeline ("How I build")
- Quiet "About me" split layout with metadata sidebar and three narrative paragraphs

## Site Structure

### Sections
1. **Navigation**: Fixed header with logo and CTA
2. **Hero**: Full-screen with the headline, job title as badge, specialties line, animated background
3. **Work** (`#work`): two full-width case study cards, one above the other
   - Sardegna.arg (sardegnaarg.com)
   - AgendaSO (agendaso.com)
4. **How I work** (`#services`): concise, natural explanation of Diego's process and technical choices, with technical terms in small text under each item
   - How I build (numbered, in project order): understand business & user persona, specs & vertical slices (async-ready), continuous client communication & small releases, monitoring in production
   - How I decide: serverless scaling to zero with Go (low memory, fast cold start), design for change (DDD, TDD, microservices, EDA, hexagonal architecture), helping clients understand AI and when not to use it
5. **Engineering Pillars** (`#pillars`): shared cross-project standards (Design & CX, Security, FinOps & Cost, Maintainability, Automation, Observability)
6. **About me** (`#about`): three short paragraphs about his path in software, closing with 20+ years of ongoing teaching, conducting youth orchestras, team leadership, and asynchronous collaboration (do not include start dates or mention music). Text in `about` in `home.ts`
7. **Contact**: Email (hello@fullai.dev) and scheduling cards
8. **Footer**: Branding and navigation links

## Assets

### Logo
- Filename: `fullaidevhighresolutionlogo.png`
- Current location: Should be in `public/` directory
- Usage: Navigation and footer
- The logo features a wrench-and-cheese design in cyan/mint colors

## Project Structure

```
fullaidotdev/
├── src/
│   ├── components/
│   │   └── HomePage.astro       # Home page, in both languages
│   ├── data/
│   │   └── home.ts              # Job title, "How I work" text, search engine data
│   └── pages/
│       ├── index.astro          # English home (/)
│       ├── es/index.astro       # Spanish home (/es/)
│       └── blog/
├── public/
│   ├── favicon.svg
│   └── fullaidevhighresolutionlogo.png  # Logo (needs to be added)
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── CLAUDE.md                     # This file
├── DESIGN_OVERVIEW.md            # Design documentation
└── index.html                    # Original HTML (reference)
```

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:4321)
npm run build        # Production build (output to dist/)
npm run preview      # Preview production build
```

## Future Improvements

Consider breaking out reusable components:
- CodeWindow component for the Python code display
- ContactCard component for contact methods
- Navigation component
- Footer component

This would improve maintainability while keeping the same visual design.

## Content Guidelines

- The readers are companies hiring an engineer, recruiters and technical teams. Technical terms are fine when they are specific and true; explain what a system does for the people who use it, too
- Project descriptions and bullets stay in plain language. The stack goes in "Technical details" on each project card, open by default. Its facts come from each project's own repository, not from memory
- The job title and the specialties line stay in English in both languages
- In the Spanish copy, keep technical terms in English, as developers say them: test, deploy, release, specs, queue, retry, cache. Everyday words stay in Spanish
- The blog is hidden while all posts are drafts. The two existing posts are drafts because they are generic: publish posts based on real work
- Avoid generic corporate language
- Focus on AI implementation, not just strategy
- Every section and line must say something concrete: no slogans, no decorative tags, no copy that repeats another section (the old Approach section was removed for this)
- Only state facts about case-study projects that their own public sites or repositories support; no invented metrics

## Animation Philosophy

All animations should be smooth and purposeful:
- Hero elements: Staggered fade-in-up (1s delays)
- Code window: Static but visually prominent
- Logo: Subtle float animation (3s infinite)
- Grid overlay: Gentle pulse (4s infinite)

## Responsive Breakpoints

- Mobile: < 640px (single column, hide secondary nav links)
- Tablet: < 968px (stack approach section, single-column stats)
- Desktop: ≥ 968px (full grid layouts)
