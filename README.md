# notar.nyc

The personal site of Justin Notarfrancesco, a frontend engineer in New York City. It has a
short introduction, a few side projects, and a way to get in touch.

**Live:** [notar.nyc](https://notar.nyc)

## The design

The look comes from the 1970 *New York City Transit Authority Graphics Standards Manual*:
off-white paper, black Helvetica, a faint 12-column grid, numbered chapters, and route
bullets in the real MTA line colors. A small subway train rides around the portrait on the
home page.

The theme is there to help people find their way around. Where a transit reference would make
something harder to understand, the plain version wins.

## How it's built

| Part | Choice |
| :--- | :----- |
| Framework | [Astro 7](https://astro.build) |
| Language | TypeScript, strict mode |
| Styling | Hand-written CSS with custom properties |
| Content | Markdown, checked against a Zod schema at build time |
| Tests | Vitest |
| Analytics | Umami Cloud |
| Hosting | Vercel |

- **Static pages.** Every page is built ahead of time as HTML. The one server route,
  `/api/email`, returns my email address after a Cloudflare Turnstile check, so the address
  never appears in the page source.
- **Very little JavaScript.** There is no UI framework in the browser. Small scripts handle
  the scroll reveal, the contact bar that appears as you scroll, the email link, and the 404
  page.
- **Accessibility.** Skip link, landmarks, visible focus outlines, and support for reduced
  motion. There is a print stylesheet too.
- **One place for the theme.** Colors, type sizes, and spacing are custom properties in
  [`src/styles/global.css`](src/styles/global.css). The line colors are also in
  [`src/lib/theme.ts`](src/lib/theme.ts) for components that need them.

## Where things are

```text
src/
├── content.config.ts      # Schema for the projects
├── content/projects/      # One Markdown file per project
├── layouts/Layout.astro   # Page shell, metadata, analytics
├── pages/                 # Home, About, Work, project pages, Contact, 404
│   └── api/email.ts       # Returns the email address after the Turnstile check
├── components/            # Nav, footer, route bullets, project cards, wordmarks
├── lib/                   # Profile data, structured data, helpers, and their tests
├── scripts/email-gate.ts  # Browser side of the email check
└── styles/global.css      # Theme and base styles
```

## Adding a project

Add a Markdown file to `src/content/projects/`. The Work page and the project's own page pick
it up automatically, and a missing or misspelled required field fails the build.

- `featured: true` puts it on the home page, which shows the first three by `order`.
- `decision` is a choice behind the project: a short bold `lead`, then a sentence of `text`. It
  shows on the home page when the project is featured.
- A section with no text under its heading stays hidden.

## Analytics

[Umami](https://umami.is) loads in production builds only and doesn't use cookies. Clicks are
tracked with `data-umami-event` attributes, with no personal information in event names or
properties. The website ID is set in Vercel (see [`.env.example`](.env.example)).

## Running it locally

Requires Node 22.12 or later.

| Command | What it does |
| :------ | :----------- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm test` | Run the tests |
| `npm run build` | Build for production |

Local development needs no environment variables.
