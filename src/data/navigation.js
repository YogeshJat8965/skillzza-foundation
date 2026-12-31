import {
  PiBookBookmarkDuotone,
  PiBookOpenTextDuotone,
  PiBrainDuotone,
  PiBriefcaseDuotone,
  PiBuildingsDuotone,
  PiCalendarDotsDuotone,
  PiCertificateDuotone,
  PiChalkboardTeacherDuotone,
  PiChartLineUpDuotone,
  PiClipboardTextDuotone,
  PiCoinsDuotone,
  PiCompassDuotone,
  PiCpuDuotone,
  PiDeviceMobileDuotone,
  PiEnvelopeSimpleDuotone,
  PiFileTextDuotone,
  PiFlowerLotusDuotone,
  PiGlobeHemisphereEastDuotone,
  PiGraduationCapDuotone,
  PiHandCoinsDuotone,
  PiHandHeartDuotone,
  PiHandshakeDuotone,
  PiHeartDuotone,
  PiHeartbeatDuotone,
  PiImagesDuotone,
  PiLightbulbFilamentDuotone,
  PiMedalDuotone,
  PiPlantDuotone,
  PiRocketLaunchDuotone,
  PiSparkleDuotone,
  PiStudentDuotone,
  PiTargetDuotone,
  PiTrophyDuotone,
  PiUsersFourDuotone,
  PiUsersThreeDuotone,
} from 'react-icons/pi';
import { aboutHref } from './about/pages';
import { hubPath } from './hub';
import { programmeLink } from './programmes';

// Menu labels follow the client's navbar sheet (31 Dec 2026). `href` is an inner page once it is
// built (see data/about/pages.js), otherwise the landing-page section that covers the link (`focus`
// tells that section what to highlight). Links with no home section have their own page (data/hub.js).
// `tabs` menus show their groups as options; hovering one opens its links.
// `spy` lists the sections that mark the item active while scrolling.
export const navigation = [
  {
    id: 'about',
    label: 'About Us',
    accent: 'navy',
    width: 900,
    title: 'About Us',
    description: 'Who we are, why we exist and the people behind the mission.',
    cta: { label: 'Read our story →', href: aboutHref('our-story') },
    image: 'community',
    spy: ['who-we-are', 'ecosystem'],
    groups: [
      {
        links: [
          { label: 'Our Story', icon: PiBookOpenTextDuotone, href: aboutHref('our-story') },
          { label: 'Our Vision', icon: PiCompassDuotone, href: aboutHref('vision') },
          { label: 'Our Mission 2030', icon: PiTargetDuotone, href: aboutHref('mission-2030') },
        ],
      },
      {
        links: [
          { label: 'Leadership', icon: PiUsersThreeDuotone, href: aboutHref('leadership') },
          { label: 'Partners', icon: PiHandshakeDuotone, href: aboutHref('partners') },
          { label: 'Join the Movement', icon: PiBriefcaseDuotone, href: aboutHref('careers') },
        ].filter((link) => link.href), // unbuilt pages with nowhere to go stay hidden
      },
    ],
  },
  {
    id: 'programmes',
    label: 'Programmes',
    accent: 'blue',
    width: 940,
    title: 'Programmes',
    description: 'One connected journey for India’s youth: Learn. Earn. Lead.',
    cta: { label: 'See all programmes →', href: '#what-we-do' },
    image: 'nav-programmes',
    spy: ['what-we-do'],
    // four options; hovering (or focusing) one shows its programmes beside it
    tabs: true,
    groups: [
      {
        label: 'Upskilling Bharat',
        accent: 'blue',
        icon: PiCertificateDuotone,
        links: [
          { label: 'Skillzza Schools', icon: PiChalkboardTeacherDuotone, ...programmeLink('skillzza-schools') },
          { label: 'Padho Aage - Girl Education', icon: PiStudentDuotone, ...programmeLink('padho-aage') },
          { label: 'SkillUp Bharat - Youth Skilling', icon: PiCertificateDuotone, ...programmeLink('skillup-bharat') },
        ],
      },
      {
        label: 'Employability & Career',
        accent: 'orange',
        icon: PiBriefcaseDuotone,
        links: [
          { label: 'Career-to-Campus', icon: PiGraduationCapDuotone, ...programmeLink('career-to-campus') },
          { label: 'Her Rise - Women in Leadership', icon: PiFlowerLotusDuotone, ...programmeLink('her-rise') },
        ],
      },
      {
        label: 'Entrepreneurship & Innovation',
        accent: 'red',
        icon: PiRocketLaunchDuotone,
        links: [
          { label: 'Young Founders', icon: PiRocketLaunchDuotone, ...programmeLink('young-founders') },
          { label: 'Changemaker Fellowship', icon: PiSparkleDuotone, ...programmeLink('changemaker-fellowship') },
        ],
      },
      {
        label: 'AI for Impact',
        accent: 'navy',
        icon: PiBrainDuotone,
        links: [
          {
            label: 'AI for Sustainable Development',
            icon: PiPlantDuotone,
            ...programmeLink('ai-for-sustainable-development'),
          },
          { label: 'Salus AI - Innovative Healthcare', icon: PiHeartbeatDuotone, ...programmeLink('salus-ai') },
          { label: 'AI for Good Fellowships', icon: PiBrainDuotone, ...programmeLink('ai-for-good-fellowships') },
          { label: 'SDG Launchpad', icon: PiGlobeHemisphereEastDuotone, ...programmeLink('sdg-launchpad') },
        ],
      },
    ],
  },
  {
    id: 'labs',
    label: 'Innovation Lab',
    accent: 'orange',
    width: 760,
    title: 'Innovation Lab',
    description: 'Hands-on and virtual labs where young India learns by building.',
    cta: { label: 'Set up a lab →', href: '/programmes/skillzza-schools#labs' },
    image: 'nav-labs',
    spy: [],
    groups: [
      {
        links: [
          { label: 'AI Learning', icon: PiCpuDuotone, href: '/programmes/skillzza-schools#labs' },
          { label: 'Virtual Labs', icon: PiDeviceMobileDuotone, href: '/programmes/skillzza-schools#labs' },
          { label: 'Innovation Hub', icon: PiLightbulbFilamentDuotone, href: '/programmes/skillzza-schools#labs' },
        ],
      },
    ],
  },
  {
    id: 'scholarships',
    label: 'Scholarship',
    accent: 'violet',
    width: 760,
    title: 'Scholarship',
    description: 'Up to 90% scholarship on JEE & NEET preparation for deserving students.',
    cta: { label: 'Apply now →', href: '#apply-scholarship' },
    image: 'scholar',
    spy: [],
    groups: [
      {
        links: [
          { label: 'About the Scholarship', icon: PiMedalDuotone, href: '/programmes/padho-aage' },
          { label: 'Eligibility & Apply', icon: PiClipboardTextDuotone, href: hubPath('how-to-apply') },
        ],
      },
    ],
  },
  {
    id: 'impact',
    label: 'Impact',
    accent: 'gold',
    width: 780,
    title: 'Impact',
    description: 'The lives, campuses and districts moving forward with us.',
    cta: { label: 'View impact →', href: '#impact' },
    image: 'impact-map',
    spy: ['impact', 'news'],
    groups: [
      {
        links: [
          { label: 'Dashboard', icon: PiChartLineUpDuotone, href: '#impact' },
          { label: 'Community Projects', icon: PiUsersFourDuotone, href: hubPath('community-projects') },
          { label: 'Reports and Publications', icon: PiFileTextDuotone, href: hubPath('reports') },
          { label: 'Stories of Change', icon: PiBookBookmarkDuotone, href: '#news' },
        ],
      },
    ],
  },
  {
    id: 'get-involved',
    label: 'Get Involved',
    accent: 'red',
    width: 880,
    title: 'Get Involved',
    description: 'Change a life - or change a district.',
    cta: { label: 'Partner with us →', href: '/enquiry' },
    image: 'women-livelihood',
    spy: ['government', 'partner'],
    groups: [
      {
        links: [
          { label: 'Be a Volunteer', icon: PiHandHeartDuotone, href: '/enquiry', focus: 'young-people' },
          { label: 'Be a Sponsor', icon: PiHandCoinsDuotone, href: '/enquiry', focus: 'sponsor' },
          { label: 'Be a Donor', icon: PiCoinsDuotone, href: '/enquiry', focus: 'donate' },
        ],
      },
      {
        links: [
          { label: 'Corporate Partnership', icon: PiBuildingsDuotone, href: '/enquiry', focus: 'csr' },
          { label: 'Donate and Support', icon: PiHeartDuotone, href: '/enquiry', focus: 'donate' },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    accent: 'navy',
    width: 760,
    title: 'Resources',
    // placeholder line, waiting for ma'am's copy
    description: 'Events, videos and stories from our classrooms.',
    cta: { label: 'Get in touch →', href: '/contact' },
    image: 'nav-resources',
    spy: [],
    groups: [
      {
        links: [
          { label: 'Events', icon: PiCalendarDotsDuotone, href: hubPath('news-and-events') },
          { label: 'Video & Gallery', icon: PiImagesDuotone, href: '#news' },
          { label: 'Success Stories', icon: PiTrophyDuotone, href: '#news' },
          { label: 'Contact Us', icon: PiEnvelopeSimpleDuotone, href: '/contact' },
        ],
      },
    ],
  },
];

export const contactCta = { label: 'Contact Us', href: '/contact' };
