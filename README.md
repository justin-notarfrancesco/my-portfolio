# notar.nyc

The personal site of Justin Notarfrancesco, a senior frontend engineer in New York City. It has a
short introduction, a few side projects, and a way to get in touch.

**Live:** [notar.nyc](https://notar.nyc)

## The design

One page: an introduction, a grid of side projects, and contact links. The header is a pixel-art
drawing of Lake Catherine in Utah, and its background is the same blue as the sky in the drawing.

## How it's built

| Part | Choice |
| :--- | :----- |
| Framework | [Astro 7](https://astro.build) |
| Language | TypeScript, strict mode |
| Styling | Hand-written CSS with custom properties |
| Font | Public Sans, downloaded at build time and self-hosted |
| Tests | Vitest |
| Analytics | Vercel Web Analytics |
| Hosting | Vercel |

- **Static page.** The page is built ahead of time as HTML. The one server route, `/api/email`,
  returns my email address after a Cloudflare Turnstile check, so the address never appears in
  the page source.
- **Very little JavaScript.** There is no UI framework in the browser. Small scripts handle the
  email link and analytics.
- **Old addresses.** Pages from the previous version of the site redirect to the home page. The
  list is in [`astro.config.mjs`](astro.config.mjs).

## Where things are

```text
src/
├── layouts/Layout.astro   # Page shell, metadata, analytics
├── pages/                 # Home, 404
│   └── api/email.ts       # Returns the email address after the Turnstile check
├── assets/                # Header drawing and project screenshots
├── lib/                   # Project list, structured data, helpers
├── scripts/               # Browser side of the email check, analytics
└── styles/global.css      # Colors and base styles
```

## Adding a project

Add an 800×800 screenshot to `src/assets/projects/` and an entry to
[`src/lib/projects.ts`](src/lib/projects.ts). The grid is four across on desktop.

## Analytics

[Vercel Web Analytics](https://vercel.com/docs/analytics) runs in production builds only and doesn't
use cookies. The free plan has no custom events, so a few actions, such as opening a project, are
reported as views of their own page. Query strings are never sent. The list is in
[`AGENTS.md`](AGENTS.md).

- `notar.nyc/?utm_source=linkedin` is the link for LinkedIn. Visits through it show up as
  `/from-linkedin`.
- `notar.nyc/?count=off` stops counting the browser that opens it, and `?count=on` starts again.

## Running it locally

Requires Node 22.12 or later.

| Command | What it does |
| :------ | :----------- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm test` | Run the tests |
| `npm run build` | Build for production |

Local development needs no environment variables.
