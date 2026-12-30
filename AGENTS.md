## Development

IMPORTANT: Before starting the dev server, always kill any process already listening on port 4321, then start fresh. A stale or orphaned server on that port is the most common cause of startup failures. Do not try to reuse an existing server you did not start this session.

```
lsof -ti:4321 | xargs kill -9 2>/dev/null || true
```

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Analytics

The site uses Vercel Web Analytics on the Hobby plan, which has no custom events or UTM reports. Each action worth counting is reported as a view of its own page instead, the same way as in the Day Return and Gem Finder repos. The code is in `src/scripts/analytics.ts`, started from `src/layouts/Layout.astro` for production builds only (`import.meta.env.PROD`). Nothing is sent in local dev, by design.

When building any feature with user interaction (buttons, links, forms, CTAs), add tracking as part of the feature, not as a follow-up. Add the path to the `Step` type, then put `data-view="/the-path"` on the element, or call `viewed()` when the moment isn't a click.

Existing views (keep new names consistent with these):

- `/` — the home page
- `/from-linkedin` — arrived through `notar.nyc/?utm_source=linkedin`, sent as well as `/`
- `/project/<id>` — opened a project (ids in `src/lib/projects.ts`)
- `/email-shown` — passed the Turnstile check and saw the address
- `/email-opened` — clicked the address to start an email
- `/to-linkedin`, `/to-github` — clicked a contact link
- `/not-found/<path>` — hit a missing page

Never put PII in a path (no emails, no free text), and never send query strings. Every view counts toward the 50k events/month shared by all projects on the Vercel team, and inflates total page views — count meaningful interactions, not everything. Visitor counts aren't affected.

New pages must render through `src/layouts/Layout.astro` to be counted in page views.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
