/**
 * Verified personal and professional information supplied by Houssam Bouktab.
 * This file is the single source of truth for the portfolio copy.
 */

export const profile = {
  name: 'Houssam Bouktab',
  title: 'Software Engineer',
  location: 'Greater Fez Area, Morocco',
  email: 'houssambouktab0@gmail.com',
  linkedin: 'https://www.linkedin.com/in/houssam-bouktab/',
  github: 'https://github.com/houssambouktab',
  positioning:
    'Software Engineer with experience in full-stack web development, software architecture, REST API development, database integration and building production-ready applications.',
  intro:
    'I design and build software that turns real business needs into reliable, maintainable products.',
  about: {
    lead: 'I am a software engineer focused on designing and building practical, scalable and maintainable software solutions.',
    paragraphs: [
      'My development experience covers frontend and backend engineering, application architecture, REST APIs, authentication systems and database integration. I care about the decisions that keep a system understandable after launch, not only the features that ship on day one.',
      'My primary JavaScript specialization is React and Node.js, complemented by professional experience with Laravel, PHP, WordPress, MySQL and C#. I have worked on custom web applications, e-commerce platforms, internal business systems and production SaaS solutions.',
      'I am particularly interested in software architecture, system design and transforming business requirements into reliable digital products. The work I enjoy most sits where engineering decisions and real operational constraints meet.',
    ],
  },
  facts: [
    { label: 'BASED', value: 'Greater Fez Area, Morocco' },
    { label: 'DISCIPLINE', value: 'Software engineering / full-stack web' },
    { label: 'PRIMARY STACK', value: 'JavaScript · React · Node.js' },
    { label: 'PRACTICE', value: 'Startup · company · freelance · SaaS' },
  ],
  principles: [
    {
      number: '01',
      title: 'Architecture before features.',
      copy: 'The structure of a system decides how easily it can be changed. I spend time on that structure early.',
    },
    {
      number: '02',
      title: 'Built for production.',
      copy: 'Deployment, access control, data handling and maintenance are part of the work — not an afterthought.',
    },
    {
      number: '03',
      title: 'Clarity over novelty.',
      copy: 'The best technical choice is the one the team can understand, operate and improve over time.',
    },
  ],
}

export const experience = [
  {
    id: 'bnimtir',
    company: 'Groupe Bnimtir',
    role: 'Website Manager',
    period: 'Sep 2023 — May 2024',
    duration: '9 months',
    location: 'Fez, Morocco',
    context: 'Company environment',
    summary:
      'Owned the company website and digital presence, linking web maintenance with technical SEO and internal operations.',
    highlights: [
      'Developed and maintained the company website using WordPress.',
      'Improved website structure and technical SEO performance.',
      'Managed digital presence through LinkedIn and Google Business Profile.',
      'Designed marketing visuals and digital assets.',
      'Contributed to internal administrative and operational workflows.',
    ],
    stack: ['WordPress', 'Technical SEO', 'Digital assets', 'Operations'],
  },
  {
    id: 'maroc-generation',
    company: 'Maroc Generation Agency',
    role: 'Software Developer & Technical Lead — Early-stage Startup',
    period: 'May 2022 — Aug 2023',
    duration: '1 year 4 months',
    location: 'Fès-Meknès, Morocco',
    context: 'Early-stage startup',
    summary:
      'Contributed to the technical foundation of an early-stage startup, combining development, technical decisions and infrastructure work.',
    highlights: [
      'Contributed to the technical foundation of an early-stage startup.',
      'Designed and developed web applications from scratch using Laravel, WordPress and modern JavaScript.',
      'Built APIs for internal systems and mobile applications.',
      'Participated in technical decisions and system architecture.',
      'Managed deployment, hosting and cloud infrastructure.',
      'Collaborated closely with the founder on product and technical direction.',
      'Guided and supported interns on development tasks.',
    ],
    stack: ['Laravel', 'WordPress', 'JavaScript', 'APIs', 'Deployment', 'Infrastructure'],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Junior Software Developer',
    period: 'Dec 2018 — Jun 2022',
    duration: '3 years 7 months',
    location: 'Freelance engagements',
    context: 'Freelance',
    summary:
      'Delivered web, desktop and database-driven applications for small businesses across several years of independent work.',
    highlights: [
      'Developed e-commerce websites for small businesses.',
      'Built custom web applications using PHP and MySQL.',
      'Designed and implemented responsive user interfaces.',
      'Developed desktop applications using C# and ADO.NET.',
      'Integrated databases and optimized data handling processes.',
    ],
    stack: ['PHP', 'MySQL', 'C#', 'ADO.NET', 'Responsive UI'],
  },
  {
    id: 'marjane',
    company: 'MARJANE HOLDING',
    role: 'IT Intern — Department of IT & Stock Management',
    period: 'May 2021',
    duration: '1 month',
    location: 'Fès-Meknès, Morocco',
    context: 'Corporate internship',
    summary:
      'Supported internal IT and stock systems by building a focused operational tool and analysing existing workflows.',
    highlights: [
      'Developed an internal web tool to monitor balances and cashier operations.',
      'Supported daily tracking of financial and stock systems.',
      'Analysed stock management workflows and operational processes.',
      'Assisted in maintaining internal IT systems.',
    ],
    stack: ['Internal tooling', 'Stock systems', 'Operations'],
  },
]

export const education = [
  {
    id: 'supmanagement',
    school: 'Sup’Management',
    degree: 'Professional Bachelor’s Degree, Computer Engineering / IT',
    period: 'Sep 2025 — Jul 2026',
    status: 'Successfully completed',
  },
  {
    id: 'ntic',
    school: 'Specialized Institute of Applied Technology NTIC',
    degree: 'Specialized Technician — Computer Software Technology',
    period: 'Oct 2018 — Jun 2021',
    status: 'Completed',
  },
]

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'Interfaces that stay clear and usable across real devices.',
    items: ['HTML', 'JavaScript', 'React'],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    description: 'Server-side logic and framework-driven application development.',
    items: ['Node.js', 'Laravel', 'PHP'],
  },
  {
    id: 'database',
    title: 'Database Engineering',
    description: 'Relational modelling, integration and practical data handling.',
    items: ['MySQL', 'SQL', 'Database integration', 'Data optimization'],
  },
  {
    id: 'api',
    title: 'API Development',
    description: 'Interfaces for internal systems, web clients and mobile applications.',
    items: ['REST API development', 'API integration', 'Internal system APIs', 'Mobile application APIs'],
  },
  {
    id: 'engineering',
    title: 'Infrastructure & Engineering',
    description: 'The operational decisions that keep a product maintainable.',
    items: [
      'Application architecture',
      'Authentication systems',
      'Deployment',
      'Hosting',
      'Cloud infrastructure',
      'Technical SEO',
    ],
  },
  {
    id: 'other',
    title: 'Other Technologies',
    description: 'Additional tools used in professional delivery.',
    items: ['WordPress', 'C#', 'ADO.NET'],
  },
  {
    id: 'analytics',
    title: 'Digital Analytics',
    description: 'Measuring how digital products are actually used.',
    items: ['Google Analytics'],
  },
]

export const languages = [
  { name: 'Arabic', level: 'Native or Bilingual' },
  { name: 'English', level: 'Professional Working Proficiency' },
  { name: 'French', level: 'Limited Working Proficiency' },
  { name: 'German', level: 'Elementary' },
]

export const certification = {
  title: 'Introduction to SQL',
  note: 'Certification title as provided. No issuing institution or date has been specified.',
}
