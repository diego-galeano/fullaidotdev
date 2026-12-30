# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**fullai.dev** - Profile site of Diego Galeano, Product-Minded Full-Stack & AI Engineer, with a bold, futuristic design aesthetic. Copy is first person singular ("I", not "we"). Currently implemented as a standalone HTML file, designed to be converted to Astro.js framework.

**Domain**: fullai.dev
**Headline**: "I build AI products end to end" / "Construyo productos con IA de punta a punta"
**Design Philosophy**: Modern, technical aesthetic that breaks away from typical AI consulting sites using neon accents, dark themes, and developer-focused typography.

## Current State

The project is now a fully configured Astro.js application. The home page is `src/components/HomePage.astro`, with inline styles. It renders in English at `/` and in Spanish at `/es/`: write visible copy as `t('English', 'Español')`. The job title, "How I work" text, page titles and search engine data are in `src/data/home.ts`. The blog has one URL for both languages and swaps text in the browser through `data-en`/`data-es`. The original `index.html` is preserved for reference.

## Design System

### Color Palette
```css
--color-bg: #0a0e17              /* Deep space background */
--color-surface: #141821          /* Dark slate */
--color-surface-elevated: #1a1f2e /* Card backgrounds */
--color-primary: #00ffa3          /* Neon green accent */
--color-accent: #00d4ff           /* Electric blue */
--color-text: #e8edf4             /* Off-white */
--color-text-dim: #98a2b3         /* Muted blue-gray */
--color-border: #2a3142           /* Subtle borders */
```

### Typography
- **Display font**: Syne (bold, geometric, modern) - used for headlines and titles
- **Body/Code font**: JetBrains Mono (technical, clean) - used for body text and code blocks
- Both fonts loaded via Google Fonts

### Key Visual Elements
- Animated floating gradient orbs with blur effects
- Pulsing grid overlay on hero section
- macOS-style code window with syntax-highlighted Python example
- "How I work" as two plain lists: name and technical terms on the left, a short explanation on the right, hairline dividers
- Smooth scroll-triggered animations

## Site Structure

### Sections
1. **Navigation**: Fixed header with logo and CTA
2. **Hero**: Full-screen with the headline, job title as badge, specialties line, animated background
3. **Work** (`#work`): two full-width case study cards, one above the other
   - Sardegna.arg (sardegnaarg.com)
   - AgendaSO (agendaso.com)
4. **How I work** (`#services`): how Diego thinks on any project, not tied to the two case studies. Plain words a non-technical reader follows, with the technical terms in small text under each name
   - How I decide: user, tool for the problem (serverless and autoscaling), design for change (events, microservices), cost, where AI helps
   - How I build (numbered, in project order): research, specs, AI agents with tests first, small releases, monitoring
5. **About me** (`#about`): three short paragraphs about his path in software. Music is one line at the end, on purpose: do not lead with it. Text in `about` in `home.ts`
6. **Contact**: Email (hello@fullai.dev) and scheduling cards
7. **Footer**: Branding and navigation links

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
