// The site's forms. Contact and enquiry each have a page of their own (/contact, /enquiry): the
// navbar's Contact Us goes to the first, every other "talk to us" button to the second, with its
// topic picked (a link's data-focus becomes ?topic=). "Apply for scholarship" opens the
// application in a dialog (href="#apply-scholarship"). All of them are emailed to ma'am.
import { girlsWomen } from './content';

export const CONTACT_PATH = '/contact';
export const ENQUIRY_PATH = '/enquiry';
export const FORM_HASHES = { 'apply-scholarship': 'scholarship' };

export const contact = {
  meta: {
    title: 'Contact Us - Skillzza Foundation',
    description: 'Write to Skillzza Foundation, call us or visit our office in Powai, Mumbai.',
  },
  eyebrow: 'Contact us',
  title: 'Talk to us.',
  intro: 'Send us a message and we will write back.',
  details: { address: 'Office', email: 'Email', phone: 'Phone', hours: 'Hours' },
  fields: {
    name: 'Your name',
    email: 'Email',
    phone: 'Phone (optional)',
    message: 'Message',
  },
  submit: 'Send message',
};

export const enquiry = {
  meta: {
    title: 'Enquiry - Skillzza Foundation',
    description: 'Partnerships, programmes, volunteering or donations: send Skillzza Foundation an enquiry.',
  },
  eyebrow: 'Enquiry',
  title: 'Make an enquiry.',
  intro: 'Tell us what you are looking for and we will get back to you.',
  topicLabel: 'Enquiry about',
  topics: [
    { id: 'csr', label: 'CSR partnership' },
    { id: 'government', label: 'Government or institution' },
    { id: 'employers', label: 'Hiring, hosting or mentoring' },
    { id: 'young-people', label: 'Volunteering or a fellowship' },
    { id: 'donate', label: 'Donating' },
    { id: 'report', label: 'A report or document' },
    { id: 'careers', label: 'Working with us' },
    { id: 'general', label: 'A programme or something else' },
  ],
  // Topics some buttons pass in that share a form topic.
  aliases: { sponsor: 'donate', lead: 'young-people' },
  fields: {
    name: 'Your name',
    email: 'Email',
    phone: 'Phone',
    organisation: 'Organisation (optional)',
    message: 'Your enquiry',
  },
  submit: 'Send enquiry',
  reach: 'Prefer email or a call?',
};

export const scholarship = {
  eyebrow: 'Skillzza Scholarship',
  title: girlsWomen.primaryCta, // home: Apply for scholarship
  intro: 'Up to 90% of your JEE or NEET preparation fee covered. Fill this in and our team will get in touch.',
  fields: {
    name: "Student's name",
    phone: 'Phone',
    email: 'Email',
    exam: 'Preparing for',
    exams: ['JEE', 'NEET'],
    stage: 'Class or year',
    stages: ['Class 11', 'Class 12', 'Drop year', 'Other'],
    state: 'State',
    income: 'Family income a year',
    incomes: ['Under ₹3 lakh', '₹3 to 6 lakh', 'Above ₹6 lakh'],
    message: 'Anything we should know? (optional)',
  },
  submit: 'Send application',
};

export const formStatus = {
  sending: 'Sending…',
  sentTitle: (name) => `Thank you${name ? `, ${name}` : ''}.`,
  sentBody: (email) => `Your message is on its way. We will write back to ${email}.`,
  sentScholarship: (email) => `Your application is in. We will write to ${email} about the next step.`,
  close: 'Close',
  again: 'Send another message',
  failed: (email) => `That did not send. Please try again, or write to us at ${email}.`,
  closeLabel: 'Close form',
};

export const topicFor = (focus) => {
  const id = enquiry.aliases[focus] ?? focus;
  return enquiry.topics.some((t) => t.id === id) ? id : 'general';
};

// Opens the scholarship dialog from code; links use the hash above.
export const openForm = (form, topic) => window.dispatchEvent(new CustomEvent('skz:form', { detail: { form, topic } }));
