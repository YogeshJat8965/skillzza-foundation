import { girlsWomen, labs, programmes } from '../content';
import { focusAreas } from '../about/focusAreas';
import { partnership } from './index';

// Copy for the three Education & Upskilling programme pages. Facts come from the approved home
// page text (marked "home"); nothing here adds a number or a claim the home page doesn't make.
// Anything we still need from the team is in [brackets].
const home = (id) => programmes.items.find((item) => item.id === id);
const area = (id) => focusAreas.find((a) => a.id === id);

const schools = home('skillzza-schools');
export const skillzzaSchools = {
  meta: {
    title: 'Skillzza Schools - Skillzza Foundation',
    description: schools.body,
  },
  hero: {
    title: schools.name,
    subtitle: schools.subtitle, // home
    intro:
      'AI, digital and creative learning, trained teachers and real labs. Free for government and low-income schools.',
    focus: [area('school-upskilling'), area('ai-upskilling')],
    primary: partnership.cta,
    secondary: labs.cta, // home
    images: { main: 'ss-hero', top: 'ss-slates', bottom: 'ss-smiles' },
  },
  goal: area('school-upskilling').goal,
  upgrades: {
    eyebrow: 'What changes',
    title: 'One school. Three upgrades.',
    steps: [
      {
        label: 'Students',
        title: 'Students learn by making things.',
        text: 'AI, digital and creative learning, built into the school week.',
        image: 'ss-students',
      },
      {
        label: 'Teachers',
        title: 'Teachers learn it first.',
        text: 'Professional development, so they can teach the new subjects with confidence.',
        image: 'ss-teachers',
      },
      {
        label: 'Labs',
        title: 'The lab comes to the school.',
        text: 'AI, virtual and innovation labs, set up inside the school.',
        image: 'ss-labs',
        labs: labs.items.map(({ id, title, accent }) => ({ id, title, accent })), // home
      },
    ],
  },
  free: {
    image: 'ss-free',
    line: 'Free for government and low-income schools.', // home
  },
};

const padho = home('padho-aage');
const scholarship = girlsWomen.items[0]; // home: Skillzza Scholarship
const cohorts = girlsWomen.items[1]; // home: Girls in Tech & AI cohorts
export const padhoAage = {
  meta: {
    title: 'Padho Aage - Girl Education - Skillzza Foundation',
    description: padho.body,
  },
  hero: {
    title: padho.name,
    subtitle: padho.subtitle, // home
    intro: 'Padho Aage means "study further". We help girls finish school, get into college and choose a career.',
    focus: [area('girl-education')],
    primary: girlsWomen.primaryCta, // home
    secondary: girlsWomen.secondaryCta, // home
    image: 'pa-hero',
    note: 'Class 11 to college',
  },
  goal: area('girl-education').goal,
  path: {
    eyebrow: 'Her path',
    title: 'We stay with her at every step.', // home: "we stay with her at every step"
    steps: [
      {
        label: 'Complete school',
        title: 'A scholarship, and a family on her side.',
        text: 'We sit down with her parents, so staying in school is a family decision.',
        image: 'pa-school',
      },
      {
        label: 'Enter college',
        title: 'Someone who has done it before.',
        text: 'A mentor to talk through courses, colleges and entrance exams with.',
        image: 'pa-college',
      },
      {
        label: 'Choose a career',
        title: cohorts.title, // home
        text: cohorts.body, // home
        image: 'pa-career',
      },
    ],
  },
  scholarship: {
    eyebrow: scholarship.title, // home
    value: 90,
    prefix: 'Up to',
    unit: '%',
    text: scholarship.body.replace(/^Up to 90% /, ''), // home, read on from the big "Up to 90%"
    cta: girlsWomen.primaryCta,
    image: 'pa-graduate',
  },
  sponsor: {
    title: girlsWomen.title, // home
    body: 'Help one more girl finish school, enter college and choose a career.',
    cta: girlsWomen.secondaryCta, // home
  },
};

const skillup = home('skillup-bharat');
export const skillupBharat = {
  meta: {
    title: 'SkillUp Bharat - Youth Skilling - Skillzza Foundation',
    description: skillup.body,
  },
  hero: {
    title: skillup.name,
    subtitle: skillup.subtitle, // home
    intro: 'Skills that get young people hired, with a government-recognised certificate at the end.',
    focus: [area('college-upskilling'), area('ai-upskilling')],
    primary: partnership.cta,
    secondary: 'See the skill tracks',
    // Who it's for (home: college students, ITI trainees and out-of-school young people).
    people: [
      { label: 'College students', image: 'su-college' },
      { label: 'ITI trainees', image: 'su-iti' },
      { label: 'Out-of-school youth', image: 'su-youth' },
    ],
  },
  goal: 'Every young person leaves with a skill an employer is hiring for.',
  tracks: {
    eyebrow: 'Four skill tracks',
    title: 'Pick a track. Leave with a skill.',
    hint: 'Tap a track',
    items: [
      {
        id: 'ai',
        name: 'AI',
        title: 'AI skills',
        text: 'Using AI tools for real work, and checking what they get wrong.',
        image: 'su-ai',
        accent: 'navy',
      },
      {
        id: 'digital',
        name: 'Digital',
        title: 'Digital skills',
        text: 'Computers, phones and repairs, online work and payments, and staying safe online.',
        image: 'su-digital',
        accent: 'blue',
      },
      {
        id: 'creative',
        name: 'Creative',
        title: 'Creative skills',
        text: 'Design, photography and video: work that people pay for.',
        image: 'su-creative',
        accent: 'orange',
      },
      {
        id: 'life',
        name: 'Life',
        title: 'Life skills',
        text: 'Speaking up, working in a team and walking into an interview ready.',
        image: 'su-life',
        accent: 'violet',
      },
    ],
  },
  certificate: {
    eyebrow: 'At the end',
    title: 'Government-recognised certification', // home
    text: 'Finish a track and get a certificate an employer can check.',
    issuer: 'Certified with [certifying body]',
    seal: 'SkillUp Bharat · Government-recognised · Certified · ',
  },
};
