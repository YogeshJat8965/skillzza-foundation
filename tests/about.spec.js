// About Us pages: every line of their copy (data/about/*.js) must reach the page, on desktop and phone.
import { expect, test } from '@playwright/test';
import { aboutPages, linkedAboutPages } from '../src/data/about/pages.js';
import { focusAreas } from '../src/data/about/focusAreas.js';
import { ourStory } from '../src/data/about/ourStory.js';
import { vision } from '../src/data/about/vision.js';
import { mission2030Page as m30 } from '../src/data/about/mission2030.js';
import { partnersPage as pp } from '../src/data/about/partners.js';
import { careers } from '../src/data/about/careers.js';
import { leadership } from '../src/data/about/leadership.js';

const normalise = (s) => s.replace(/\s+/g, ' ').trim();

const ourStoryLines = [
  ourStory.hero.title,
  ourStory.hero.intro,
  ourStory.gap.eyebrow,
  ourStory.gap.title,
  ...ourStory.gap.moments.map((m) => m.text),
  ourStory.gap.closing,
  ourStory.focus.eyebrow,
  ourStory.focus.title,
  ourStory.band.line,
  ...focusAreas.flatMap((a) => [a.name, `${ourStory.focus.goalLabel} ${a.goal}`, a.detail]),
  ...linkedAboutPages.map((p) => p.label),
];

const visionLines = [
  vision.hero.title,
  vision.hero.intro,
  vision.vision.eyebrow,
  vision.vision.statement,
  vision.vision.caption,
  vision.mission.eyebrow,
  vision.mission.text.map((part) => (typeof part === 'string' ? part : part.mark)).join(''),
  vision.mission.areasLabel,
  ...focusAreas.map((a) => a.name),
  vision.values.eyebrow,
  vision.values.title,
  ...vision.values.items.flatMap((v) => [v.title, v.text]),
];

const missionLines = [
  m30.hero.title,
  m30.hero.intro,
  ...m30.targets.items.flatMap((t) => [t.label]),
  m30.tracking.eyebrow,
  m30.tracking.title,
  m30.tracking.text,
  m30.alignments.eyebrow,
  ...m30.alignments.items,
];

const partnerLines = [
  pp.hero.title,
  pp.hero.intro,
  pp.types.eyebrow,
  pp.types.title,
  ...pp.types.items.map((t) => t.name),
  pp.gets.eyebrow,
  ...pp.gets.items.flatMap((g) => [g.title, g.text]),
  pp.ways.eyebrow,
  pp.ways.title,
  ...pp.ways.items.flatMap((w) => [w.audience, w.title, w.body]),
  pp.ways.cta,
];

const careerLines = [
  careers.hero.title,
  careers.hero.intro,
  careers.hero.primary,
  careers.reel.title,
  ...careers.reel.photos.map((p) => p.caption),
  careers.life.eyebrow,
  ...careers.life.points.flatMap((p) => [p.title, p.text]),
  careers.roles.title,
  careers.roles.empty,
  careers.fellow.eyebrow,
  careers.fellow.title,
  careers.fellow.body,
];

const leadershipLines = [
  leadership.hero.title,
  leadership.hero.intro,
  leadership.founder.eyebrow,
  leadership.founder.quote,
  leadership.team.title,
  leadership.board.title,
  ...leadership.governance.links.map((l) => l.label),
];

// On desktop one partner type's card is open at a time; the phone list shows them all.
const partnerCardLines = pp.types.items.flatMap((t) => [t.line, t.slot]);

const PAGES = [
  { name: 'Our Story', path: '/about/our-story', lines: ourStoryLines, title: ourStory.meta.title },
  {
    name: 'Vision, Mission & Values',
    path: '/about/vision-mission-values',
    lines: visionLines,
    title: vision.meta.title,
  },
  { name: 'Mission 2030', path: '/about/mission-2030', lines: missionLines, title: m30.meta.title },
  {
    name: 'Our Partners',
    path: '/about/partners',
    lines: partnerLines,
    mobileOnly: partnerCardLines,
    title: pp.meta.title,
  },
  { name: 'Careers', path: '/about/careers', lines: careerLines, title: careers.meta.title },
  { name: 'Leadership & Board', path: '/about/leadership', lines: leadershipLines, title: leadership.meta.title },
];

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  for (const about of PAGES) {
    test(`${about.name} shows all of its copy (${viewport.name})`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(() => sessionStorage.setItem('skz-intro-seen', '1'));
      await page.goto(about.path, { waitUntil: 'networkidle' });
      // Each page is its own lazily loaded chunk: wait for its last section, not just a quiet network.
      await page.locator('footer').waitFor();
      await page.addStyleTag({
        content: '* { text-transform: none !important; } .fa-detail { grid-template-rows: 1fr !important; }',
      });
      const text = normalise(await page.locator('main').evaluate((el) => el.textContent));
      const lines = viewport.name === 'mobile' ? [...about.lines, ...(about.mobileOnly ?? [])] : about.lines;
      const missing = lines.filter((line) => !text.includes(normalise(line)));
      expect(missing, `Missing from page:\n${missing.join('\n')}`).toEqual([]);
      await expect(page).toHaveTitle(about.title);
    });
  }
}

test('About menu links open the built pages', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem('skz-intro-seen', '1'));
  await page.goto('/', { waitUntil: 'networkidle' });
  for (const p of aboutPages.filter((p) => p.ready)) {
    await expect(page.locator(`#mega-about a.mega-link[href="${p.path}"]`)).toHaveCount(1);
  }
  await page.goto('/about', { waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/\/about\/our-story$/);
});
