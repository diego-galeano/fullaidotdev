<div align="center">
  <a href="https://fullai.dev">
    <img src="public/logo.png" alt="fullai.dev logo" width="64" height="64">
  </a>
  <h1>fullai.dev</h1>
  <p>
    <strong>Diego Galeano</strong> — Product-Minded Full-Stack &amp; AI Engineer · Buenos Aires, Argentina
  </p>
  <p>
    <a href="https://fullai.dev">English Site</a> ·
    <a href="https://fullai.dev/es/">Sitio en Español</a> ·
    <a href="mailto:hello@fullai.dev">hello@fullai.dev</a> ·
    <a href="https://cal.com/diego-galeano-yfvgal">Schedule a Call</a>
  </p>
</div>

---

Source repository for **[fullai.dev](https://fullai.dev)**—my personal engineering portfolio showcasing shipped work, system architectures, and how I build AI products end to end across **AWS Serverless**, **Agentic Systems**, and **Distributed Systems**.

## Featured Work

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://sardegnaarg.com">
        <img src="public/work/sardegna.webp" alt="Sardegna.arg landing page" width="100%">
      </a>
      <h3><a href="https://sardegnaarg.com">Sardegna.arg</a> · <code>Live</code></h3>
      <p>
        Free mobile &amp; web guide helping Argentines with Sardinian roots navigate citizenship, visas, paperwork, and relocation—funded by the <em>Regione Autonoma della Sardegna</em>.
      </p>
      <ul>
        <li><strong>App &amp; Admin:</strong> React Native + Expo Router (iOS, Android, web in ES/IT) and Next.js on AWS Amplify</li>
        <li><strong>Backend:</strong> Go microservices on AWS Lambda behind API Gateway, with DynamoDB and Cognito</li>
        <li><strong>Tino (Grounded Agent):</strong> Python Strands agent on Bedrock AgentCore using prompt-cached guide content instead of a vector retriever, citing exact sections and escalating complex cases to people</li>
        <li><strong>Safeguards &amp; Cost:</strong> Pre-model daily quota cap, Bedrock Guardrail, 36-question bilingual eval gate (ES/IT), AWS CDK, and keyless OIDC GitHub Actions deploys</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <a href="https://agendaso.com">
        <img src="public/work/agendaso.webp" alt="AgendaSO landing page" width="100%">
      </a>
      <h3><a href="https://agendaso.com">AgendaSO</a> · <code>Launching soon</code></h3>
      <p>
        WhatsApp-native booking system for small service businesses (barbers, clinics, vets, studios) with zero customer app installs and trade-adapted messaging.
      </p>
      <ul>
        <li><strong>Dashboard &amp; API:</strong> Next.js 16 + React 19 installable PWA on Amplify (Cognito auth) backed by a multi-tenant Go API on Lambda</li>
        <li><strong>Data &amp; Concurrency:</strong> DynamoDB single-table design with date/phone GSIs and transactional writes to prevent double-booking</li>
        <li><strong>Flow vs. AI Boundary:</strong> Deterministic Python flows handle slots and bookings; open questions route to a read-only Strands agent (Bedrock AgentCore) with zero DB or booking credentials</li>
        <li><strong>Reliability:</strong> Ordered SQS queues + DLQ, Step Functions reminders with confirm/reschedule buttons, outbox recovery, staging + API smoke tests via AWS CDK</li>
      </ul>
    </td>
  </tr>
</table>

## How I Work

The site splits engineering practice into two parts—how a product moves from discovery to production, and the architectural trade-offs made along the way:

| How I build | How I decide |
|---|---|
| **01 · Understand the business and its users** — Partner with clients to map the business and define a user persona together. | **Serverless &amp; Go by default** — Scale automatically to zero on AWS Lambda; use Go for minimal memory footprint and fast cold starts. |
| **02 · Build a spec and slice the work** — Write clear specs and deliver small vertical slices ready for async team review. | **Design for businesses that change** — Apply DDD, TDD, microservices, event-driven architecture (EDA), and hexagonal architecture where they pay off. |
| **03 · Communicate throughout the process** — Stay aligned with clients, shipping updates via tests, coding agents, and small CI/CD releases. | **Help clients understand AI—and when to skip it** — Give clients a clear sense of what AI really is, how it works, its strengths, and its limitations. |
| **04 · Watch it once it is live** — Build automatic retries and alerting so production issues surface early. | |

## Site Implementation

- **Static-first Astro 5**: Zero client UI framework; plain scoped CSS backed by shared design tokens in [`src/styles/global.css`](src/styles/global.css) (`#0b0d11` graphite canvas, `#3dd6b5` mint-teal accent, `IBM Plex Sans` + `JetBrains Mono`).
- **Interactive Architecture Diagrams**: [`ArchitectureDiagram.astro`](src/components/ArchitectureDiagram.astro) renders data-driven flow schematics from [`src/data/diagrams.ts`](src/data/diagrams.ts) with flow-preset tabs and clickable node inspection explaining design trade-offs.
- **Bilingual Routing (`/` and `/es/`)**: [`HomePage.astro`](src/components/HomePage.astro) pre-renders both English (`/`) and Spanish (`/es/`) at build time with `hreflang` alternates, Schema.org JSON-LD, and browser-language preference memory.
- **Draft-gated Blog &amp; RSS**: Content collections in [`src/content/blog/`](src/content/blog) validated by [`src/content/config.ts`](src/content/config.ts), automatically hiding blog navigation links while all posts have `draft: true` and generating [`/rss.xml`](src/pages/rss.xml.ts).

## Project Structure

```text
├── public/
│   ├── work/               # Project UI previews (sardegna.webp, agendaso.webp)
│   └── ...                 # Logo, favicons, og-image.png, manifest, robots, sitemap
└── src/
    ├── components/         # HomePage, ArchitectureDiagram, Navigation, Footer, MobileBottomNav, BlogCard
    ├── content/            # Blog collection schema (config.ts) & Markdown posts
    ├── data/
    │   ├── home.ts         # Role, bilingual How I work, About me, JSON-LD structured data
    │   ├── projects.ts     # Case study metadata, highlights, and technical detail ledgers
    │   └── diagrams.ts     # Node graphs, flow views, and engineering rationales
    ├── layouts/            # BaseLayout.astro for blog routes
    ├── pages/              # / (EN), /es/ (ES), /blog/, /rss.xml.ts, /404.astro
    ├── styles/             # global.css (shared design tokens, typography, accessibility)
    └── utils/              # Blog helpers (published filter, reading time, UTC date formatting)
```

## Local Development

```sh
npm install                  # Install dependencies
npm run dev                  # Start dev server at http://localhost:4321
npm run build                # Build static site into dist/
npm run preview              # Preview production build locally
./node_modules/.bin/tsc --noEmit   # Type-check TypeScript and Astro data modules
```

## Deployment

Configured for **Vercel** via [`vercel.json`](vercel.json) (`dist/` static output with immutable cache headers for `/_astro/*` assets). Pushes to `main` deploy automatically to `https://fullai.dev`; branch pushes generate preview deployments. See [`VERCEL_DEPLOYMENT.md`](VERCEL_DEPLOYMENT.md) for setup notes.

## Reuse

The source code is public to read and learn from. The copy, the logo, the case study materials, and the **fullai.dev** brand are mine—please do not republish them as your own.
