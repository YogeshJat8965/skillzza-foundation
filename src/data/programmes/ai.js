import { aiForImpact, getInvolved } from '../content';
import { focusAreas } from '../about/focusAreas';
import { fact } from '../facts';

// Copy for the four AI for Impact pages. Each one opens with the home page's line for it
// (marked "home"); the areas and steps underneath name the work in plain words and make no
// claims about results.
const item = (id) => aiForImpact.items.find((i) => i.id === id);
const aiArea = focusAreas.find((a) => a.id === 'ai-upskilling');
const youngPeople = getInvolved.items.find((i) => i.id === 'young-people');

// Shared by all four: focus area, goal and the closing band.
const shared = {
  focus: [aiArea],
  goal: aiArea.goal,
  band: { title: aiForImpact.title, body: aiForImpact.body }, // home
};

const sd = item('ai-sustainable');
export const aiSustainablePage = {
  ...shared,
  meta: { title: 'AI for Sustainable Development - Skillzza Foundation', description: sd.body },
  hero: {
    title: sd.title,
    intro: sd.body, // home
    primary: aiForImpact.cta, // home
    secondary: 'See the four areas',
    image: 'sd-hero',
    signal: 'leaf',
  },
  areas: {
    id: 'areas',
    eyebrow: 'Where AI goes to work',
    title: 'Four problems you can see from any Indian town.',
    // The four areas are the home page's: climate action, water, agriculture, resilient communities.
    items: [
      {
        id: 'climate',
        title: 'Climate action',
        text: 'Reading air and heat data so a town can act early.',
        image: 'sd-climate',
      },
      {
        id: 'water',
        title: 'Water',
        text: 'Finding leaks and planning water use, village by village.',
        image: 'sd-water',
      },
      {
        id: 'farm',
        title: 'Agriculture',
        text: "Crop and soil advice on a farmer's phone, in her own language.",
        image: 'sd-farm',
      },
      {
        id: 'resilience',
        title: 'Resilient communities',
        text: 'Warnings that reach people before the flood does.',
        image: 'sd-resilience',
      },
    ],
  },
  cta: { label: aiForImpact.cta, href: '#get-involved' },
};

const salus = item('salus-ai');
export const salusPage = {
  ...shared,
  meta: { title: 'Salus AI - Innovative Healthcare - Skillzza Foundation', description: salus.body },
  hero: {
    title: 'Salus AI',
    subtitle: 'Innovative Healthcare', // home
    intro: salus.body, // home
    primary: aiForImpact.cta,
    secondary: 'See what it covers',
    image: 'sa-hero',
    signal: 'pulse',
  },
  meaning: 'Salus is the Latin word for health and well-being.',
  areas: {
    id: 'care',
    eyebrow: 'Three things it covers',
    title: 'Access. Awareness. Care.', // home
    items: [
      {
        id: 'access',
        title: 'Access',
        text: 'Health checks that reach places with no doctor nearby.',
        image: 'sa-access',
      },
      {
        id: 'awareness',
        title: 'Awareness',
        text: 'Clear health advice on a phone, in a language people speak.',
        image: 'sa-awareness',
      },
      {
        id: 'care',
        title: 'Care',
        text: 'Simple tools that help health workers follow up with every patient.',
        image: 'sa-care',
      },
    ],
  },
  cta: { label: aiForImpact.cta, href: '#get-involved' },
};

const fellows = item('ai-for-good');
export const aiFellowshipsPage = {
  ...shared,
  meta: { title: 'AI for Good Fellowships - Skillzza Foundation', description: fellows.body },
  hero: {
    title: fellows.title,
    intro: fellows.body, // home
    primary: fellows.cta, // home: Apply →
    secondary: 'How a fellowship runs',
    image: 'ag-hero',
    signal: 'stars',
  },
  steps: {
    id: 'how',
    eyebrow: 'How a fellowship runs',
    title: 'From a real problem to a working project.',
    items: [
      { title: 'Pick a problem', text: 'One you have seen up close, in a school, a clinic or a field.' },
      { title: 'Build with AI', text: 'With mentors, data and the tools to make a first version.' },
      { title: 'Test it for real', text: 'Try it with the people it is meant for, then make it better.' },
    ],
  },
  who: {
    line: 'For young researchers and builders.', // home
    image: 'ag-builder',
  },
  glance: {
    eyebrow: 'Fellowship at a glance',
    items: [
      { label: 'Who can apply', value: fact('aiFellowship.eligibility') },
      { label: 'How long', value: fact('aiFellowship.duration') },
      { label: 'What fellows get', value: fact('aiFellowship.support') },
    ],
  },
  cta: { label: fellows.cta, href: '#get-involved', focus: youngPeople.id },
};

const sdg = item('sdg-launchpad');
export const sdgLaunchpadPage = {
  ...shared,
  meta: { title: 'SDG Launchpad - Skillzza Foundation', description: sdg.body },
  hero: {
    title: sdg.title,
    intro: sdg.body, // home
    primary: sdg.cta, // home: Submit an idea →
    secondary: 'From idea to scale',
    image: 'sl-hero',
    signal: 'launch',
  },
  steps: {
    id: 'launch',
    eyebrow: 'Idea to scale', // home
    title: 'Four steps up. Each one tested.',
    items: [
      { title: 'Idea', text: 'A problem you have seen up close, and a way to fix it.' },
      { title: 'Prototype', text: 'A first working version, built with mentors.' },
      { title: 'Pilot', text: 'Tried with real people in one place.' },
      { title: 'Scale', text: 'Taken to more schools, villages or cities.' },
    ],
  },
  goals: {
    eyebrow: 'The goals we start with',
    // home: "UN SDG 4 · 5 · 8"; names and colours are the UN's own.
    items: [
      { n: 4, name: 'Quality Education', color: '#C5192D' },
      { n: 5, name: 'Gender Equality', color: '#FF3A21' },
      { n: 8, name: 'Decent Work and Economic Growth', color: '#A21942' },
    ],
  },
  cta: { label: sdg.cta, href: '#get-involved', focus: youngPeople.id },
};
