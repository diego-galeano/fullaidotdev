# fullai.dev

Source of [fullai.dev](https://fullai.dev), the site of Diego Galeano, Product-Minded Full-Stack & AI Engineer based in Buenos Aires, Argentina.

I build AI products end to end: understanding the problem with the client and end users, designing the experience and the architecture, and building software that is reliable and cost-effective to run. Projects:

- [Sardegna.arg](https://sardegnaarg.com): a free app that guides Argentines with Sardinian roots through the move to Sardinia. It includes an assistant that answers only from the guide and shows the section each answer came from.
- [AgendaSO](https://agendaso.com): a booking system that lives in WhatsApp for small service businesses. Launching soon.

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
│   ├── index.astro         # home in English (/)
│   ├── es/index.astro      # home in Spanish (/es/)
│   ├── blog/               # blog index and article pages
│   ├── rss.xml.ts          # RSS feed
│   └── 404.astro
├── components/             # HomePage, navigation, footer, mobile bottom nav, blog card
├── data/home.ts            # job title, "How I work" text, search engine data
├── layouts/BaseLayout.astro
├── content/blog/           # posts in Markdown
└── styles/global.css
public/                     # logo, favicons, og image, manifest, sitemap
```

## How it works

**Two languages.** The home page is one component, `HomePage.astro`, rendered in English at `/` and in Spanish at `/es/`. Text is written as `t('English', 'Español')`. Visitors to `/` whose browser is in Spanish go to `/es/`, unless they chose English before. The blog has a single URL: elements with `data-en` and `data-es` attributes are swapped by a small script, and must contain text only.

**Blog posts.** Add a Markdown file to `src/content/blog/`. The frontmatter is validated by `src/content/config.ts`: `title`, `description`, `pubDate` and `lang` (`en` or `es`) are required. `translationSlug` links a post to its translation, and `draft: true` keeps it out of the build. While there are no published posts, the site doesn't link to the blog. When you publish one, add `/blog/` back to `public/sitemap.xml`.

**Design.** Dark theme with neon green (`#00ffa3`) and electric blue (`#00d4ff`) accents, Syne for headlines and JetBrains Mono for body text. The details are in [DESIGN_OVERVIEW.md](DESIGN_OVERVIEW.md).

**Deployment.** Pushes to `main` deploy through Vercel. Setup notes are in [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md).

## Reuse

The code is here to be read. The copy, the logo and the fullai.dev brand are mine, so please don't republish them as your own.
