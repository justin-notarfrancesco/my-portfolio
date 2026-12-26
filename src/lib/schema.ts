/**
 * Shared JSON-LD entities. The Person object is the single source of truth
 * for who Justin is; the home page emits it.
 */

export const SITE_URL = 'https://notar.nyc';
/** The default share card. Bump ?v= whenever og.png changes: LinkedIn, X and
 * Slack cache previews by image URL, so a new URL is what makes them refetch. */
export const OG_IMAGE = '/og.png?v=3';
export const PERSON_ID = `${SITE_URL}/#justin`;

export const LINKEDIN_URL = 'https://www.linkedin.com/in/justin-notarfrancesco/';
export const GITHUB_URL = 'https://github.com/justin-notarfrancesco';

export const PERSON = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Justin Notarfrancesco',
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE}`,
  jobTitle: 'Frontend Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'JPMorganChase',
    url: 'https://www.jpmorganchase.com',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New York',
    addressRegion: 'NY',
    addressCountry: 'US',
  },
  sameAs: [
    GITHUB_URL,
    LINKEDIN_URL,
  ],
  knowsAbout: [
    'Frontend engineering',
    'Browse and discovery UX',
    'Frontend architecture',
    'Web performance',
    'Design system components',
    'TypeScript',
    'React',
    'Web accessibility',
  ],
};
