import type { ImageMetadata } from 'astro';
import canmycateat from '../assets/projects/canmycateat.jpg';
import gemFinder from '../assets/projects/gem-finder.jpg';
import idle from '../assets/projects/idle.jpg';
import vouched from '../assets/projects/vouched.jpg';

interface Project {
  /** Short id, used as the analytics `project` value. */
  id: string;
  name: string;
  year: number;
  url: string;
  text: string;
  /** Square screenshot, 800×800. */
  image: ImageMetadata;
  alt: string;
}

/** Shown on the home page in this order. The grid is four across on desktop. */
export const projects: Project[] = [
  {
    id: 'gem-finder',
    name: 'Gem Finder',
    year: 2026,
    url: 'https://gem-finder-green.vercel.app',
    text: 'A map that scores places to live by what matters to you, like coffee shops, libraries, and terrain.',
    image: gemFinder,
    alt: 'Map of the eastern US shaded by score',
  },
  {
    id: 'idle',
    name: 'idle',
    year: 2026,
    url: 'https://idle-woad.vercel.app',
    text: 'A demo of treasury software for startups. The company is made up, but the Treasury rates are real.',
    image: idle,
    alt: 'idle home page',
  },
  {
    id: 'can-my-cat-eat-xyz',
    name: 'canmycateat.xyz',
    year: 2022,
    url: 'https://canmycateat.xyz',
    text: 'Type in a food and find out whether your cat can eat it.',
    image: canmycateat,
    alt: 'Search box under the words can my cat eat xyz',
  },
  {
    id: 'vouched',
    name: 'vouched',
    year: 2026,
    url: 'https://www.vouchedsoftware.com',
    text: 'Find local businesses through people you know. No ads and no anonymous reviews.',
    image: vouched,
    alt: 'vouched home page',
  },
];
