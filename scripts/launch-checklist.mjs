// Writes LAUNCH-CHECKLIST.md: everything ma'am needs to send before launch, page by page.
// The fact rows come straight from src/data/facts.js, so the list never drifts from the site.
// Run: npm run checklist
import fs from 'node:fs';
import path from 'node:path';
import { FACTS } from '../src/data/facts.js';

const root = path.resolve(import.meta.dirname, '..');

// One readable line for a demo value of any shape.
const show = (value) => {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(show).join('; ');
  if (value.name) return `${value.name} (${value.role})`;
  if (value.quote) return `"${value.quote}" - ${value.name}, ${value.role}`;
  if (value.tag) return `${value.tag}: ${value.title}`;
  if (value.date) return `${value.date}, ${value.place}`;
  if (value.title) return `${value.title}, ${value.place}`;
  return Object.values(value).join(', ');
};
const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');

// Things that are not a line of text on a page, but the site needs before it goes live.
const OTHER = [
  {
    group: 'Documents (Reports & Publications page)',
    items: [
      ['Registration certificates: 12A, 80G, CSR-1', 'Numbers shown on the page; PDFs if they can be public'],
      ['PAN and NGO Darpan ID', 'Usually shown with the registrations'],
      ['Annual report, impact report, audited financial statements', 'PDFs, so "Request a copy" can become "Download"'],
    ],
  },
  {
    group: 'Photos and logos',
    items: [
      ['Partner logos (PNG or SVG) and permission to show each one', 'Home "Partners in change" and Our Partners page'],
      ['Headshots of the founder, team and board', 'Leadership & Board page (we never use stock faces)'],
      ['Photos for the three home stories and three project stories, with consent', 'Home and Community Projects'],
      ['Any real programme photos you would like instead of the stock photos', 'Optional - every page'],
    ],
  },
  {
    group: 'Forms and payments (these buttons do not work yet)',
    items: [
      [
        'Payment gateway for donations (e.g. Razorpay account) and 80G receipt process',
        '"Donate once" / "Give monthly" buttons',
      ],
      ['Scholarship application form (link or questions)', 'Eligibility & How to Apply page'],
      ['Where newsletter sign-ups should go (e.g. Mailchimp, Google Sheet)', 'Footer "Subscribe" on every page'],
      [
        'Where partner / contact enquiries should go (email or form)',
        '"Partner with us", "Contact Us", "Request a proposal"',
      ],
    ],
  },
  {
    group: 'Legal pages and links',
    items: [
      ['Privacy policy, Terms of use, Refund & cancellation policy', 'Needed by payment gateways and for donations'],
      ['Social media links (Instagram, LinkedIn, YouTube, X, Facebook)', 'Footer - not on the site yet'],
      ['Final domain name and official email addresses', 'Footer, grievance and media contacts'],
    ],
  },
  {
    group: 'Please confirm',
    items: [
      [
        '"Active in" states: Chhattisgarh, Tripura, Maharashtra, Andhra Pradesh, Rajasthan, Gujarat, Delhi',
        'Home map and Community Projects',
      ],
      ['Mission 2030 targets: 1 Crore, 10 Lakh, 5 Lakh, 1 Lakh', 'Home and Mission 2030 page'],
      ['The copy we drafted for the About Us, Programmes, Scholarships and Impact pages', 'All inner pages'],
    ],
  },
];

const pages = [];
for (const entry of Object.values(FACTS)) {
  let page = pages.find((p) => p.name === entry.page);
  if (!page) pages.push((page = { name: entry.page, rows: [] }));
  page.rows.push(entry);
}

const lines = [
  '# Skillzza Foundation website - details needed before launch',
  '',
  'Each row below is a place on the website that needs a real detail from you.',
  '"Showing now" is the sample we put in so the site looks finished; it is not real and will be replaced with what you send.',
  'Rows marked ✅ already have your real detail.',
  '',
  `Total: ${Object.keys(FACTS).length} details on the pages, plus ${OTHER.reduce((n, g) => n + g.items.length, 0)} other items at the end.`,
  '',
];
pages.forEach((page, i) => {
  lines.push(
    `## ${i + 1}. ${page.name}`,
    '',
    '| Where on the page | What we need | Showing now (sample) |',
    '|---|---|---|',
  );
  for (const row of page.rows) {
    const done = row.real !== undefined && row.real !== null;
    lines.push(
      `| ${cell(row.section)} | ${done ? '✅ ' : ''}${cell(row.ask)} | ${cell(show(done ? row.real : row.demo))} |`,
    );
  }
  lines.push('');
});
lines.push(`## ${pages.length + 1}. Other things the site needs`, '');
for (const group of OTHER) {
  lines.push(`### ${group.group}`, '', '| What we need | Where it is used |', '|---|---|');
  for (const [what, where] of group.items) lines.push(`| ${cell(what)} | ${cell(where)} |`);
  lines.push('');
}

fs.writeFileSync(path.join(root, 'LAUNCH-CHECKLIST.md'), lines.join('\n'));
console.log(`LAUNCH-CHECKLIST.md: ${Object.keys(FACTS).length} facts on ${pages.length} pages`);
