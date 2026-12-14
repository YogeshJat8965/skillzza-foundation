// Writes LAUNCH-CHECKLIST.md: only what ma'am has to tell us - the facts in src/data/facts.js
// that the team cannot decide itself (no `ours`) and that have no real value yet.
// Run: npm run checklist
import fs from 'node:fs';
import path from 'node:path';
import { FACTS } from '../src/data/facts.js';

const root = path.resolve(import.meta.dirname, '..');

// Asks that are not a line on a page.
const EXTRA = [
  {
    page: 'Footer',
    ask: 'Social media links (Instagram, LinkedIn, YouTube, Facebook), if there are any',
    optional: true,
  },
];

const open = [...Object.values(FACTS).filter((f) => !f.ours && f.real == null), ...EXTRA];
const done = Object.values(FACTS).filter((f) => f.real != null).length;
const line = (f) => `- ${f.ask}${f.optional ? ' (optional)' : ''} - _${f.page}_`;

const md = [
  "# What we still need from ma'am",
  '',
  `${open.filter((f) => !f.optional).length} needed, ${open.filter((f) => f.optional).length} optional, ${done} already filled in.`,
  'Everything else on the site (amounts, fellowship terms, application steps, event timing) the team decided itself; see `ours` in src/data/facts.js.',
  '',
  '## Needed',
  '',
  ...open.filter((f) => !f.optional).map(line),
  '',
  '## Optional',
  '',
  ...open.filter((f) => f.optional).map(line),
  '',
].join('\n');

fs.writeFileSync(path.join(root, 'LAUNCH-CHECKLIST.md'), md);
console.log(`LAUNCH-CHECKLIST.md: ${open.length} open asks`);
