/**
 * Streamlined portfolio content module for Divyanshi Dhingra.
 * Keeps all verified details and links while cutting repetition.
 */

export interface NavItem {
  id: string;
  label: string;
  index: string;
  primary?: boolean;
}

export interface FocusPillar {
  title: string;
  summary: string;
  href: string;
}

export interface ThemeItem {
  title: string;
  description: string;
}

export interface EducationItem {
  id: string;
  period: string;
  level: string;
  title: string;
  institution?: string;
  details: { label: string; value: string }[];
}

export interface CourseworkGroup {
  category: string;
  items: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
  tag: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  problem: string;
  contribution: string;
  stack: string[];
  outcome: string;
  screenshots: { src: string; alt: string }[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  location?: string;
  role: string;
  organization: string;
  summary: string;
  highlights?: string[];
}

export interface AchievementGroup {
  title: string;
  category: 'Sports & Stage' | 'Creative' | 'Ideas & Science';
  items: string[];
}

export interface LearningProfile {
  id: string;
  platform: string;
  group: 'Coding & DSA' | 'Coursework';
  summary: string;
  url: string;
  buttonLabel: string;
}

export interface PublishedBook {
  id: string;
  title: string;
  authorCredit: string;
  authorNote?: string;
  description: string;
  tagline: string;
  excerpt: string;
  closingInvite: string;
  themes: string[];
  amazonUrl: string;
  ctaLabel: string;
  coverImage: string;
  backCoverImage: string;
  coverAlt: string;
  backCoverAlt: string;
}

export interface ContactLinkItem {
  id: string;
  label: string;
  value?: string;
  href?: string;
  placeholder: string;
}

export const ASSETS = {
  portrait: '/assets/aistudio/image_5491cff2.jpeg',
  heroStudy: '/src/assets/images/hero_editorial_study_1797934052192.jpg',
  aboutInterdisciplinary: '/src/assets/images/about_interdisciplinary_1797934053550.jpg',
  researchDesk: '/src/assets/images/focus_research_desk_1797934053766.jpg',
  bookFront: '/assets/questioning-patriarchy-front.jpg',
  bookBack: '/assets/questioning-patriarchy-back.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About Me', index: '02', primary: true },
  { id: 'education', label: 'Education', index: '03', primary: true },
  { id: 'skills', label: 'Skills', index: '04', primary: true },
  { id: 'projects', label: 'Projects', index: '05', primary: true },
  { id: 'experience', label: 'Experience', index: '06' },
  { id: 'achievements', label: 'Achievements', index: '07' },
  { id: 'learning-profiles', label: 'Learning Profiles', index: '08' },
  { id: 'published-work', label: 'Published Work', index: '09', primary: true },
  { id: 'resume', label: 'Resume', index: '10' },
  { id: 'contact', label: 'Contact', index: '11' },
];

export const IDENTITY = {
  greeting: 'Hello, I’m',
  name: 'Divyanshi Dhingra',
  credentials: 'BIT Mesra · BCA in AI & Machine Learning (2nd year)',
  headline: 'AI & ML · Application Development · Writing',
  intro:
    'Building ideas with code, grounded in Physics, Chemistry, and Biology, and curious where technology meets medicine.',
  tagline: 'Curious by nature. Creative by approach. Driven by innovation.',
  primaryAction: { label: 'Explore My Work', href: '#projects' },
  secondaryAction: { label: 'Get in Touch', href: '#contact' },
};

export const HERO_FOCUS_PHRASES: { label: string; target: string }[] = [
  { label: 'AI & Machine Learning', target: 'education' },
  { label: 'Application Development', target: 'projects' },
  { label: 'Technology & Medicine', target: 'about' },
  { label: 'Creative Problem-Solving', target: 'skills' },
  { label: 'Independent Writing', target: 'published-work' },
];

export const MARQUEE_THEMES: string[] = [
  'AI & Machine Learning',
  'Application Development',
  'Science & Medicine',
  'Published Author',
  'Creative Thinker',
  'Independent Learner',
  'Curious by Nature',
];

export const FOCUS_PILLARS: FocusPillar[] = [
  { title: 'AI & ML', summary: 'BCA specialization & coursework', href: '#education' },
  { title: 'App Development', summary: 'Learning by building software', href: '#projects' },
  { title: 'Tech × Medicine', summary: 'PCB foundation meets computing', href: '#about' },
  { title: 'Writing', summary: 'Published author (Divya D.)', href: '#published-work' },
];

export const ABOUT = {
  summary:
    "I learn by building, questioning defaults, and connecting ideas across computing, life sciences, and writing.",
  beyondTitle: 'Beyond the Resume',
  reflection:
    'Understanding the why matters more to me than repeating an accepted formula—asking why a system behaves as it does, why a tradition persists, or why a problem stays unsolved from a single angle.',
  themes: [
    {
      title: 'Independent thinking',
      description: 'Evaluating concepts on their merits instead of accepting assumptions.',
    },
    {
      title: 'Intellectual curiosity',
      description: 'Pursuing questions across computing, life sciences, medicine, and society.',
    },
    {
      title: 'Creative exploration',
      description: 'Approaching technical and conceptual problems with originality.',
    },
    {
      title: 'Writing & expression',
      description: 'Using language to clarify thoughts and examine perspective.',
    },
    {
      title: 'Questioning defaults',
      description: 'Looking beyond conventions to imagine fairer, clearer possibilities.',
    },
    {
      title: 'Experimentation',
      description: 'Treating iteration and honest reflection as the basis of growth.',
    },
  ] as ThemeItem[],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'undergraduate',
    period: 'Current · 2nd Year',
    level: 'Undergraduate',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Birla Institute of Technology, Mesra',
    details: [
      { label: 'Specialization', value: 'Artificial Intelligence & Machine Learning' },
      { label: 'Status', value: 'Second year' },
    ],
  },
  {
    id: 'school',
    period: 'Completed · 2025',
    level: 'Senior Secondary',
    title: 'Science (PCB)',
    details: [
      { label: 'Board', value: 'CBSE' },
      { label: 'Subjects', value: 'Physics, Chemistry & Biology' },
    ],
  },
];

export const COURSEWORK_EXPOSURE: CourseworkGroup[] = [
  { category: 'Programming', items: ['C', 'Python', 'Java'] },
  { category: 'Tools', items: ['Linux', 'MATLAB'] },
  { category: 'Core CS', items: ['DBMS', 'Data Structures', 'Programming Fundamentals'] },
];

export const ACADEMIC_INTERESTS: string[] = [
  'Biology & life sciences',
  'Artificial intelligence',
  'Medical technology',
  'Application development',
  'Research & innovation',
  'Presenting ideas',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Technical',
    tag: 'Coursework & practice',
    items: ['C', 'Python', 'Java', 'Linux', 'MATLAB', 'DBMS', 'Data Structures'],
  },
  {
    title: 'Creative',
    tag: 'Writing & ideation',
    items: ['Creative writing', 'Storytelling', 'Idea development', 'Creative problem-solving'],
  },
  {
    title: 'Communication',
    tag: 'Stage & clarity',
    items: ['Public speaking', 'Presentations', 'Written communication', 'Collaborative thinking'],
  },
  {
    title: 'Interpersonal',
    tag: 'Working style',
    items: ['Independent thinking', 'Curiosity', 'Adaptability', 'Collaboration', 'Continuous learning'],
  },
];

export const PROJECT_APPROACH_STEPS: { id: string; label: string; prompt: string }[] = [
  {
    id: 'problem',
    label: 'Why I Build It',
    prompt: 'Starting with what feels frustrating, confusing, or overlooked before writing code.',
  },
  {
    id: 'contribution',
    label: 'What I Take On',
    prompt: 'Staying honest about what I shaped, struggled through, learned, and refined with feedback.',
  },
  {
    id: 'stack',
    label: 'Tools I Reach For',
    prompt: 'Picking languages and tools that fit the idea—starting from classwork and learning as needed.',
  },
  {
    id: 'outcome',
    label: 'What I Share',
    prompt: 'Screenshots, GitHub code, a working link, and a short note on what to improve next.',
  },
];

export const PROJECTS_SUMMARY =
  "Independent projects are in progress—code, walkthroughs, and demos will be shared here as they're ready.";

export const PROJECTS: ProjectItem[] = [];

export const EXPERIENCE_SUMMARY =
  'Early in my journey and open to real-world opportunities outside the classroom.';

export const OPEN_TO_ITEMS: string[] = [
  'Guidance from seniors',
  'Project collaborations',
  'Research conversations',
  'Learning opportunities',
];

export const EXPERIENCES: ExperienceItem[] = [];

export const ACHIEVEMENTS: AchievementGroup[] = [
  {
    title: 'Sports & Discipline',
    category: 'Sports & Stage',
    items: ['Basketball', 'Yoga', 'Taekwondo'],
  },
  {
    title: 'Creative Arts',
    category: 'Creative',
    items: ['Singing', 'Drawing', 'Poster-making', 'Songwriting'],
  },
  {
    title: 'Public Speaking & Stage',
    category: 'Sports & Stage',
    items: ['Stage performances', 'School events', 'Activity selections & judging rounds'],
  },
  {
    title: 'Leadership & Teamwork',
    category: 'Ideas & Science',
    items: ['School teams & departments', 'Group activities & event contributions'],
  },
  {
    title: 'Science Engagement',
    category: 'Ideas & Science',
    items: ['Interactive science demonstrations for junior students'],
  },
  {
    title: 'Model United Nations',
    category: 'Ideas & Science',
    items: ['MUN participation', 'Structured discussion, diplomacy & collaboration'],
  },
];

export const LEARNING_PROFILES: LearningProfile[] = [
  {
    id: 'google-skills',
    platform: 'Google Skills',
    group: 'Coursework',
    summary: 'Cloud, data, and emerging tech coursework.',
    url: 'https://www.skills.google/public_profiles/d6078b88-0d6b-47d3-bac1-95f485529636',
    buttonLabel: 'Open Profile',
  },
  {
    id: 'freecodecamp',
    platform: 'freeCodeCamp',
    group: 'Coursework',
    summary: 'Web development and programming practice.',
    url: 'https://www.freecodecamp.org/divyajd',
    buttonLabel: 'Open Profile',
  },
  {
    id: 'github',
    platform: 'GitHub',
    group: 'Coding & DSA',
    summary: 'Repositories for upcoming code & ML projects.',
    url: 'https://github.com/diivvyaa',
    buttonLabel: 'Open GitHub',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    group: 'Coding & DSA',
    summary: 'Data structures and problem-solving practice.',
    url: 'https://leetcode.com/u/QUFy1WAZRl/',
    buttonLabel: 'Open LeetCode',
  },
];

export const PUBLISHED_BOOKS: PublishedBook[] = [
  {
    id: 'questioning-patriarchy',
    title: 'QUESTIONING PATRIARCHY',
    authorCredit: 'Divya D.',
    authorNote: 'Pen name',
    description:
      'An exploration of history, philosophy, religion, and modern society—examining patriarchal structures, equality, and a fairer future.',
    tagline: 'Because power should never silence perspective.',
    excerpt:
      'Patriarchy isn’t just about men or women. It’s about power, history, culture, and the stories we inherit without questioning.',
    closingInvite: 'Think. Question. Decide for yourself.',
    themes: [
      'History',
      'Philosophy',
      'Religion',
      'Modern Society',
      'Equality',
      'A Fairer Future',
    ],
    amazonUrl: 'https://www.amazon.in/dp/B0H7LNZK1H',
    ctaLabel: 'Read on Amazon',
    coverImage: ASSETS.bookFront,
    backCoverImage: ASSETS.bookBack,
    coverAlt: 'Front book cover of Questioning Patriarchy by Divya D.',
    backCoverAlt: 'Back book cover of Questioning Patriarchy by Divya D.',
  },
];

export const RESUME = {
  intro: 'A concise overview of my education, coursework, writing, and activities.',
  pdfUrl: '',
  fileName: 'Divyanshi-Dhingra-Resume.pdf',
  sectionsPreview: [
    'Education & Specialization',
    'Coursework & Technical Exposure',
    'Creative, Communication & Teamwork',
    'Published Work & Activities',
  ],
};

export const QUICK_CONTACT_TOPICS: { label: string; subject: string }[] = [
  { label: 'Collaboration', subject: 'Collaboration Idea' },
  { label: 'Project Discussion', subject: 'Let’s Talk About a Project' },
  { label: 'Writing & Speaking', subject: 'Writing or Speaking Inquiry' },
  { label: 'Advice / Guidance', subject: 'Sharing Some Advice' },
  { label: 'Say Hello', subject: 'Hello from Your Portfolio' },
];

export const CONTACT = {
  intro: 'Questions, advice, collaborations, or a simple hello—always glad to connect.',
  email: 'edak.divyanshi@gmail.com',
  formEndpoint: '',
  links: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'divyanshi-dhingra-48560a379',
      href: 'https://www.linkedin.com/in/divyanshi-dhingra-48560a379',
      placeholder: 'Profile link to be added',
    },
    {
      id: 'email',
      label: 'Email',
      value: 'edak.divyanshi@gmail.com',
      href: 'mailto:edak.divyanshi@gmail.com',
      placeholder: 'Email address to be added',
    },
  ] as ContactLinkItem[],
};
