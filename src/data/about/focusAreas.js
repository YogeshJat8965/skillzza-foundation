import {
  PiChalkboardTeacherDuotone,
  PiCpuDuotone,
  PiGraduationCapDuotone,
  PiStorefrontDuotone,
  PiStudentDuotone,
} from 'react-icons/pi';

// Ma'am's five focus areas, in her order and with her names. Each keeps one colour and icon
// across every About page so a visitor learns them once.
export const focusAreas = [
  {
    id: 'girl-education',
    name: 'Girl Education',
    accent: 'violet',
    icon: PiStudentDuotone,
    image: 'fa-girl-education',
    goal: 'No girl leaves school for want of fees, books or someone in her corner.',
    detail:
      'Scholarships, mentors and regular visits to her family - including up to 90% scholarships on JEE & NEET preparation.',
  },
  {
    id: 'school-upskilling',
    name: 'School Upskilling',
    accent: 'blue',
    icon: PiChalkboardTeacherDuotone,
    image: 'fa-school-upskilling',
    goal: 'A government school classroom that keeps pace with the world outside.',
    detail:
      'AI, digital and creative learning for students, training for teachers, and labs inside the school - free for government and low-income schools.',
  },
  {
    id: 'women-empowerment',
    name: 'Women Empowerment',
    accent: 'red',
    icon: PiStorefrontDuotone,
    image: 'fa-women-empowerment',
    goal: 'Her own income, her own savings, her own say at home.',
    detail: 'Digital and money skills, a way back to work after a break, and support to start something of her own.',
  },
  {
    id: 'college-upskilling',
    name: 'College Upskilling',
    accent: 'orange',
    icon: PiGraduationCapDuotone,
    image: 'fa-college-upskilling',
    goal: 'Every graduate leaves with a skill an employer is hiring for.',
    detail:
      'Industry masterclasses, job simulations and internships at colleges, ITIs and polytechnics in smaller towns.',
  },
  {
    id: 'ai-upskilling',
    name: 'AI Upskilling',
    accent: 'navy',
    icon: PiCpuDuotone,
    image: 'fa-ai-upskilling',
    goal: 'A student in a small town builds with AI, the same as one in a metro.',
    detail: 'Hands-on AI projects in our labs and on a phone, so distance stops deciding who gets ahead.',
  },
];
