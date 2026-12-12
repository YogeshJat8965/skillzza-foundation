// Vision, Mission & Values page copy. Kept short: one line each for vision and mission, one line
// per value. The mission line is built from the approved home hero sentence.
export const vision = {
  meta: {
    title: 'Vision, Mission & Values - Skillzza Foundation',
    description:
      'Where Skillzza Foundation is headed, what we do every day to get there, and the five values behind how we work.',
  },
  hero: {
    title: "Where we're headed, and how we'll get there.",
    intro: "What we're working towards, and the values that decide how we get there.",
    image: 'vision-hero',
  },
  vision: {
    eyebrow: 'Our vision',
    statement: "An India where a young person's pin code doesn't decide how far they go.",
    caption: 'Same talent. Different pin code.',
    // Real pin codes in states where the Foundation is active (home page "Active in" list).
    places: [
      { pin: '799001', place: 'Agartala, Tripura', image: 'pin-agartala' },
      { pin: '492001', place: 'Raipur, Chhattisgarh', image: 'pin-raipur' },
      { pin: '302001', place: 'Jaipur, Rajasthan', image: 'pin-jaipur' },
      { pin: '400076', place: 'Powai, Mumbai', image: 'pin-mumbai' },
    ],
  },
  mission: {
    eyebrow: 'Our mission',
    // { mark } segments get the gold marker sweep.
    text: [
      "To stay with India's young people - ",
      { mark: 'especially girls and women' },
      ' - from school, to skills, to a first job, to an enterprise of their own.',
    ],
    areasLabel: 'Our five focus areas',
    image: 'mission-women',
  },
  values: {
    eyebrow: 'Our values',
    title: "Five things we won't trade.",
    items: [
      {
        title: 'We stay.',
        text: "We don't hand over a certificate and leave. We're still around when the next step gets hard.",
        image: 'value-stay',
        accent: 'red',
      },
      {
        title: 'Girls first.',
        text: 'Before we plan anything, we ask how it will work for a girl in a small town.',
        image: 'value-girls',
        accent: 'violet',
      },
      {
        title: 'Count what changed.',
        text: 'Jobs, incomes, girls still in college. Not how many people sat in a room.',
        image: 'value-count',
        accent: 'orange',
      },
      {
        title: 'Open books.',
        text: 'Partners can see where their money went and what it did.',
        image: 'value-books',
        accent: 'blue',
      },
      {
        title: 'Work inside the system.',
        text: 'We work with government schools, colleges, ITIs and districts, so the change stays after we leave.',
        image: 'value-system',
        accent: 'gold',
      },
    ],
  },
};
