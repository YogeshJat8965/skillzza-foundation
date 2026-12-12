import { mission2030 as homeMission, whyWeExist } from '../content';

// Mission 2030 page copy. The four targets, the page title and the tracking lines are the
// approved home-page words; each target adds only its photo and the focus areas that drive it.
const TARGETS = {
  'young Indians skilled': {
    image: 'target-skilled',
    areas: ['school-upskilling', 'college-upskilling', 'ai-upskilling'],
  },
  'girls kept in school & college': { image: 'target-girls', areas: ['girl-education'] },
  'first jobs unlocked': { image: 'target-jobs', areas: ['college-upskilling', 'ai-upskilling'] },
  'women- & youth-led enterprises': { image: 'target-enterprise', areas: ['women-empowerment'] },
};

export const mission2030Page = {
  meta: {
    title: 'Mission 2030 - Skillzza Foundation',
    description: 'The four targets Skillzza Foundation has set for 2030, and the focus areas working towards each one.',
  },
  hero: {
    title: homeMission.title, // home
    intro: "Four numbers we've set for 2030. We publish them so we can be held to them.",
    image: 'm30-hero',
  },
  targets: {
    areasLabel: 'Driven by',
    items: homeMission.stats.map((stat) => ({ ...stat, ...TARGETS[stat.label] })),
  },
  tracking: {
    eyebrow: "How we'll keep track",
    title: 'Every step is tracked, so no one falls through the cracks.', // home (Pathway)
    text: 'Partners and donors get a live impact view of the learners, campuses and districts they fund.', // home
    image: 'm30-track',
  },
  alignments: {
    eyebrow: "In step with India's goals",
    items: whyWeExist.alignments, // home
  },
};
