import { footer } from '../content';
import { fact } from '../facts';

// Leadership & Board page. Names, roles and bios come from facts.js (placeholder, demo or real).
// Never use stock faces: to add a headshot, put the photo in scripts/photos.json and set the
// person's `image` to its key in facts.js.
const governanceLabels = ['Registrations (12A · 80G · CSR-1)', 'Board & governance', 'Annual reports'];

export const leadership = {
  meta: {
    title: 'Leadership & Board - Skillzza Foundation',
    description: 'The team that runs Skillzza Foundation, and the board and advisors who guide it.',
  },
  hero: {
    title: 'The people behind the mission.',
    intro: 'The team that runs our programmes, and the board that holds us to our promises.',
  },
  founder: {
    eyebrow: 'A note from our founder',
    ...fact('leadership.founder'),
  },
  team: {
    eyebrow: 'Leadership team',
    title: 'Running the work, day to day.',
    people: fact('leadership.team'),
  },
  board: {
    eyebrow: 'Board & advisors',
    title: 'Guiding the work, and checking it.',
    people: fact('leadership.board'),
  },
  governance: {
    eyebrow: 'Governance',
    // Footer's approved labels; links go live when the documents are ready.
    links: footer.columns.flatMap((c) => c.links).filter((l) => governanceLabels.includes(l.label)),
  },
};
