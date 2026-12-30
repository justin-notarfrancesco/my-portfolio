import type { ImageMetadata } from 'astro';
import canmycateat from '../assets/projects/canmycateat.jpg';
import dayReturn from '../assets/projects/day-return.jpg';
import gemFinder from '../assets/projects/gem-finder.jpg';
import idle from '../assets/projects/idle.jpg';

interface Project {
  /** Short id, used as the analytics `project` value. */
  id: string;
  name: string;
  year: number;
  url: string;
  text: string;
  /** Main tools, from the project's package.json. */
  tech: string;
  /** Square screenshot, 800×800. */
  image: ImageMetadata;
  alt: string;
}

/** Shown on the home page in this order. The grid is four across on desktop. */
export const projects: Project[] = [
  {
    id: 'day-return',
    name: 'Day Return',
    year: 2026,
    url: 'https://day-return.vercel.app',
    text: 'Day trips from New York by train and ferry. Pick a day and see where you can go, how long you’d have there, and the fare. Schedules update through the day, and today’s commuter trains show live times.',
    tech: 'React, TypeScript, Astro',
    image: dayReturn,
    alt: 'Day Return trip to Tarrytown, with a photo of its lighthouse, the time there, and the round-trip fare',
  },
  {
    id: 'gem-finder',
    name: 'Gem Finder',
    year: 2026,
    url: 'https://gem-finder-green.vercel.app',
    text: 'A map that scores places to live in the eastern and central US by what matters to you, like coffee shops, libraries, and terrain.',
    tech: 'React, TypeScript, MapLibre',
    image: gemFinder,
    alt: 'Map of the eastern US shaded by score',
  },
  {
    id: 'idle',
    name: 'idle',
    year: 2026,
    url: 'https://idle-woad.vercel.app',
    text: 'A demo of treasury software for startups. The company is made up, but the Treasury rates are real.',
    tech: 'React, TypeScript, Next.js',
    image: idle,
    alt: 'idle home page',
  },
  {
    id: 'can-my-cat-eat-xyz',
    name: 'canmycateat.xyz',
    year: 2022,
    url: 'https://canmycateat.xyz',
    text: 'Type in a food and get an AI answer on whether your cat can eat it.',
    tech: 'React, Tailwind CSS, Gemini API',
    image: canmycateat,
    alt: 'Search box under the words can my cat eat xyz',
  },
];
