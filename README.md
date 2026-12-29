# fullai.dev

Source of [fullai.dev](https://fullai.dev), the site of Diego Galeano, AI Forward Deployed Engineer based in Buenos Aires, Argentina.

I work inside a team, learn the problem where it happens, and ship end-to-end systems powered by AI. Recent work:

- [Sardegna.arg](https://sardegnaarg.com): a free app that guides Argentines with Sardinian roots through the move to Sardinia. It includes an assistant that answers only from the guide and shows the section each answer came from.
- [AgendaSO](https://agendaso.com): a booking system that lives in WhatsApp for small service businesses.

Contact: hello@fullai.dev

## Stack

- [Astro 5](https://astro.build), static output, no UI framework
- Plain CSS, scoped per page and component
- Blog posts as Markdown content collections, with an RSS feed
- Deployed on Vercel

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/
npm run preview   # serve the build
```

## Structure

```text
src/
├── pages/
│   ├── index.astro         # home: hero, field work, services, contact
│   ├── blog/               # blog index and article pages
│   ├── rss.xml.ts          # RSS feed
│   └── 404.astro
├── components/             # navigation, footer, mobile bottom nav, blog card
├── layouts/BaseLayout.astro
├── content/blog/           # posts in Markdown
└── styles/global.css
public/                     # logo, favicons, og image, manifest, sitemap
```

## How it works

**Two languages on one page.** Every translatable element carries its English and Spanish text in `data-en` and `data-es` attributes. A small script swaps the text, remembers the choice in `localStorage`, and falls back to the browser language on the first visit. An element with these attributes must contain text only, because the swap replaces its whole content.

**Blog posts.** Add a Markdown file to `src/content/blog/`. The frontmatter is validated by `src/content/config.ts`: `title`, `description`, `pubDate` and `lang` (`en` or `es`) are required. `translationSlug` links a post to its translation, and `draft: true` keeps it out of the build.

**Design.** Dark theme with neon green (`#00ffa3`) and electric blue (`#00d4ff`) accents, Syne for headlines and JetBrains Mono for body text. The details are in [DESIGN_OVERVIEW.md](DESIGN_OVERVIEW.md).

**Deployment.** Pushes to `main` deploy through Vercel. Setup notes are in [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md).

## Reuse

The code is here to be read. The copy, the logo and the fullai.dev brand are mine, so please don't republish them as your own.
