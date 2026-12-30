import { inject, pageview } from '@vercel/analytics';

/**
 * What's worth counting. Vercel's free plan has no custom events or UTM reports,
 * so each is reported as a view of its own page. AGENTS.md says what each one means.
 */
export type Step =
  | '/from-linkedin'
  | `/project/${string}`
  | '/email-shown'
  | '/email-opened'
  | '/to-linkedin'
  | '/to-github';

const seen = new Set<string>();

/** The views to report when a page opens. The query string itself is never sent. */
export function openingViews(url: URL, notFound = false): string[] {
  const views = [notFound ? `/not-found${url.pathname}` : url.pathname];
  if (url.searchParams.get('utm_source')?.toLowerCase() === 'linkedin') views.push('/from-linkedin');
  return views;
}

/** Opening the site with ?count=off stops counting this browser, and ?count=on starts again. */
function counted(): boolean {
  const choice = new URLSearchParams(location.search).get('count');
  try {
    if (choice === 'off' || choice === 'on') localStorage.setItem('count', choice);
    return (choice ?? localStorage.getItem('count')) !== 'off';
  } catch {
    return choice !== 'off'; // Some browsers block storage. Those visits still count.
  }
}

export function startAnalytics() {
  if (!import.meta.env.PROD || !counted()) return;
  inject({
    // Views are sent by hand, so jumping to #contact isn't counted.
    disableAutoTrack: true,
    beforeSend: (event) => {
      const { origin, pathname } = new URL(event.url);
      return { ...event, url: origin + pathname };
    },
  });
  const notFound = document.querySelector('[data-not-found]') !== null;
  for (const path of openingViews(new URL(location.href), notFound)) pageview({ path });

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-view]');
    if (link) viewed(link.dataset.view as Step);
  });
}

/** Counts a step the first time it happens after the page loads. Does nothing if this browser isn't counted. */
export function viewed(step: Step) {
  if (seen.has(step)) return;
  seen.add(step);
  pageview({ path: step });
}
