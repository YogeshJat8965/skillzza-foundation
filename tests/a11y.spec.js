import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = [
  '/',
  '/about/our-story',
  '/about/vision-mission-values',
  '/about/mission-2030',
  '/about/partners',
  '/about/careers',
  '/about/leadership',
  '/programmes/skillzza-schools',
  '/programmes/padho-aage',
  '/programmes/skillup-bharat',
  '/programmes/career-to-campus',
  '/programmes/her-rise',
  '/programmes/young-founders',
  '/programmes/changemaker-fellowship',
  '/programmes/ai-for-sustainable-development',
  '/programmes/salus-ai',
  '/programmes/ai-for-good-fellowships',
  '/programmes/sdg-launchpad',
  '/scholarships/how-to-apply',
  '/impact/community-projects',
  '/impact/reports',
  '/impact/news-and-events',
  '/contact',
  '/enquiry',
];
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

for (const path of PAGES)
  for (const viewport of VIEWPORTS) {
    test(`no WCAG 2.2 AA violations on ${path} (${viewport.name})`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(() => sessionStorage.setItem('skz-intro-seen', '1'));
      await page.goto(path, { waitUntil: 'networkidle' });
      await page.locator('footer').waitFor();
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const summary = results.violations.map(
        (v) =>
          `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes
            .slice(0, 4)
            .map((n) => n.target.join(' '))
            .join('\n  ')}`,
      );
      expect(summary, summary.join('\n\n')).toEqual([]);
    });
  }
