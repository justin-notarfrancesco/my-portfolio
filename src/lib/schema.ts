/**
 * Shared JSON-LD entities. The Person object is the single source of truth
 * for who Justin is — every page that emits schema references it by @id so
 * search engines and AI crawlers consolidate one entity, not three.
 */

export const SITE_URL = 'https://notar.nyc';
/** The default share card. Bump ?v= whenever og.png changes: LinkedIn, X and
 * Slack cache previews by image URL, so a new URL is what makes them refetch. */
export const OG_IMAGE = '/og.png?v=2';
export const PERSON_ID = `${SITE_URL}/#justin`;

export const PERSON = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Justin Notarfrancesco',
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE}`,
  jobTitle: 'Frontend Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'JPMorgan Chase',
    url: 'https://www.jpmorganchase.com',
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'US',
  },
  sameAs: [
    'https://github.com/justin-notarfrancesco',
    'https://www.linkedin.com/in/justin-notarfrancesco/',
  ],
  knowsAbout: [
    'Frontend engineering',
    'Search and discovery UX',
    'Frontend architecture',
    'Web performance',
    'Design system components',
    'TypeScript',
    'React',
    'Web accessibility',
  ],
};

/** Minimal by-reference form for pages where PERSON is the author, not the subject. */
export const PERSON_REF = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Justin Notarfrancesco',
  url: SITE_URL,
};
