// The six About Us pages, in menu order. Labels are the menu's own words.
// `ready` pages have their own route; until a page is built, its links keep the home-page
// section they pointed to before (`fallback`). A page with no ready route and no fallback is
// left out of every menu, so nothing ever leads to an empty page.
export const aboutPages = [
  {
    id: 'our-story',
    label: 'Our Story',
    path: '/about/our-story',
    accent: 'red',
    image: 'story-school',
    fallback: '#why-we-exist',
    ready: true,
  },
  {
    id: 'vision',
    label: 'Our Vision',
    path: '/about/vision-mission-values',
    accent: 'blue',
    image: 'vision-hero',
    fallback: '#why-we-exist',
    ready: true,
  },
  {
    id: 'mission-2030',
    label: 'Mission 2030',
    path: '/about/mission-2030',
    accent: 'gold',
    image: 'm30-hero',
    fallback: '#mission-2030',
    ready: true,
  },
  {
    id: 'leadership',
    label: 'Leadership & Governance',
    path: '/about/leadership',
    accent: 'navy',
    image: null, // no team photos yet: the next-page card shows the logo's petals instead
    fallback: null,
    ready: true,
  },
  {
    id: 'partners',
    label: 'Our Partners',
    path: '/about/partners',
    accent: 'orange',
    image: 'partners-hero',
    fallback: '#partners',
    ready: true,
  },
  {
    id: 'careers',
    label: 'Join Our Movement',
    path: '/about/careers',
    accent: 'violet',
    image: 'careers-hero',
    fallback: null,
    ready: true,
  },
];

export const aboutHref = (id) => {
  const page = aboutPages.find((p) => p.id === id);
  return page.ready ? page.path : page.fallback;
};

// Pages a visitor can actually reach right now, for the sub-nav.
export const linkedAboutPages = aboutPages.filter((p) => p.ready || p.fallback);

// The next built page after this one, looping round; null while this is the only one.
export const nextAboutPage = (id) => {
  const start = aboutPages.findIndex((p) => p.id === id);
  for (let step = 1; step < aboutPages.length; step++) {
    const page = aboutPages[(start + step) % aboutPages.length];
    if (page.ready) return page;
  }
  return null;
};
