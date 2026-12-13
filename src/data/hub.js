import {
  careerToCampus,
  donate,
  getInvolved,
  girlsWomen,
  hero as homeHero,
  impact,
  newsletter,
  programmes,
  whyDifferent,
  youngFounders,
} from './content';

// Pages for navbar links that had nowhere to go: one under Scholarships, three under Impact.
// Facts come from the approved home page text (marked "home"); whatever the home page doesn't
// say stays a [bracket placeholder] until ma'am sends the real detail.
export const hubPages = [
  {
    id: 'how-to-apply',
    menu: 'scholarships',
    label: 'Eligibility & How to Apply',
    accent: 'violet',
    image: 'sch-hero',
  },
  { id: 'community-projects', menu: 'impact', label: 'Community Projects', accent: 'gold', image: 'cp-hero' },
  { id: 'reports', menu: 'impact', label: 'Reports & Publications', accent: 'navy' },
  { id: 'news-and-events', menu: 'impact', label: 'News & Events', accent: 'red', image: 'news-hero' },
].map((page) => ({ ...page, path: `/${page.menu}/${page.id}` }));

export const hubPath = (id) => hubPages.find((p) => p.id === id).path;

// The next page in the same menu, looping; null when the menu has only this one.
export const nextHubPage = (id) => {
  const page = hubPages.find((p) => p.id === id);
  const siblings = hubPages.filter((p) => p.menu === page.menu);
  if (siblings.length < 2) return null;
  return siblings[(siblings.indexOf(page) + 1) % siblings.length];
};

const scholarship = girlsWomen.items[0]; // home: Skillzza Scholarship
const csr = getInvolved.items.find((i) => i.id === 'csr');
const employers = getInvolved.items.find((i) => i.id === 'employers');
const why = (n) => whyDifferent.items.find((i) => i.n === n);

export const howToApply = {
  meta: {
    title: 'Scholarship Eligibility & How to Apply - Skillzza Foundation',
    description: scholarship.body,
  },
  hero: {
    title: 'Eligibility & How to Apply',
    subtitle: scholarship.title, // home
    intro: scholarship.body, // home
    primary: girlsWomen.primaryCta, // home: Apply for scholarship
    secondary: 'Check who can apply',
    image: 'sch-hero',
    badge: { prefix: 'Up to', value: 90, unit: '%', label: 'JEE & NEET' }, // home
  },
  eligibility: {
    eyebrow: 'Who can apply',
    title: 'Four things to check.',
    items: [
      { text: 'You are preparing for JEE or NEET.' }, // home
      { text: 'Your family is from an underprivileged background.' }, // home
      { text: '[Class or year of study]', pending: true },
      { text: '[Family income limit]', pending: true },
    ],
    girls: {
      text: 'Girls and women are at the heart of every programme we run.', // home
      link: 'See Padho Aage',
    },
  },
  steps: {
    eyebrow: 'How to apply',
    title: 'From form to first class.',
    stamp: 'Up to 90%',
    items: [
      { title: 'Apply', text: 'Fill in the scholarship form.', detail: '[Form link]' },
      { title: 'Documents', text: 'Keep these ready.', detail: '[Marksheet, income certificate, ID]' },
      { title: 'Selection', text: 'We go through every application.', detail: '[How students are selected]' },
      { title: 'Start', text: 'Begin JEE or NEET preparation with up to 90% of the fee covered.' }, // home
    ],
  },
  closing: {
    title: 'Questions before you apply?',
    body: 'Write to us or call. We will help you through the form.',
    cta: girlsWomen.primaryCta, // home
  },
};

export const communityProjects = {
  meta: {
    title: 'Community Projects - Skillzza Foundation',
    description: 'Work young people and partners do with the people around them, in villages, towns and city wards.',
  },
  hero: {
    title: 'Community Projects',
    intro: 'Work young people and partners do with the people around them, in villages, towns and city wards.',
    primary: homeHero.primaryCta, // home: Partner with us
    secondary: 'See the kinds of projects',
    images: ['cp-hero', 'cp-planting', 'cp-cleanup'],
  },
  board: {
    eyebrow: 'On the project board',
    title: 'Four kinds of projects.',
    items: [
      {
        id: 'labs',
        title: 'Labs in the community',
        text: 'Labs set up where young people live, not only where they study.', // home: labs in communities
        link: { label: 'See Skillzza Labs', href: '#labs' },
      },
      {
        id: 'chapters',
        title: 'Campus chapters and volunteers',
        text: 'Students who run drives and lend a hand in their own towns.', // home: volunteer, campus chapter
        link: { label: 'Changemaker Fellowship', href: '/programmes/changemaker-fellowship' },
      },
      {
        id: 'ai',
        title: 'AI for local problems',
        text: 'Young builders using AI on water, farms, health and floods near them.', // home: AI for Impact
        link: { label: 'AI for Sustainable Development', href: '/programmes/ai-for-sustainable-development' },
      },
      {
        id: 'district',
        title: 'Adopt a district',
        text: 'One partner funds the full Learn–Earn–Lead pathway in one district.', // home: CSR
        link: { label: 'Talk to us', href: '#get-involved', focus: 'csr' },
      },
    ],
  },
  where: {
    eyebrow: impact.activeLabel, // home: Active in
    states: impact.states, // home
    link: 'See the map',
  },
  stories: {
    eyebrow: 'Project stories',
    title: 'The first write-ups are on their way.',
    items: [
      { title: '[Project name]', place: '[District, State]', text: '[What changed, in one line]' },
      { title: '[Project name]', place: '[District, State]', text: '[What changed, in one line]' },
      { title: '[Project name]', place: '[District, State]', text: '[What changed, in one line]' },
    ],
  },
  closing: { title: csr.title, body: csr.body, cta: csr.cta, focus: csr.id }, // home
};

export const reports = {
  meta: {
    title: 'Reports & Publications - Skillzza Foundation',
    description: why('01').body,
  },
  hero: {
    title: 'Reports & Publications',
    subtitle: why('01').title, // home: Outcomes, not attendance
    intro: why('01').body, // home
    primary: 'Request a copy',
    secondary: 'Registrations & governance',
  },
  publications: {
    eyebrow: 'Publications',
    title: 'What we publish.',
    request: 'Request a copy',
    items: [
      { id: 'annual-reports', title: 'Annual Report', year: '[Year]', status: 'Being prepared', tone: 'navy' },
      {
        id: 'impact-report',
        title: 'Impact Report',
        year: '[Year]',
        status: 'Being prepared',
        note: impact.meta, // home: data as of …, independently verified …
        tone: 'gold',
      },
      {
        id: 'financial-statements',
        title: 'Financial Statements',
        year: '[Financial year]',
        status: 'Being prepared',
        tone: 'blue',
      },
      {
        id: 'programme-designs',
        title: 'Programme Designs',
        year: 'For partners',
        status: 'On request',
        note: programmes.partnership.body, // home
        cta: { label: programmes.partnership.cta, href: '#get-involved' }, // home
        tone: 'red',
      },
    ],
  },
  quote: { title: why('02').title, body: why('02').body }, // home: Every rupee, visible
  transparency: {
    eyebrow: 'Registrations & governance',
    title: 'Registered, and open about it.',
    rows: [
      { id: 'reg-12a', label: '12A registration', value: '[Registration number]' },
      { id: 'reg-80g', label: '80G registration', value: '[Registration number]', note: donate.note }, // home
      { id: 'reg-csr1', label: 'CSR-1 registration', value: '[Registration number]' },
      { id: 'board', label: 'Board & governance', link: { label: 'Meet the leadership', href: '/about/leadership' } },
      { id: 'grievance', label: 'Grievance redressal', value: '[Grievance officer name and email]' },
    ],
  },
  closing: {
    title: newsletter.title, // home
    body: newsletter.body, // home
    cta: newsletter.cta, // home
  },
};

export const newsEvents = {
  meta: {
    title: 'News & Events - Skillzza Foundation',
    description: 'What is coming up, and what just happened, across Skillzza Foundation.',
  },
  hero: {
    title: 'News & Events',
    intro: 'What is coming up, and what just happened.',
    primary: 'Get updates by email',
    secondary: 'See the events',
    image: 'news-hero',
    next: { date: '[Date]', title: youngFounders.items[3] }, // home: National pitch day
  },
  events: {
    eyebrow: 'Events we run',
    title: 'Where you can meet us.',
    items: [
      {
        title: youngFounders.items[3], // home: National pitch day
        text: 'Once a year, young founders pitch on a national stage.',
        link: { label: 'Young Founders', href: '/programmes/young-founders' },
      },
      {
        title: youngFounders.items[0], // home: Innovation challenges
        text: 'School and college teams take on a real problem.',
        link: { label: 'Young Founders', href: '/programmes/young-founders' },
      },
      {
        title: careerToCampus.items[3], // home: Campus hiring days
        text: 'Employers come to the campus to interview and hire.',
        link: { label: 'Career-to-Campus', href: '/programmes/career-to-campus' },
      },
      {
        title: careerToCampus.items[0], // home: Industry masterclasses
        text: 'People who do the job teach the class.',
        link: { label: 'Career-to-Campus', href: '/programmes/career-to-campus' },
      },
    ],
  },
  newsroom: {
    eyebrow: 'Newsroom',
    title: 'The first news from the field is on its way.',
    body: newsletter.body, // home
    cta: newsletter.cta, // home: Subscribe
    media: { label: 'Media enquiries', value: '[Media contact email]' },
  },
  closing: { title: employers.title, body: employers.body, cta: employers.cta, focus: employers.id }, // home
};
