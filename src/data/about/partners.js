import { getInvolved, partners as homePartners, programmes } from '../content';

// Our Partners page copy. Title, intro, partner-logo placeholders, the "ways to partner" cards
// and the deck button are the approved home-page words; each partner type adds one line and
// the focus areas it backs.
const slot = (i) => homePartners.items[i]; // from facts.js until real names and logos arrive

export const partnersPage = {
  meta: {
    title: 'Our Partners - Skillzza Foundation',
    description:
      'The governments, technology companies, universities, employers, foundations and CSR partners Skillzza Foundation works with, and how to join them.',
  },
  hero: {
    title: homePartners.title, // home
    intro: `${homePartners.body} Every programme is co-designed with them.`,
    image: 'partners-hero',
  },
  types: {
    eyebrow: 'Who we work with',
    title: 'Six kinds of partners. Five focus areas.',
    areasLabel: 'Backs',
    items: [
      {
        id: 'governments',
        name: 'Governments',
        line: 'We work inside state school and skilling systems, so programmes last beyond one grant.',
        image: 'prog-schools',
        accent: 'blue',
        areas: ['school-upskilling', 'girl-education'],
        slot: slot(0),
      },
      {
        id: 'technology',
        name: 'Technology leaders',
        line: 'Tools, platforms and volunteers for our AI and virtual labs.',
        image: 'lab-ai',
        accent: 'navy',
        areas: ['ai-upskilling', 'school-upskilling'],
        slot: slot(1),
      },
      {
        id: 'universities',
        name: 'Universities',
        line: 'Campuses where Career-to-Campus and our fellowships run.',
        image: 'pt-universities',
        accent: 'orange',
        areas: ['college-upskilling'],
        slot: slot(2),
      },
      {
        id: 'employers',
        name: 'Employers',
        line: 'Masterclasses, internships and first jobs for our learners.',
        image: 'pt-employers',
        accent: 'gold',
        areas: ['college-upskilling', 'ai-upskilling'],
        slot: slot(3),
      },
      {
        id: 'foundations',
        name: 'Foundations',
        line: "Co-funding for girls' education and women's livelihoods.",
        image: 'pt-foundations',
        accent: 'violet',
        areas: ['girl-education', 'women-empowerment'],
        slot: slot(4),
      },
      {
        id: 'csr',
        name: 'CSR partners',
        line: 'Adopt a district or a lab, with milestones tied to outcomes.',
        image: 'pt-csr',
        accent: 'red',
        areas: ['girl-education', 'school-upskilling', 'women-empowerment', 'college-upskilling', 'ai-upskilling'],
        slot: slot(5),
      },
    ],
  },
  gets: {
    eyebrow: 'What partners get',
    items: [
      { title: 'Outcome-linked milestones', text: 'You fund results you can check.' },
      { title: 'Live reporting', text: 'See the learners, campuses and districts you fund.' },
      { title: 'Co-designed programmes', text: 'Built with you for your state, campus or company.' },
    ],
  },
  ways: {
    eyebrow: 'Ways to partner',
    title: programmes.partnership.title, // home
    items: getInvolved.items.filter((item) => ['csr', 'government', 'employers'].includes(item.id)), // home
    cta: programmes.partnership.cta, // home
  },
};
