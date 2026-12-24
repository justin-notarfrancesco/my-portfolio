// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

const BUILD_ONLY = /^(rolldown|@vercel\/routing-utils|es-module-lexer)$/;

// https://astro.build/config
export default defineConfig({
  site: 'https://notar.nyc',
  integrations: [sitemap()],
  // Pages stay prerendered; the adapter only serves on-demand routes like /api/email.
  adapter: vercel(),
  // Downloaded at build time and served from this site.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Public Sans',
      cssVariable: '--font-public-sans',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial', 'sans-serif'],
    },
  ],
  // Pages from the previous multi-page site. Search engines know them as
  // /about/ and so on; 'never' strips the slash first so these still match.
  trailingSlash: 'never',
  redirects: {
    '/about': '/',
    '/contact': '/#contact',
    '/projects': '/',
    '/projects/can-my-cat-eat-xyz': '/',
    '/projects/gem-finder': '/',
    '/projects/idle': '/',
    '/projects/last-stop': '/',
    '/projects/this-site': '/',
    '/projects/vouched': '/',
  },
  vite: {
    build: {
      rollupOptions: {
        treeshake: {
          // @astrojs/vercel leaves bare `import "rolldown"` (and friends) in the
          // server entry. rolldown needs a native binary that isn't traced into
          // the function, so the function crashed on boot. These build-time
          // packages have no runtime side effects; let the bundler drop them.
          moduleSideEffects: (id, external) => !(external && BUILD_ONLY.test(id)),
        },
      },
    },
  },
});
