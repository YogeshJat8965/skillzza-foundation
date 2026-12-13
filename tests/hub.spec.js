// Pages behind navbar links that used to go nowhere (data/hub.js): all their copy must reach the
// page, and no clickable navbar or footer link may be a dead "#".
import { expect, test } from '@playwright/test';
import { communityProjects as cp, howToApply as ha, newsEvents as ne, reports as rp } from '../src/data/hub.js';
import { navigation } from '../src/data/navigation.js';

const normalise = (s) => s.replace(/\s+/g, ' ').trim();
const heroLines = (hero) => [hero.title, hero.subtitle, hero.intro, hero.primary, hero.secondary].filter(Boolean);
const closingLines = (c) => [c.title, c.body, c.cta];

const PAGES = [
  {
    name: 'Eligibility & How to Apply',
    path: '/scholarships/how-to-apply',
    title: ha.meta.title,
    lines: [
      ...heroLines(ha.hero),
      ha.eligibility.title,
      ...ha.eligibility.items.map((i) => i.text),
      ha.eligibility.girls.text,
      ha.steps.title,
      ...ha.steps.items.flatMap((s) => [s.title, s.text, s.detail].filter(Boolean)),
      ...closingLines(ha.closing),
    ],
  },
  {
    name: 'Community Projects',
    path: '/impact/community-projects',
    title: cp.meta.title,
    lines: [
      ...heroLines(cp.hero),
      cp.board.title,
      ...cp.board.items.flatMap((i) => [i.title, i.text, i.link.label]),
      ...cp.where.states,
      cp.stories.title,
      ...cp.stories.items.flatMap((s) => [s.title, s.place, s.text]),
      ...closingLines(cp.closing),
    ],
  },
  {
    name: 'Reports & Publications',
    path: '/impact/reports',
    title: rp.meta.title,
    lines: [
      ...heroLines(rp.hero),
      rp.publications.title,
      ...rp.publications.items.flatMap((i) => [i.title, i.status, i.note].filter(Boolean)),
      rp.quote.title,
      rp.quote.body,
      rp.transparency.title,
      ...rp.transparency.rows.flatMap((r) => [r.label, r.value, r.note, r.link?.label].filter(Boolean)),
      ...closingLines(rp.closing),
    ],
  },
  {
    name: 'News & Events',
    path: '/impact/news-and-events',
    title: ne.meta.title,
    lines: [
      ...heroLines(ne.hero),
      ne.events.title,
      ...ne.events.items.flatMap((e) => [e.title, e.text, e.link.label]),
      ne.newsroom.title,
      ne.newsroom.body,
      ne.newsroom.media.value,
      ...closingLines(ne.closing),
    ],
  },
];

const open = async (page, path, viewport = { width: 1440, height: 900 }) => {
  await page.setViewportSize(viewport);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => sessionStorage.setItem('skz-intro-seen', '1'));
  await page.goto(path, { waitUntil: 'networkidle' });
  await page.locator('footer').waitFor();
};

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  for (const hub of PAGES) {
    test(`${hub.name} shows all of its copy (${viewport.name})`, async ({ page }) => {
      await open(page, hub.path, viewport);
      await page.addStyleTag({ content: '* { text-transform: none !important; }' });
      const text = normalise(await page.locator('main').evaluate((el) => el.textContent));
      const missing = hub.lines.filter((line) => !text.includes(normalise(line)));
      expect(missing, `Missing from page:\n${missing.join('\n')}`).toEqual([]);
      await expect(page).toHaveTitle(hub.title);
    });
  }
}

test('every navbar link goes somewhere', async ({ page }) => {
  const dead = navigation.flatMap((m) => m.groups.flatMap((g) => g.links)).filter((l) => !l.href || l.href === '#');
  expect(dead.map((l) => l.label)).toEqual([]);

  await open(page, '/');
  await expect(page.locator('[id^="mega-"] a[href="#"]')).toHaveCount(0);
  await expect(page.locator('#mobile-menu a[href="#"]')).toHaveCount(0);
  for (const hub of PAGES) {
    await expect(page.locator(`[id^="mega-"] a[href="${hub.path}"]`)).toHaveCount(1);
  }
  await expect(page.locator('footer a[href="#"]')).toHaveCount(0);
});

test('menu roots and footer transparency links land in the right place', async ({ page }) => {
  await open(page, '/scholarships');
  await expect(page).toHaveURL(/\/#girls-women-first$/);
  await open(page, '/impact');
  await expect(page).toHaveURL(/\/#impact$/);

  for (const id of ['annual-reports', 'financial-statements', 'transparency', 'board', 'grievance']) {
    await open(page, `/impact/reports#${id}`);
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});
