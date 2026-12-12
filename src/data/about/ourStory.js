// Our Story page copy. Short on purpose: the photos carry most of the story.
// Lines marked "home" are reused word for word from the approved home-page content.
export const ourStory = {
  meta: {
    title: 'Our Story - Skillzza Foundation',
    description:
      'Why Skillzza Foundation exists, and the five areas we work on: girl education, school, college and AI upskilling, and women empowerment.',
  },
  hero: {
    title: 'One young person. Every step.',
    intro:
      'A scholarship can keep a girl in Class 11 and still not get her to college. A certificate alone rarely gets a graduate hired. Skillzza Foundation exists to stay with young people through each of those steps.',
    photos: [
      { image: 'story-school', accent: 'blue' },
      { image: 'story-college', accent: 'orange' },
      { image: 'story-enterprise', accent: 'red' },
    ],
  },
  gap: {
    eyebrow: 'The gap',
    title: 'Most programmes meet them only once.', // home
    moments: [
      { image: 'gap-scholar', text: 'She got the scholarship. She still dropped out before college.' },
      { image: 'gap-graduate', text: 'He finished the course. Nobody called him back.' },
      { image: 'gap-founder', text: 'She had the idea. No mentor, no network, no first rupee.' },
    ],
    closing: 'Skillzza Foundation is built to change that.', // home
  },
  focus: {
    eyebrow: 'What we work on',
    title: 'Five focus areas. One clear goal for each.',
    goalLabel: 'Goal',
  },
  band: {
    image: 'band-talent',
    line: "Talent is everywhere; opportunity isn't.", // home
  },
};
