import { careerToCampus as c2cHome, girlsWomen, programmes } from '../content';
import { focusAreas } from '../about/focusAreas';
import { partnership } from './index';

// Copy for the two Employability & Careers programme pages. Facts come from the approved home
// page text (marked "home"); nothing here adds a number or a claim the home page doesn't make.
const home = (id) => programmes.items.find((item) => item.id === id);
const area = (id) => focusAreas.find((a) => a.id === id);

const c2c = home('career-to-campus');
export const careerToCampus = {
  meta: {
    title: 'Career-to-Campus - Skillzza Foundation',
    description: c2c.body,
  },
  hero: {
    title: c2c.name,
    intro: c2cHome.title, // home
    focus: [area('college-upskilling')],
    primary: c2cHome.cta, // home
    secondary: 'See what we bring',
    image: 'c2c-hero',
    route: { from: 'Industry', to: 'Your campus' },
  },
  goal: area('college-upskilling').goal,
  map: {
    eyebrow: 'On campus',
    title: 'Four stops on one campus.',
    hint: 'Tap a stop on the map',
    // Titles are the home page's four items, in its order.
    stops: [
      {
        id: 'masterclass',
        title: c2cHome.items[0],
        place: 'Seminar hall',
        text: 'People who do the job teach the class.',
        image: 'c2c-masterclass',
      },
      {
        id: 'simulation',
        title: c2cHome.items[1],
        place: 'Computer lab',
        text: 'Real tasks from real jobs, practised before the interview.',
        image: 'c2c-simulation',
      },
      {
        id: 'internship',
        title: c2cHome.items[2],
        place: 'Library',
        text: 'Work with a company without leaving your town.',
        image: 'c2c-internship',
      },
      {
        id: 'hiring',
        title: c2cHome.items[3],
        place: 'Auditorium',
        text: 'Employers come to the campus to interview and hire.',
        image: 'c2c-hiring',
      },
    ],
  },
  where: {
    eyebrow: 'Where we go',
    title: { before: 'The colleges big recruiters ', mark: 'never visit.' }, // home
    // home; non-breaking hyphens keep "Tier-2" and "Tier-3" whole
    text: 'Colleges, ITIs and polytechnics, especially in Tier\u20112 and Tier\u20113 India.',
    items: [
      { label: 'Colleges', image: 'c2c-college' },
      { label: 'ITIs', image: 'c2c-iti' },
      { label: 'Polytechnics', image: 'c2c-poly' },
    ],
  },
};

const herRise = home('her-rise');
const livelihood = girlsWomen.items[2]; // home: Women's livelihood & return-to-work
export const herRisePage = {
  meta: {
    title: 'Her Rise - Women in Leadership - Skillzza Foundation',
    description: herRise.body,
  },
  hero: {
    title: herRise.name,
    subtitle: herRise.subtitle, // home
    intro: 'Digital, financial and leadership skills for women in rural and urban India.', // home
    focus: [area('women-empowerment')],
    primary: partnership.cta,
    secondary: 'See the three paths',
    image: 'hr-hero',
  },
  goal: area('women-empowerment').goal,
  skills: {
    eyebrow: 'What she learns',
    items: [
      {
        id: 'digital',
        title: 'Digital',
        text: 'Phones and laptops as work tools, and getting ready for remote work.',
      },
      {
        id: 'financial',
        title: 'Financial',
        text: 'Saving, borrowing safely and keeping track of her own money.',
      },
      {
        id: 'leadership',
        title: 'Leadership',
        text: 'Speaking up, making decisions and leading a team.',
      },
    ],
  },
  doors: {
    eyebrow: 'Three paths',
    title: 'Three doors. She picks one.',
    // The three paths named on the home page: back to work, into enterprise, into leadership.
    items: [
      {
        title: 'Back to work',
        text: 'For women coming back after a break: skills refreshed and ready for remote work.',
        image: 'hr-work',
      },
      {
        title: 'Into enterprise',
        text: 'Support to start a business of her own, and keep it running.',
        image: 'hr-enterprise',
      },
      {
        title: 'Into leadership',
        text: 'Training and mentors for the step up to leading others.',
        image: 'hr-lead',
      },
    ],
  },
  places: {
    line: 'In a village or in a city. The same skills.',
    note: livelihood.body, // home
    items: [
      { label: 'Rural India', image: 'hr-village' },
      { label: 'Urban India', image: 'hr-city' },
    ],
  },
};
