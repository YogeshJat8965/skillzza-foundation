// Home page copy - ma'am's home content (29 Dec 2026), word for word. Merges and drops follow
// HOME-PLAN.md §3: the duplicate "5L+ Students reached" stat, the decorative symbols and the
// "Add verified newspaper clippings…" note are left out; everything else appears as written.
// Photos: each `photo` is a key in scripts/photos.json. To use a real photo, replace
// assets-src/photos/<key>.jpg and run `npm run images` - nothing here changes.

export const hero = {
  eyebrow: "Empowering India's next generation",
  title: 'Building an AI-ready India, one student at a time.',
  body: 'Democratising Creative & AI Skills for every student. Empowering teachers. Enabling future-ready generations.',
  primary: { label: 'Explore our initiatives', href: '#what-we-do' },
  secondary: { label: 'Partner with us', href: '/enquiry', focus: 'csr' },
  note: 'Working with educators, governments and technology partners across India',
  // Shown in this order; the first loads straight away.
  slides: [
    { photo: 'home-hero-1', label: 'A teacher reading with her students' },
    { photo: 'home-hero-2', label: 'Children on their way to school' },
    { photo: 'home-hero-3', label: 'Children at school' },
  ],
};

// Shown once, right under the hero ("Our impact" does not repeat them).
export const numbers = [
  { value: '5 Lakh+', label: 'Students trained' },
  { value: '30,000+', label: 'Teachers empowered' },
  { value: '50+', label: 'University partners' },
  { value: '7', label: 'States reached' },
];

export const about = {
  id: 'who-we-are',
  eyebrow: 'Who we are',
  title: 'Making AI Education Accessible, Inclusive and Impactful.',
  body: [
    'Skillzza Foundation is dedicated to transforming education through Creative Skills, Artificial Intelligence and emerging technologies. We believe every student deserves the opportunity to understand, explore and use AI for creativity, learning, innovation and problem-solving.',
    'With a growing network of AI trainers, educators, volunteers and ecosystem partners, we bring hands-on learning to government schools, communities and higher education institutions.',
  ],
  pillars: [
    { label: 'For every learner', text: 'Equitable access to future skills' },
    { label: 'For every educator', text: 'Confidence to teach with technology' },
    { label: 'For every institution', text: 'Scalable learning programmes' },
    { label: "For India's future", text: 'Skills, opportunity and inclusion' },
  ],
  // three overlapping prints: top left, the tall one on the right, bottom left
  photos: ['home-about', 'home-about-3', 'home-about-2'],
};

export const imagine = {
  id: 'imagine',
  words: ['Imagine.', 'Learn.', 'Create.'],
  eyebrow: 'AI for everyone',
  skills: ['Creative AI', 'Digital Skills', 'Future Skills', 'AI Learning'],
  title: 'Learning that opens possibilities.',
  body: 'Practical, inclusive and future-focused learning experiences for every classroom.',
  photo: 'home-imagine',
};

export const whatWeDo = {
  id: 'what-we-do',
  eyebrow: 'What we do',
  title: ['Creating opportunities.', 'Building capabilities.. Transforming futures...'],
  body: 'Our initiatives bring together practical learning, educator development and inclusive programmes to prepare learners for a world shaped by AI and emerging technologies.',
  items: [
    {
      id: 'creative-ai-skills',
      title: 'Creative & AI Skills',
      text: 'Hands-on Creative AI, Generative AI, digital storytelling, design thinking and responsible AI programmes for school students.',
      link: { label: 'Explore programme', href: '/programmes/skillzza-schools' },
      photo: 'home-wwd-creative',
    },
    {
      id: 'teacher-capacity-building',
      title: 'Teacher Capacity Building',
      text: 'Practical AI tools and digital creativity workshops that help teachers enrich classroom experiences, aligned with NEP 2020.',
      link: { label: 'Explore programme', href: '/programmes/skillzza-schools' },
      photo: 'home-wwd-teachers',
    },
    {
      id: 'future-technology-bootcamps',
      title: 'Future Technology Bootcamps',
      text: 'AI/ML, Data Analytics, Quantum Computing, Cybersecurity and emerging technology bootcamps for undergraduates.',
      link: { label: 'Explore programme', href: '/programmes/career-to-campus' },
      photo: 'home-wwd-bootcamps',
    },
    {
      id: 'beti-badhao',
      title: 'Beti Badhao',
      text: 'Promoting girl child education, digital inclusion and access to technology skills and opportunities.',
      link: { label: 'Explore programme', href: '/programmes/padho-aage' },
      photo: 'home-wwd-beti',
    },
    {
      id: 'lead-to-glow',
      title: 'Lead to Glow',
      text: 'Leadership, confidence and self-expression workshops designed to support and empower burn survivors.',
      link: { label: 'Explore programme', href: '/enquiry', focus: 'general' },
      photo: 'home-wwd-glow',
    },
    {
      id: 'ai-playground-talent-twin',
      title: 'AI Playground & Talent Twin',
      text: 'Technology-enabled learning ecosystems for continuous AI exploration at school and career readiness in higher education.',
      link: { label: 'Explore platforms', href: '#higher-education' },
      photo: 'home-wwd-playground',
    },
  ],
};

export const impact = {
  id: 'impact',
  eyebrow: 'Our impact',
  title: 'Taking future skills to every corner of India.',
  body: 'Our growing footprint is built through state collaborations, school networks, university partnerships and committed trainers and volunteers.',
  statesLabel: 'Initiatives underway',
  // Names match src/data/india-map.json (scripts/build-map.mjs).
  states: ['Chhattisgarh', 'Maharashtra', 'Tripura', 'Andhra Pradesh', 'Uttar Pradesh', 'Rajasthan', 'Odisha'],
  approach: {
    eyebrow: 'Our approach',
    title: 'Local reach. National ambition.',
    body: 'We work with government departments, schools, colleges, corporates and CSR partners to make future-skills learning accessible and measurable.',
    points: [
      'State and district-level enablement programmes',
      'Onsite and online training delivery',
      'AI trainer and volunteer network',
      'Experiential learning with modern AI tools',
      'Assessment and impact measurement',
    ],
    link: { label: 'Build impact with us', href: '/enquiry', focus: 'csr' },
  },
};

export const government = {
  id: 'government',
  eyebrow: 'Government partnerships',
  title: ['Scale', 'the impact.'],
  body: 'Collaborating with state governments and education stakeholders to bring AI enablement to students and teachers.',
  states: ['Chhattisgarh', 'Tripura'],
  subEyebrow: 'Working together',
  subTitle: 'Partnering with governments to build an AI-ready India.',
  subBody:
    'Through MoUs and institutional collaborations, Skillzza Foundation is working to scale structured AI and Creative Skills programmes across schools and education systems.',
  points: [
    {
      title: 'State-wide student & teacher programmes',
      text: 'Structured learning initiatives for schools and educators.',
    },
    {
      title: 'Onsite and online delivery',
      text: 'Flexible delivery to reach urban, semi-urban and rural communities.',
    },
    {
      title: 'Teacher development & digital enablement',
      text: 'Practical skills and confidence for technology-enabled teaching.',
    },
  ],
};

export const higherEd = {
  id: 'higher-education',
  eyebrow: 'Higher education',
  title: ['From education to employability.', 'From learning to opportunity.'],
  body: 'Skillzza Foundation works with 50+ universities and higher education institutions to help bridge the gap between academic learning and evolving industry requirements.',
  topics: [
    'AI/ML and Generative AI bootcamps',
    'Data Analytics and Cybersecurity',
    'Quantum Computing awareness',
    'Industry-aligned assessments and job simulations',
    'AI-powered learning and career readiness',
  ],
  link: { label: 'Explore collaboration', href: '/enquiry', focus: 'employers' },
  // looping clip (starts muted, sound button) in place of a photo, compressed from the clip in assets-src (provided by Skillzza Foundation)
  video: { src: '/videos/higher-ed.mp4', poster: '/videos/higher-ed-poster.webp' },
  talentTwin: {
    eyebrow: 'Powered by Skillzza',
    title: 'Talent Twin',
    lead: 'Discover talent. Build skills. Become future-ready.',
    body: 'An AI-powered upskilling and career-readiness platform for higher education students.',
    features: [
      'Talent DNA & career discovery',
      'Personalised learning roadmaps',
      'Experiential job simulations',
      'Skill assessments & Talent Passport',
    ],
  },
};

// Names and categories only, until ma'am confirms the logos we may show.
export const ecosystem = {
  id: 'ecosystem',
  eyebrow: 'Our ecosystem',
  title: 'Strong partnerships. Greater possibilities. Wider impact.',
  body: 'We collaborate with technology leaders and ecosystem organisations to bring tools, expertise and learning opportunities to students and educators.',
  partners: [
    { name: 'Canva', category: 'Creativity' },
    { name: 'Adobe', category: 'Creative technology' },
    { name: 'Microsoft', category: 'Technology' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Meta', category: 'Technology' },
    { name: 'ElevenLabs', category: 'Voice AI' },
    { name: 'NASSCOM', category: 'Industry ecosystem' },
    { name: 'Lovable', category: 'AI development' },
    { name: 'AI LifeBOT', category: 'AI innovation' },
    { name: '50+ Universities', category: 'Academic network' },
  ],
};

export const news = {
  id: 'news',
  eyebrow: 'News & recognition',
  title: 'Stories of change. Recognition of impact.',
  body: 'Our initiatives and impact have been featured in newspapers and media, highlighting the growing momentum behind Creative and AI Skills education.',
  caption: { kicker: 'Skillzza Foundation', lines: ['Learning today.', 'Leading tomorrow.'] },
  inTheNews: {
    eyebrow: 'In the news',
    title: 'Every classroom reached is a step towards a more inclusive, AI-ready India.',
    body: 'Discover stories from our school programmes, teacher workshops, government collaborations and higher education initiatives.',
    link: { label: 'View media coverage', href: '/impact/news-and-events' },
  },
  // Skillzza field photos (Chhattisgarh, Nov 2026); the caption tile sits after the seventh
  photos: [
    'home-news-01',
    'home-news-02',
    'home-news-03',
    'home-news-04',
    'home-news-05',
    'home-news-06',
    'home-news-07',
    'home-news-08',
    'home-news-09',
    'home-news-10',
    'home-news-11',
    'home-news-12',
    'home-news-13',
    'home-news-14',
    'home-news-15',
  ],
};

export const cta = {
  id: 'partner',
  title: "Be a catalyst for India's AI education revolution.",
  body: 'Partner with us to empower students, enable teachers and create measurable impact at scale.',
  link: { label: 'Partner with us', href: '/enquiry', focus: 'csr' },
  photo: 'home-cta',
};
