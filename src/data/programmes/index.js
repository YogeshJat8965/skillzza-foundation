import { programmes } from '../content';

// Every programme in the Programmes menu, in menu order, with the group it sits in.
// `ready` programmes have their own page at /programmes/<id>. Until a page is built, its links
// keep pointing at the home-page section they used before (`fallback`), so nothing leads to an
// empty page.
export const programmeGroups = [
  { id: 'education', label: 'Education & Upskilling', accent: 'blue' },
  { id: 'careers', label: 'Employability & Careers', accent: 'orange' },
  { id: 'enterprise', label: 'Entrepreneurship & Innovation', accent: 'red' },
  { id: 'ai', label: 'AI for Impact', accent: 'navy' },
];

export const programmePages = [
  {
    id: 'skillzza-schools',
    label: 'Skillzza Schools',
    group: 'education',
    accent: 'blue',
    image: 'ss-hero',
    fallback: { href: '#programmes', focus: 'skillzza-schools' },
    ready: true,
  },
  {
    id: 'padho-aage',
    label: 'Padho Aage',
    group: 'education',
    accent: 'violet',
    image: 'pa-hero',
    fallback: { href: '#programmes', focus: 'padho-aage' },
    ready: true,
  },
  {
    id: 'skillup-bharat',
    label: 'SkillUp Bharat',
    group: 'education',
    accent: 'gold',
    image: 'su-college',
    fallback: { href: '#programmes', focus: 'skillup-bharat' },
    ready: true,
  },
  {
    id: 'career-to-campus',
    label: 'Career-to-Campus',
    group: 'careers',
    accent: 'orange',
    image: 'c2c-hero',
    fallback: { href: '#programmes', focus: 'career-to-campus' },
    ready: true,
  },
  {
    id: 'her-rise',
    label: 'Her Rise',
    group: 'careers',
    accent: 'red',
    image: 'hr-hero',
    fallback: { href: '#programmes', focus: 'her-rise' },
    ready: true,
  },
  {
    id: 'young-founders',
    label: 'Young Founders',
    group: 'enterprise',
    accent: 'red',
    image: 'yf-hero',
    fallback: { href: '#programmes', focus: 'young-founders' },
    ready: true,
  },
  {
    id: 'changemaker-fellowship',
    label: 'Changemaker Fellowship',
    group: 'enterprise',
    accent: 'violet',
    image: 'cf-hero',
    fallback: { href: '#pathway', focus: 'lead' },
    ready: true,
  },
  {
    id: 'ai-for-sustainable-development',
    label: 'AI for Sustainable Development',
    group: 'ai',
    accent: 'navy',
    image: 'sd-hero',
    fallback: { href: '#ai-for-impact', focus: 'ai-sustainable' },
    ready: true,
  },
  {
    id: 'salus-ai',
    label: 'Salus AI',
    group: 'ai',
    accent: 'navy',
    image: 'sa-hero',
    fallback: { href: '#ai-for-impact', focus: 'salus-ai' },
    ready: true,
  },
  {
    id: 'ai-for-good-fellowships',
    label: 'AI for Good Fellowships',
    group: 'ai',
    accent: 'navy',
    image: 'ag-hero',
    fallback: { href: '#ai-for-impact', focus: 'ai-for-good' },
    ready: true,
  },
  {
    id: 'sdg-launchpad',
    label: 'SDG Launchpad',
    group: 'ai',
    accent: 'navy',
    image: 'sl-hero',
    fallback: { href: '#ai-for-impact', focus: 'sdg-launchpad' },
    ready: true,
  },
].map((page) => ({ ...page, path: `/programmes/${page.id}`, ready: Boolean(page.ready) }));

const byId = new Map(programmePages.map((page) => [page.id, page]));

export const getProgramme = (id) => byId.get(id);
export const getGroup = (id) => programmeGroups.find((group) => group.id === id);

// Where a link to this programme should go right now: its page, or the old home section.
export const programmeLink = (id) => {
  const page = byId.get(id);
  return page.ready ? { href: page.path } : { ...page.fallback };
};

// Links that still use a home-page anchor (footer, home cards) move to the programme's own page
// once it exists. Anything else is left as it was.
export const resolveProgrammeLink = (link) => {
  const page = link.focus && byId.get(link.focus);
  return page?.ready ? { ...link, href: page.path, focus: undefined } : link;
};

// The next built programme after this one, looping round; null while this is the only one.
export const nextProgramme = (id) => {
  const start = programmePages.findIndex((page) => page.id === id);
  for (let step = 1; step < programmePages.length; step++) {
    const page = programmePages[(start + step) % programmePages.length];
    if (page.ready) return page;
  }
  return null;
};

// The partnership ask that closes every programme page (home).
export const partnership = programmes.partnership;
