# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**fullai.dev** - Profile site of Diego Galeano, AI Forward Deployed Engineer, with a bold, futuristic design aesthetic. Copy is first person singular ("I", not "we"). Currently implemented as a standalone HTML file, designed to be converted to Astro.js framework.

**Domain**: fullai.dev
**Headline**: "Apps with AI assistants for your business" / "Apps con asistentes de IA para tu negocio"
**Design Philosophy**: Modern, technical aesthetic that breaks away from typical AI consulting sites using neon accents, dark themes, and developer-focused typography.

## Current State

The project is now a fully configured Astro.js application. The home page is `src/components/HomePage.astro`, with inline styles. It renders in English at `/` and in Spanish at `/es/`: write visible copy as `t('English', 'Español')`. Services, page titles and search engine data are in `src/data/home.ts`. The blog has one URL for both languages and swaps text in the browser through `data-en`/`data-es`. The original `index.html` is preserved for reference.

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
- Services as a plain list: name on the left, one sentence on the right, hairline dividers
- Smooth scroll-triggered animations

## Site Structure

### Sections
1. **Navigation**: Fixed header with logo and CTA
2. **Hero**: Full-screen with "Apps with AI assistants for your business" headline, "Custom software" badge, animated background
3. **Work** (`#work`): 2-card grid of case studies
   - Sardegna.arg (sardegnaarg.com)
   - AgendaSO (agendaso.com)
4. **Services** (`#services`): plain 5-row list
   - Understanding the problem
   - End-to-end systems
   - Assistants that answer from your information
   - Customer service on WhatsApp
   - Launch and handover
5. **Contact**: Email (hello@fullai.dev) and scheduling cards
6. **Footer**: Branding and navigation links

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
│   │   └── home.ts              # Services, titles, search engine data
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

- The readers are business owners and managers, not developers. No technical terms in visible copy: no API, backend, integration, RAG, deploy, or job titles like "Forward Deployed Engineer". Say what the client's people will see and use
- The exception is the "Technical details" dropdown on each project card, for recruiters and technical managers. It is closed by default and names the real stack. Its facts come from each project's own repository, not from memory
- Avoid generic corporate language
- Focus on AI implementation, not just strategy
- Every section and line must say something concrete: no slogans, no decorative tags, no copy that repeats another section (the old Approach section was removed for this)
- Only state facts about case-study projects that their own public sites support; no invented metrics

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
