// The site's forms: Contact Us goes to /contact, every other "talk to us" button to /enquiry with
// its topic picked, the scholarship buttons open the application dialog; all of them send
// (EmailJS is faked without keys).
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { contact, enquiry, formStatus, scholarship } from '../src/data/forms.js';
import { navigation } from '../src/data/navigation.js';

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

test('Contact Us goes to the contact page, whose form sends', async ({ page }) => {
  await open(page);
  await page.locator('.nav-contact').click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole('heading', { level: 1, name: contact.title })).toBeVisible();

  // Required fields stop an empty send.
  const form = page.locator('form.cf-form');
  await form.getByRole('button', { name: contact.submit }).click();
  await expect(page.locator('.fm-done')).toHaveCount(0);

  await form.getByLabel(contact.fields.name).fill('Riya Sharma');
  await form.getByLabel(contact.fields.email).fill('riya@example.com');
  await form.getByLabel(contact.fields.message).fill('We would like to visit a school.');
  await form.getByRole('button', { name: contact.submit }).click();
  await expect(page.getByText(formStatus.sentTitle('Riya'))).toBeVisible();
});

test('each Get Involved menu link opens the enquiry page on its own topic', async ({ page }) => {
  await open(page);
  const links = navigation.find((m) => m.id === 'get-involved').groups.flatMap((g) => g.links);
  for (const link of links) {
    await click(page, `#mega-get-involved a.mega-link[data-focus="${link.focus}"]`);
    const topic = enquiry.aliases[link.focus] ?? link.focus; // e.g. "sponsor" lands on Donating
    await expect(page).toHaveURL(new RegExp(`/enquiry\\?topic=${topic}$`));
    await expect(page.getByLabel(enquiry.topicLabel)).toHaveValue(topic);
  }

  const form = page.locator('form.cf-form');
  await form.getByLabel(enquiry.fields.name).fill('Arjun Mehta');
  await form.getByLabel(enquiry.fields.email).fill('arjun@example.com');
  await form.getByLabel(enquiry.fields.phone).fill('9876543210');
  await form.getByLabel(enquiry.fields.message).fill('We would like to sponsor a student.');
  await form.getByRole('button', { name: enquiry.submit }).click();
  await expect(page.getByText(formStatus.sentBody('arjun@example.com'))).toBeVisible();
});

test('every enquiry button on the home page leads to the enquiry page', async ({ page }) => {
  await open(page);
  await expect(page.locator('main a[href="#enquire"]')).toHaveCount(0);
  await click(page, '#partner a[href="/enquiry"]');
  await expect(page).toHaveURL(/\/enquiry\?topic=csr$/);
  await expect(page.getByLabel(enquiry.topicLabel)).toHaveValue('csr');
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

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  test(`the scholarship dialog has no WCAG 2.2 AA violations (${viewport.name})`, async ({ page }) => {
    await open(page, '/', viewport);
    for (const selector of ['a[href="#apply-scholarship"]']) {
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
