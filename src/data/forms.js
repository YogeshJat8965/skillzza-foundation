// The site's only forms. Every "talk to us" button opens the enquiry form (with the topic it
// came from picked); "Apply for scholarship" opens the application. Both are emailed to ma'am.
// Links open them with href="#enquire" or "#apply-scholarship"; data-focus picks the topic.
import { girlsWomen } from './content';

export const FORM_HASHES = { enquire: 'enquiry', 'apply-scholarship': 'scholarship' };

export const enquiry = {
  eyebrow: 'Get in touch',
  title: 'Tell us how you would like to help.',
  intro: 'Leave your details and a line about what you have in mind. We read every message and reply by email.',
  topicLabel: 'I am reaching out about',
  topics: [
    { id: 'csr', label: 'CSR partnership', accent: 'red' },
    { id: 'government', label: 'Government or institution', accent: 'blue' },
    { id: 'employers', label: 'Hiring, hosting or mentoring', accent: 'orange' },
    { id: 'young-people', label: 'Volunteering or a fellowship', accent: 'violet' },
    { id: 'donate', label: 'Donating', accent: 'gold' },
    { id: 'report', label: 'A report or document', accent: 'navy' },
    { id: 'careers', label: 'Working with us', accent: 'blue' },
    { id: 'general', label: 'Something else', accent: 'navy' },
  ],
  // Topics some buttons pass in that share a form topic.
  aliases: { sponsor: 'donate', lead: 'young-people' },
  // A few topics open with their own heading.
  headings: {
    donate: {
      title: 'Back a young changemaker.',
      intro: 'Tell us how you would like to give, once or every month. We will write back with the details.',
    },
    careers: {
      title: 'Work with us.',
      intro: 'Tell us about yourself and the work you would like to do. Add a link to your CV or LinkedIn.',
    },
  },
  fields: {
    name: 'Your name',
    email: 'Email',
    phone: 'Phone (optional)',
    organisation: 'Organisation (optional)',
    message: 'Message',
    messageHint: 'A line or two is enough.',
  },
  submit: 'Send message',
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
  failed: (email) => `That did not send. Please try again, or write to us at ${email}.`,
  closeLabel: 'Close form',
};

export const newsletterStatus = {
  done: 'You are on the list. See you in your inbox.',
  failed: 'That did not go through. Please try again.',
};

export const topicFor = (focus) => {
  const id = enquiry.aliases[focus] ?? focus;
  return enquiry.topics.some((t) => t.id === id) ? id : 'general';
};

// Opens a form from code; links use the hashes above.
export const openForm = (form, topic) => window.dispatchEvent(new CustomEvent('skz:form', { detail: { form, topic } }));
