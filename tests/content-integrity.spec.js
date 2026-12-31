// The page must show the client's words exactly - nothing changed, nothing missing, nothing added.
import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { FACTS, fact } from '../src/data/facts.js';
import { navigation, contactCta } from '../src/data/navigation.js';

const root = path.resolve(import.meta.dirname, '..');
const normalise = (s) => s.replace(/\s+/g, ' ').trim();

// content.txt = the home copy from src/data/home.js (ma'am's 29 Dec 2026 content) + the footer.
// Photo notes are art direction, not copy.
// Facts in facts.js may show a demo or real value in place of the client's [placeholder]: pair
// every placeholder string with what the page shows now, field by field.
const factPairs = [];
const pair = (placeholder, value) => {
  if (typeof placeholder === 'string') factPairs.push([placeholder, value]);
  else if (placeholder && typeof placeholder === 'object')
    for (const key of Object.keys(placeholder)) pair(placeholder[key], value?.[key]);
};
for (const key of Object.keys(FACTS)) pair(FACTS[key].placeholder, fact(key));
const withFacts = (line) =>
  factPairs.reduce((out, [placeholder, value]) => (value ? out.replaceAll(placeholder, value) : out), line);

const contentLines = fs
  .readFileSync(path.join(root, 'content.txt'), 'utf8')
  .split('\n')
  .map(normalise)
  .filter((line) => line && !/^\[(Hero photo|Photo)/.test(line))
  .map(withFacts);
// Two stats share the placeholder "[000+]", so every current fact value is also allowed text.
const factValues = factPairs.map(([, value]) => value).filter((v) => typeof v === 'string');

const navStrings = navigation.flatMap((item) => [
  item.label,
  item.title,
  item.description,
  item.cta.label,
  ...item.groups.flatMap((g) => [g.label, ...g.links.map((l) => l.label)]),
]);
navStrings.push(contactCta.label);

// Invisible accessibility text approved by the client (only the skip link can become visible, on focus).
const APPROVED_EXTRAS = ['Skip to content'];

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('skz-intro-seen', '1'));
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('footer').waitFor();
  // Compare the words as written: uppercase eyebrows are a CSS style, not a change to the copy.
  await page.addStyleTag({ content: '* { text-transform: none !important; }' });
});

test('every line of content.txt appears verbatim', async ({ page }) => {
  // Rolling digits are a visual copy of each number; read the plain value that sits beside them instead.
  await page.addStyleTag({ content: '.odo [aria-hidden="true"] { display: none !important; }' });
  const placeholders = await page.$$eval('[placeholder]', (els) => els.map((el) => el.getAttribute('placeholder')));
  // Copy behind tabs (What we do) shows one card at a time: open each tab and read its card too.
  const tabbed = [];
  for (const tab of await page.locator('main [role="tab"]').all()) {
    await tab.click();
    const panel = page.locator(`[id="${await tab.getAttribute('aria-controls')}"]`);
    await expect(panel).toBeVisible();
    tabbed.push(await panel.innerText());
  }
  const text = normalise([await page.locator('body').innerText(), ...tabbed, ...placeholders].join(' '));
  const missing = contentLines.filter((line) => !text.includes(line));
  expect(missing, `Missing from page:\n${missing.join('\n')}`).toEqual([]);
});

test('every navigation menu shows its screenshot text verbatim', async ({ page }) => {
  for (const item of navigation) {
    await page.getByRole('button', { name: item.label, exact: true }).click();
    const panel = page.locator(`#mega-${item.id}`);
    await expect(panel).toBeVisible();
    let text = normalise(await panel.innerText());
    // "tabs" menus show one group's links at a time: hover each option and collect them all
    if (item.tabs) {
      const tabs = panel.locator('.mega-tab');
      for (let t = 0; t < (await tabs.count()); t++) {
        await tabs.nth(t).hover();
        await expect(panel.locator(`#mega-${item.id}-${t}`)).toBeVisible();
        text += ` ${normalise(await panel.innerText())}`;
      }
    }
    const expected = [
      item.title,
      item.description,
      item.cta.label,
      ...item.groups.flatMap((g) => [g.label, ...g.links.map((l) => l.label)]),
    ];
    const missing = expected.filter((s) => !text.includes(s));
    expect(missing, `${item.label} menu is missing:\n${missing.join('\n')}`).toEqual([]);
    await page.keyboard.press('Escape');
  }
});

test('no visible text exists that is not in the content', async ({ page }) => {
  const corpus = normalise([...contentLines, ...factValues, ...navStrings, ...APPROVED_EXTRAS].join(' \n '));
  const fragments = await page.evaluate(() => {
    const out = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent.replace(/\s+/g, ' ').trim();
      const el = node.parentElement;
      if (!text || !el || el.closest('script, style, noscript')) continue;
      if (!el.checkVisibility({ checkVisibilityCSS: true })) continue;
      out.push(text);
    }
    return out;
  });
  const extra = [...new Set(fragments)].filter((t) => !corpus.includes(t));
  expect(extra, `Text on the page that is not in the content:\n${extra.join('\n')}`).toEqual([]);
});
