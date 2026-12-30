// Every fact about the foundation that only ma'am can confirm lives here, in one place.
// Each entry has:
//   placeholder - the [bracket] text shown while the fact is unknown
//   demo        - a realistic sample so the site looks finished in demos (never a legal ID)
//   real        - ma'am's confirmed value; once set, it is shown everywhere and wins over the rest
//   ours        - true when the team decides this itself (amounts, fellowship terms, steps): the
//                 demo value is shown everywhere and ma'am is not asked for it
//   optional    - nice to have from ma'am; the site works without it
//   page / section / ask - where it appears and what to ask for (feeds LAUNCH-CHECKLIST.md)
//
// Which one shows: `real` if set; `demo` if `ours`; otherwise `demo` on local and Vercel preview
// builds and the placeholder on the live (production) site. VITE_DEMO_DATA=on (or off) forces it.

const env = import.meta.env ?? {};
const forced = env.VITE_DEMO_DATA;
export const SHOW_DEMO = forced ? forced === 'on' : env.VITE_VERCEL_ENV !== 'production';

export const isPlaceholder = (value) => typeof value === 'string' && value.startsWith('[');

const person = (name, role, bio) => ({ name, role, bio, image: null });
const unknown = (role) => person('[Name]', role, '[One-line bio]');

export const FACTS = {
  /* ---------------------------------- Home ---------------------------------- */
  'impact.asOf': {
    page: 'Home',
    section: 'Impact so far (line under the heading)',
    ask: 'Month and year the numbers were counted, and who verified them (auditor or partner name)',
    placeholder: 'Data as of [Month Year] · Independently verified [partner name]',
    demo: 'Data as of November 2026 · Independently verified by our external auditor',
  },
  'impact.skilled': {
    page: 'Home',
    section: 'Impact so far - "Young people skilled"',
    ask: 'Total young people skilled so far',
    placeholder: '[0,00,000+]',
    demo: '2,40,000+',
    real: '5,00,000+', // ma'am's home content (29 Dec 2026): "5 Lakh+ Students trained"
  },
  'impact.girls': {
    page: 'Home',
    section: 'Impact so far - "Girls supported in education"',
    ask: 'Total girls supported in education so far',
    placeholder: '[00,000+]',
    demo: '38,000+',
  },
  'impact.campuses': {
    page: 'Home',
    section: 'Impact so far - "Schools & campuses upskilled"',
    ask: 'Total schools, colleges and ITIs worked with',
    placeholder: '[000+]',
    demo: '650+',
  },
  'impact.enterprises': {
    page: 'Home',
    section: 'Impact so far - "Enterprises supported"',
    ask: 'Total enterprises supported',
    placeholder: '[000+]',
    demo: '1,200+',
  },
  'stories.learn': {
    optional: true,
    page: 'Home',
    section: 'Stories of change - LEARN card',
    ask: 'A real learner story: first name, district and state, one-line headline, a photo (with consent)',
    placeholder: { tag: 'LEARN · [District, State]', title: '[A first-generation girl who cleared her entrance exam]' },
    demo: { tag: 'LEARN · Bastar, Chhattisgarh', title: 'Kavya, the first girl from her village to clear NEET' },
  },
  'stories.earn': {
    optional: true,
    page: 'Home',
    section: 'Stories of change - EARN card',
    ask: 'A real "first job" story: first name, district and state, one-line headline, a photo (with consent)',
    placeholder: { tag: 'EARN · [District, State]', title: '[A Tier-3 graduate hired through Career-to-Campus]' },
    demo: { tag: 'EARN · West Tripura, Tripura', title: 'Megha went from a Tier-3 campus to her first analyst job' },
  },
  'stories.lead': {
    optional: true,
    page: 'Home',
    section: 'Stories of change - LEAD card',
    ask: 'A real founder story: first name, district and state, one-line headline, a photo (with consent)',
    placeholder: { tag: 'LEAD · [District, State]', title: '[A woman founder who now employs her neighbours]' },
    demo: { tag: 'LEAD · Bhilwara, Rajasthan', title: "Sunita's tailoring unit now employs eight women from her lane" },
  },
  'partners.list': {
    page: 'Home, Our Partners',
    section: 'Partners in change (logo strip) and the partner-type cards',
    ask: 'Names and logos (PNG or SVG) of partners we may show publicly: government, technology, university, employer, foundation, CSR',
    placeholder: ['[Govt partner]', '[Tech partner]', '[University]', '[Employer]', '[Foundation]', '[CSR partner]'],
    // First four from ma'am's home content (29 Dec 2026): MoU states, ecosystem, universities, NASSCOM.
    demo: [
      'Governments of Chhattisgarh & Tripura',
      'Microsoft · AWS · Adobe · Canva',
      '50+ Universities',
      'NASSCOM',
      'Udaan Futures Trust',
      'Meridian Steel CSR',
    ],
  },
  'donate.girl': {
    ours: true,
    page: 'Home',
    section: 'Back a young changemaker - first amount',
    ask: 'Amount that keeps a girl in school for a year',
    placeholder: '[₹0,000]',
    demo: '₹12,000',
  },
  'donate.job': {
    ours: true,
    page: 'Home',
    section: 'Back a young changemaker - second amount',
    ask: 'Amount that takes a young person from skills to a first job',
    placeholder: '[₹00,000]',
    demo: '₹45,000',
  },
  'donate.enterprise': {
    ours: true,
    page: 'Home',
    section: 'Back a young changemaker - third amount',
    ask: 'Amount that seeds a woman-led enterprise',
    placeholder: '[₹0,00,000]',
    demo: '₹2,50,000',
  },

  /* --------------------------------- Footer --------------------------------- */
  'contact.registered': {
    page: 'Every page',
    section: 'Footer - registered office',
    ask: 'Registered office address, as on the registration certificate',
    placeholder: '[Registered office address]',
    demo: 'Registered office: Powai, Mumbai, Maharashtra 400076',
  },
  'contact.email': {
    page: 'Every page',
    section: 'Footer - email',
    ask: 'Email address where all website forms should arrive (also shown in the footer)',
    placeholder: '[foundation@skillzza.com]',
    demo: 'foundation@skillzza.com',
  },
  'contact.phone': {
    page: 'Every page',
    section: 'Footer - phone',
    ask: 'Public phone number',
    placeholder: '[+91 00000 00000]',
    demo: '+91 22 4890 2210',
  },

  /* ------------------------------- Leadership ------------------------------- */
  'leadership.founder': {
    page: 'About Us > Leadership & Board',
    section: 'A note from our founder',
    ask: "Founder's name, role and a two or three line message in their own words (a photo if possible)",
    placeholder: {
      quote: '[A two or three line message from our founder, in their own words.]',
      name: '[Founder name]',
      role: '[Role]',
    },
    demo: {
      quote:
        'I grew up watching bright classmates drop out for want of one chance. Skillzza Foundation is that chance: a skill, a mentor and a first job, close to home.',
      name: 'Ananya Rao',
      role: 'Founder & CEO',
    },
  },
  'leadership.team': {
    optional: true,
    page: 'About Us > Leadership & Board',
    section: 'Leadership team (4 cards)',
    ask: 'For each team lead: name, role, one-line bio, headshot',
    placeholder: [unknown('[Role]'), unknown('[Role]'), unknown('[Role]'), unknown('[Role]')],
    demo: [
      person('Vikram Desai', 'Head of Programmes', 'Ran school skilling programmes across three states for ten years.'),
      person(
        'Farah Siddiqui',
        'Head of Partnerships',
        'Builds CSR and government partnerships that outlast one grant.',
      ),
      person('Arjun Nair', 'Head of Technology', 'Leads the learning platform behind our AI and virtual labs.'),
      person('Pooja Verma', 'Head of Impact & Learning', 'Tracks every outcome we report, from first jobs to incomes.'),
    ],
  },
  'leadership.board': {
    optional: true,
    page: 'About Us > Leadership & Board',
    section: 'Board & advisors (4 cards)',
    ask: 'For each board member or advisor: name, role, one-line bio, headshot',
    placeholder: [unknown('[Board role]'), unknown('[Board role]'), unknown('[Advisor]'), unknown('[Advisor]')],
    demo: [
      person('Dr. Meenakshi Iyer', 'Chairperson', 'Former vice-chancellor with thirty years in public education.'),
      person('Rajesh Kulkarni', 'Trustee', 'Chartered accountant; chairs our audit and finance committee.'),
      person('Sneha Banerjee', "Advisor, Women's Livelihoods", 'Built self-help group networks across eastern India.'),
      person('Karan Malhotra', 'Advisor, Technology', 'Engineering leader behind learning apps used by millions.'),
    ],
  },

  /* ----------------------------- Programmes ------------------------------ */
  'fellowship.eligibility': {
    ours: true,
    page: 'Programmes > Changemaker Fellowship',
    section: 'At a glance - Eligibility',
    ask: 'Who can apply (age, education, location)',
    placeholder: '[Eligibility]',
    demo: 'Ages 18–29, any background',
  },
  'fellowship.duration': {
    ours: true,
    page: 'Programmes > Changemaker Fellowship',
    section: 'At a glance - Duration',
    ask: 'How long the fellowship runs, and full-time or part-time',
    placeholder: '[Duration]',
    demo: '12 months, part-time',
  },
  'fellowship.support': {
    ours: true,
    page: 'Programmes > Changemaker Fellowship',
    section: 'At a glance - Support and certificate',
    ask: 'What fellows get (mentor, training, stipend, certificate)',
    placeholder: '[Support and certificate]',
    demo: 'A mentor, training and a certificate',
  },
  'aiFellowship.eligibility': {
    ours: true,
    page: 'Programmes > AI for Good Fellowships',
    section: 'At a glance - Eligibility',
    ask: 'Who can apply',
    placeholder: '[Eligibility]',
    demo: 'Students and early-career builders',
  },
  'aiFellowship.duration': {
    ours: true,
    page: 'Programmes > AI for Good Fellowships',
    section: 'At a glance - Duration',
    ask: 'How long the fellowship runs',
    placeholder: '[Duration]',
    demo: '6 months',
  },
  'aiFellowship.support': {
    ours: true,
    page: 'Programmes > AI for Good Fellowships',
    section: 'At a glance - Mentors, compute and stipend',
    ask: 'What fellows get (mentors, compute credits, stipend amount)',
    placeholder: '[Mentors, compute and stipend]',
    demo: 'Mentors, cloud credits and a monthly stipend',
  },

  /* --------------------------- Scholarships > How to apply --------------------------- */
  'scholarship.class': {
    page: 'Scholarships > Eligibility & How to Apply',
    section: 'Who can apply - 3rd check',
    ask: 'Which class or year students must be in',
    placeholder: '[Class or year of study]',
    demo: 'You are in Class 11, Class 12 or taking a drop year.',
  },
  'scholarship.income': {
    page: 'Scholarships > Eligibility & How to Apply',
    section: 'Who can apply - 4th check',
    ask: 'Family income limit',
    placeholder: '[Family income limit]',
    demo: 'Your family earns under ₹3 lakh a year.',
  },
  'scholarship.form': {
    ours: true,
    page: 'Scholarships > Eligibility & How to Apply',
    section: 'How to apply - step 1 (Apply)',
    ask: 'Link to the application form, and when it is open',
    placeholder: '[Form link]',
    demo: 'The online form on this page',
  },
  'scholarship.documents': {
    ours: true,
    page: 'Scholarships > Eligibility & How to Apply',
    section: 'How to apply - step 2 (Documents)',
    ask: 'List of documents students must upload',
    placeholder: '[Marksheet, income certificate, ID]',
    demo: 'Class 10 marksheet, income certificate, Aadhaar',
  },
  'scholarship.selection': {
    ours: true,
    page: 'Scholarships > Eligibility & How to Apply',
    section: 'How to apply - step 3 (Selection)',
    ask: 'How students are selected (test, interview, merit)',
    placeholder: '[How students are selected]',
    demo: 'A short call with our team',
  },

  /* ----------------------------- Impact > Community Projects ----------------------------- */
  'projects.stories': {
    optional: true,
    page: 'Impact > Community Projects',
    section: 'Project stories (3 cards)',
    ask: 'Three real projects: name, district and state, what changed in one line, a photo each',
    placeholder: [1, 2, 3].map(() => ({
      title: '[Project name]',
      place: '[District, State]',
      text: '[What changed, in one line]',
    })),
    demo: [
      {
        title: 'Solar lab in a tribal school',
        place: 'Bastar, Chhattisgarh',
        text: 'Forty students now build and repair solar lamps for their own hamlets.',
      },
      {
        title: 'Campus chapter flood drive',
        place: 'Dhalai, Tripura',
        text: 'Volunteers mapped and supplied 300 flood-hit homes in four days.',
      },
      {
        title: 'AI for farm water',
        place: 'Nashik, Maharashtra',
        text: "A student team's soil-moisture alert now runs on 120 farms.",
      },
    ],
  },

  /* ------------------------------ Impact > Reports ------------------------------ */
  'reports.annualYear': {
    ours: true,
    page: 'Impact > Reports & Publications',
    section: 'Publications - Annual Report',
    ask: 'Latest annual report (PDF) and its year',
    placeholder: '[Year]',
    demo: 'FY 2025–26',
  },
  'reports.impactYear': {
    ours: true,
    page: 'Impact > Reports & Publications',
    section: 'Publications - Impact Report',
    ask: 'Latest impact report (PDF) and its year',
    placeholder: '[Year]',
    demo: '2026',
  },
  'reports.financialYear': {
    ours: true,
    page: 'Impact > Reports & Publications',
    section: 'Publications - Financial Statements',
    ask: 'Audited financial statements (PDF) and the financial year',
    placeholder: '[Financial year]',
    demo: 'FY 2025–26',
  },
  // Legal IDs are never made up: the demo only says they are shared on request.
  'reg.12a': {
    page: 'Impact > Reports & Publications',
    section: 'Registrations & governance - 12A',
    ask: '12A registration number',
    placeholder: '[Registration number]',
    demo: 'Shared on request',
  },
  'reg.80g': {
    page: 'Impact > Reports & Publications',
    section: 'Registrations & governance - 80G',
    ask: '80G registration number and validity',
    placeholder: '[Registration number]',
    demo: 'Shared on request',
  },
  'reg.csr1': {
    page: 'Impact > Reports & Publications',
    section: 'Registrations & governance - CSR-1',
    ask: 'CSR-1 registration number',
    placeholder: '[Registration number]',
    demo: 'Shared on request',
  },

  /* ---------------------------- Impact > News & Events ---------------------------- */
  'events.list': {
    ours: true,
    page: 'Impact > News & Events',
    section: 'Hero calendar card and "Where you can meet us" (4 events)',
    ask: 'Date and city for each event: National pitch day, Innovation challenges, Campus hiring days, Industry masterclasses',
    placeholder: [1, 2, 3, 4].map(() => ({ date: '[Date]', place: '[City]' })),
    demo: [
      { date: 'Every year', place: 'Date announced here' },
      { date: 'Through the year', place: 'Schools & colleges' },
      { date: 'Every quarter', place: 'Partner campuses' },
      { date: 'Every month', place: 'Online & on campus' },
    ],
  },
};

export const fact = (key) => {
  const entry = FACTS[key];
  if (!entry) throw new Error(`Unknown fact: ${key}`);
  return entry.real ?? (entry.ours || SHOW_DEMO ? entry.demo : entry.placeholder);
};
