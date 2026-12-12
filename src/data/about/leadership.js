import { footer } from '../content';

// Leadership & Board page. Every [bracketed] value is a placeholder waiting for the client's real
// names, roles, one-line bios and headshots - keep the brackets until then, and never use stock
// faces. To add a headshot later, put the photo in scripts/photos.json and set `image` to its key.
const person = (role) => ({ name: '[Name]', role, bio: '[One-line bio]', image: null });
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
    quote: '[A two or three line message from our founder, in their own words.]',
    name: '[Founder name]',
    role: '[Role]',
  },
  team: {
    eyebrow: 'Leadership team',
    title: 'Running the work, day to day.',
    people: [person('[Role]'), person('[Role]'), person('[Role]'), person('[Role]')],
  },
  board: {
    eyebrow: 'Board & advisors',
    title: 'Guiding the work, and checking it.',
    people: [person('[Board role]'), person('[Board role]'), person('[Advisor]'), person('[Advisor]')],
  },
  governance: {
    eyebrow: 'Governance',
    // Footer's approved labels; links go live when the documents are ready.
    links: footer.columns.flatMap((c) => c.links).filter((l) => governanceLabels.includes(l.label)),
  },
};
