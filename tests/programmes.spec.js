// Programme pages: every line of their copy (data/programmes/*.js) must reach the page, on desktop
// and phone, and the menu must lead to the pages that are built.
import { expect, test } from '@playwright/test';
import { programmePages } from '../src/data/programmes/index.js';
import { padhoAage, skillupBharat, skillzzaSchools } from '../src/data/programmes/education.js';
import { careerToCampus as c2c, herRisePage as hr } from '../src/data/programmes/careers.js';
import { changemakerPage as cf, youngFoundersPage as yf } from '../src/data/programmes/enterprise.js';
import {
  aiFellowshipsPage as ag,
  aiSustainablePage as sd,
  salusPage as sa,
  sdgLaunchpadPage as sl,
} from '../src/data/programmes/ai.js';

const normalise = (s) => s.replace(/\s+/g, ' ').trim();

const heroLines = (hero, goal, focus = hero.focus) =>
  [hero.title, hero.subtitle, hero.intro, ...focus.map((a) => a.name), goal].filter(Boolean);
const joined = (t) => Object.values(t).join('');
const aiLines = (pg) => [...heroLines(pg.hero, pg.goal, pg.focus), pg.band.title, pg.band.body, pg.cta.label];

const PAGES = [
  {
    name: 'Skillzza Schools',
    path: '/programmes/skillzza-schools',
    title: skillzzaSchools.meta.title,
    lines: [
      ...heroLines(skillzzaSchools.hero, skillzzaSchools.goal),
      skillzzaSchools.upgrades.title,
      ...skillzzaSchools.upgrades.steps.flatMap((s) => [s.title, s.text, ...(s.labs ?? []).map((l) => l.title)]),
      skillzzaSchools.free.line,
    ],
  },
  {
    name: 'Padho Aage',
    path: '/programmes/padho-aage',
    title: padhoAage.meta.title,
    lines: [
      ...heroLines(padhoAage.hero, padhoAage.goal),
      padhoAage.path.title,
      ...padhoAage.path.steps.flatMap((s) => [s.label, s.title, s.text]),
      padhoAage.scholarship.eyebrow,
      padhoAage.scholarship.text,
      padhoAage.sponsor.title,
      padhoAage.sponsor.body,
    ],
  },
  {
    name: 'SkillUp Bharat',
    path: '/programmes/skillup-bharat',
    title: skillupBharat.meta.title,
    lines: [
      ...heroLines(skillupBharat.hero, skillupBharat.goal),
      ...skillupBharat.hero.people.map((p) => p.label),
      skillupBharat.tracks.title,
      ...skillupBharat.tracks.items.flatMap((t) => [t.title, t.text]),
      skillupBharat.certificate.title,
      skillupBharat.certificate.text,
    ],
  },
  {
    name: 'Career-to-Campus',
    path: '/programmes/career-to-campus',
    title: c2c.meta.title,
    lines: [
      ...heroLines({ ...c2c.hero, subtitle: c2c.hero.title }, c2c.goal),
      c2c.map.title,
      // The map shows one stop's card at a time; every stop is named on its pin.
      ...c2c.map.stops.map((s) => s.title),
      c2c.map.stops[0].text,
      c2c.where.title.before + c2c.where.title.mark,
      c2c.where.text,
      ...c2c.where.items.map((i) => i.label),
    ],
  },
  {
    name: 'Her Rise',
    path: '/programmes/her-rise',
    title: hr.meta.title,
    lines: [
      ...heroLines(hr.hero, hr.goal),
      ...hr.skills.items.map((s) => s.text),
      hr.doors.title,
      ...hr.doors.items.flatMap((d) => [d.title, d.text]),
      hr.places.line,
      hr.places.note,
      ...hr.places.items.map((p) => p.label),
    ],
  },
  {
    name: 'Young Founders',
    path: '/programmes/young-founders',
    title: yf.meta.title,
    lines: [
      ...heroLines(yf.hero, yf.goal),
      yf.launch.title,
      ...yf.launch.stages.flatMap((s) => [s.title, s.text]),
      joined(yf.statement.title),
      ...yf.statement.kit,
      yf.statement.note,
    ],
  },
  {
    name: 'Changemaker Fellowship',
    path: '/programmes/changemaker-fellowship',
    title: cf.meta.title,
    lines: [
      ...heroLines(cf.hero, cf.goal),
      cf.loop.title,
      // The loop shows one role's card at a time; every role is named on its button.
      ...cf.loop.nodes.map((n) => n.title),
      cf.loop.nodes[0].text,
      cf.loop.back,
      ...cf.glance.items.flatMap((i) => [i.label, i.value]),
      cf.closing.title,
      cf.closing.body,
    ],
  },
  {
    name: 'AI for Sustainable Development',
    path: '/programmes/ai-for-sustainable-development',
    title: sd.meta.title,
    lines: [...aiLines(sd), sd.areas.title, ...sd.areas.items.flatMap((i) => [i.title, i.text])],
  },
  {
    name: 'Salus AI',
    path: '/programmes/salus-ai',
    title: sa.meta.title,
    lines: [...aiLines(sa), sa.meaning, sa.areas.title, ...sa.areas.items.flatMap((i) => [i.title, i.text])],
  },
  {
    name: 'AI for Good Fellowships',
    path: '/programmes/ai-for-good-fellowships',
    title: ag.meta.title,
    lines: [
      ...aiLines(ag),
      ag.steps.title,
      ...ag.steps.items.flatMap((i) => [i.title, i.text]),
      ag.who.line,
      ...ag.glance.items.flatMap((i) => [i.label, i.value]),
    ],
  },
  {
    name: 'SDG Launchpad',
    path: '/programmes/sdg-launchpad',
    title: sl.meta.title,
    lines: [
      ...aiLines(sl),
      sl.steps.title,
      ...sl.steps.items.flatMap((i) => [i.title, i.text]),
      ...sl.goals.items.map((g) => g.name),
    ],
  },
];

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  for (const prog of PAGES) {
    test(`${prog.name} shows all of its copy (${viewport.name})`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(() => sessionStorage.setItem('skz-intro-seen', '1'));
      await page.goto(prog.path, { waitUntil: 'networkidle' });
      await page.locator('footer').waitFor();
      await page.addStyleTag({ content: '* { text-transform: none !important; }' });
      const text = normalise(await page.locator('main').evaluate((el) => el.textContent));
      const missing = prog.lines.filter((line) => !text.includes(normalise(line)));
      expect(missing, `Missing from page:\n${missing.join('\n')}`).toEqual([]);
      await expect(page).toHaveTitle(prog.title);
    });
  }
}

test('Programmes menu links open the built pages', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem('skz-intro-seen', '1'));
  await page.goto('/', { waitUntil: 'networkidle' });
  for (const p of programmePages.filter((p) => p.ready)) {
    await expect(page.locator(`#mega-programmes a.mega-link[href="${p.path}"]`)).toHaveCount(1);
  }
  await page.goto('/programmes', { waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/\/#programmes$/);
});
