import { footer, getInvolved } from '../content';

// Careers page copy. No made-up roles, perks or numbers: the roles list stays empty (and shows
// an honest "no open roles" note) until the team shares real openings. Add them to `roles` as
// { title, team, location, type, href }.
const fellow = getInvolved.items.find((item) => item.id === 'young-people'); // home

export const careers = {
  meta: {
    title: 'Careers - Skillzza Foundation',
    description:
      'Work with Skillzza Foundation in schools, colleges and districts across India. Open roles and how to apply.',
  },
  hero: {
    title: 'Do work you can point to.',
    intro:
      "A girl who stayed in college. A first salary. A shop that now employs two people. That's how we measure a good year here.",
    image: 'careers-hero',
    primary: 'See open roles',
    secondary: 'Send your CV',
  },
  reel: {
    eyebrow: "Where you'll work",
    title: 'Your office, some days.',
    hint: 'Drag to look around',
    photos: [
      { image: 'reel-lab', caption: 'A school computer lab' },
      { image: 'value-stay', caption: 'A village meeting' },
      { image: 'reel-library', caption: 'A college library' },
      { image: 'lab-innovation', caption: 'Our innovation lab' },
      { image: 'reel-reading', caption: 'A reading circle' },
      { image: 'reel-campus', caption: 'A university campus' },
    ],
  },
  life: {
    eyebrow: "What it's like here",
    points: [
      { title: "You'll be in the field.", text: 'Schools, colleges and districts, not just a laptop.' },
      { title: "You'll see the numbers move.", text: 'Every programme reports outcomes, including yours.' },
    ],
  },
  roles: {
    eyebrow: 'Open roles',
    title: 'Join the team',
    items: [],
    empty: `No open roles right now. Send your CV to ${footer.email} and we'll write back when something fits.`,
    cta: 'Send your CV',
    apply: 'Apply →',
  },
  fellow: {
    eyebrow: 'Not looking for a job?',
    title: fellow.title, // home
    body: fellow.body, // home
    cta: fellow.cta, // home
  },
};
