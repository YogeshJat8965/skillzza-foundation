// The site's forms: every "talk to us" button opens the enquiry form with its topic picked, the
// scholarship buttons open the application, and both send (EmailJS is faked without keys).
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { enquiry, formStatus, newsletterStatus, scholarship } from '../src/data/forms.js';

const open = async (page, path = '/', viewport = { width: 1440, height: 900 }) => {
  await page.setViewportSize(viewport);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => sessionStorage.setItem('skz-intro-seen', '1'));
  await page.goto(path, { waitUntil: 'networkidle' });
  await page.locator('footer').waitFor();
};
const dialog = (page) => page.locator('dialog.fm');
const click = (page, selector) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => el.click());

test('Contact Us opens the enquiry form, which sends and closes', async ({ page }) => {
  await open(page);
  await page.locator('.nav-contact').click();
  await expect(dialog(page)).toBeVisible();
  await expect(dialog(page).getByRole('heading', { name: enquiry.title })).toBeVisible();
  await expect(dialog(page).locator('input[name=topic]:checked')).toHaveValue('general');

  // Required fields stop an empty send.
  await dialog(page).getByRole('button', { name: enquiry.submit }).click();
  await expect(dialog(page).locator('.fm-done')).toHaveCount(0);

  await dialog(page).getByLabel(enquiry.fields.name).fill('Riya Sharma');
  await dialog(page).getByLabel(enquiry.fields.email).fill('riya@example.com');
  await dialog(page).getByLabel(enquiry.fields.message).fill('We would like to fund a lab.');
  await dialog(page).getByRole('button', { name: enquiry.submit }).click();
  await expect(dialog(page).getByText(formStatus.sentTitle('Riya'))).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog(page)).toBeHidden();
});

test('each Get involved card opens the form on its own topic', async ({ page }) => {
  await open(page);
  for (const id of ['csr', 'government', 'employers', 'young-people']) {
    await click(page, `a.involve-link[data-focus="${id}"]`);
    await expect(dialog(page).locator('input[name=topic]:checked')).toHaveValue(id);
    await dialog(page).getByRole('button', { name: formStatus.closeLabel }).click();
    await expect(dialog(page)).toBeHidden();
  }
  await click(page, '.donate-ctas a');
  await expect(dialog(page).locator('input[name=topic]:checked')).toHaveValue('donate');
  await expect(dialog(page).getByRole('heading', { name: enquiry.headings.donate.title })).toBeVisible();
});

test('Apply for scholarship opens the application on the scholarship page', async ({ page }) => {
  await open(page, '/scholarships/how-to-apply', { width: 390, height: 844 });
  await click(page, '.page-hero a[href="#apply-scholarship"]');
  await expect(dialog(page).getByRole('heading', { name: scholarship.title })).toBeVisible();
  const f = scholarship.fields;
  await dialog(page).getByRole('radio', { name: 'NEET' }).check();
  await dialog(page).getByLabel(f.name).fill('Kavya Patel');
  await dialog(page).getByLabel(f.phone).fill('9876543210');
  await dialog(page).getByLabel(f.email).fill('kavya@example.com');
  await dialog(page).getByLabel(f.stage).selectOption('Class 12');
  await dialog(page).getByLabel(f.state).fill('Gujarat');
  await dialog(page).getByLabel(f.income).selectOption(f.incomes[0]);
  await dialog(page).getByRole('button', { name: scholarship.submit }).click();
  await expect(dialog(page).getByText(formStatus.sentScholarship('kavya@example.com'))).toBeVisible();
});

test('newsletter sign-up confirms', async ({ page }) => {
  await open(page, '/impact/news-and-events');
  await page.locator('#newsletter-email').fill('reader@example.com');
  await page.locator('.footer-form button[type=submit]').click();
  await expect(page.getByText(newsletterStatus.done)).toBeVisible();
});

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  test(`open forms have no WCAG 2.2 AA violations (${viewport.name})`, async ({ page }) => {
    await open(page, '/', viewport);
    for (const selector of ['a.involve-link[data-focus="csr"]', 'a[href="#apply-scholarship"]']) {
      await click(page, selector);
      await expect(dialog(page)).toBeVisible();
      const results = await new AxeBuilder({ page })
        .include('dialog.fm')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
      await dialog(page).getByRole('button', { name: formStatus.closeLabel }).click();
      await expect(dialog(page)).toBeHidden();
    }
  });
}
