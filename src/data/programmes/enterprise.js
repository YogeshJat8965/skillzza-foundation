import { getInvolved, programmes, youngFounders as yfHome } from '../content';
import { focusAreas } from '../about/focusAreas';
import { fact } from '../facts';

// Copy for the two Entrepreneurship & Innovation pages. Facts come from the approved home page
// text (marked "home"); anything the home page doesn't say stays a [bracket placeholder].
const home = (id) => programmes.items.find((item) => item.id === id);
const area = (id) => focusAreas.find((a) => a.id === id);

const yf = home('young-founders');
export const youngFoundersPage = {
  meta: {
    title: 'Young Founders - Entrepreneurship - Skillzza Foundation',
    description: yf.body,
  },
  hero: {
    title: yf.name,
    subtitle: yf.subtitle, // home
    intro: yfHome.body, // home
    focus: [area('women-empowerment'), area('college-upskilling')],
    primary: yfHome.cta, // home
    secondary: 'See the four stages',
    image: 'yf-hero',
    // home title, split into the two badges on the photo
    today: { when: 'Today', what: 'Job seeker' },
    tomorrow: { when: 'Tomorrow', what: 'Job creator' },
  },
  goal: 'An idea from a small town becomes a business that hires people there.',
  launch: {
    eyebrow: 'Idea to enterprise',
    title: 'Four stages. One founder.',
    // Titles are the home page's four items, in its order.
    stages: [
      {
        title: yfHome.items[0],
        text: 'It starts at school or college: a problem, a team and an idea.',
        image: 'yf-challenge',
      },
      {
        title: yfHome.items[1],
        text: 'Mentors help turn the idea into a plan people will pay for.',
        image: 'yf-bootcamp',
      },
      {
        title: yfHome.items[2],
        text: 'Money for the first version, so the idea is tested for real.',
        image: 'yf-seed',
      },
      {
        title: yfHome.items[3],
        text: 'Once a year, founders take the national stage.', // home: annual national pitch stage
        image: 'yf-pitch',
      },
    ],
  },
  statement: {
    title: yfHome.title, // home
    // home: "mentors, seed grants and access to markets", for "young and women founders"
    kit: ['Mentors', 'Seed grants', 'Access to markets'],
    note: 'For young founders and women founders.',
    cta: yfHome.cta,
  },
};

const fellow = getInvolved.items.find((item) => item.id === 'young-people');
export const changemakerPage = {
  meta: {
    title: 'Changemaker Fellowship - Skillzza Foundation',
    description: fellow.body,
  },
  hero: {
    title: 'Changemaker Fellowship',
    subtitle: 'For young people', // home: Get involved → Young people
    intro: fellow.body, // home
    focus: [area('college-upskilling')],
    primary: fellow.cta, // home
    secondary: 'See how it works',
    image: 'cf-hero',
  },
  goal: 'Everyone we help comes back to help the next one.',
  loop: {
    eyebrow: 'Pay it forward',
    title: 'A loop that keeps going.',
    // The three ways in are the home page's: volunteer, lead a campus chapter, alumni mentor.
    nodes: [
      {
        id: 'learner',
        title: 'Learner',
        text: 'You join a Skillzza programme at school or college.',
        image: 'cf-learner',
      },
      { id: 'volunteer', title: 'Volunteer', text: 'You give your time to a cause near you.', image: 'cf-volunteer' },
      {
        id: 'chapter',
        title: 'Chapter lead',
        text: 'You start and run a Skillzza chapter on your campus.',
        image: 'cf-chapter',
      },
      { id: 'mentor', title: 'Alumni mentor', text: 'You come back to guide the next batch.', image: 'cf-mentor' },
    ],
    back: 'Then someone you guided starts the loop.',
  },
  glance: {
    eyebrow: 'Fellowship at a glance',
    items: [
      { label: 'Who can apply', value: fact('fellowship.eligibility') },
      { label: 'How long', value: fact('fellowship.duration') },
      { label: 'What fellows get', value: fact('fellowship.support') },
    ],
  },
  closing: {
    title: fellow.title, // home
    body: 'Volunteer, lead or mentor. Start wherever you are.',
    cta: fellow.cta, // home
  },
};
