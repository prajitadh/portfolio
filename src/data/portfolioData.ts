export type ProjectCategory = 'Enterprise & RPA' | 'AI & Research' | 'DevOps';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  badgeLabel: string;
  summary: string;
  techStack: string[];
  problem: string;
  approach: string;
  outcomes: string[];
  publicationUrl?: string;
  publicationVenue?: string;
  citation?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  metric?: string;
  isPublication?: boolean;
  paperUrl?: string;
  paperCode?: string;
  citation?: string;
}

export interface WorkshopItem {
  id: string;
  title: string;
  provider: string;
  status?: string;
}

export const PORTFOLIO_DATA = {
  brandMonogram: 'PD.',
  navLinks: [
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Kathmandu, Nepal • Available for Engineering & Data Roles',
    name: 'Prajita Dhakal',
    subtitle: 'Full-Stack Enterprise Developer & Automation / AI Engineer',
    summary:
      'Computer Engineer building internal enterprise web applications, Robotic Process Automation (RPA) pipelines, and applied machine learning systems. Bridging production software architecture at Siddhartha Capital with published ML research and technical instruction.',
    primaryCta: {
      label: 'Explore Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Download CV',
      href: '/images/Prajita_Dhakal_CV.pdf',
    },
    profileImage: '/images/profile.jpeg',
    initials: 'PD',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/in/prajitadh',
    linkedinDisplay: 'linkedin.com/in/prajitadh',
    github: 'https://github.com/prajitadh',
    githubDisplay: 'github.com/prajitadh',
    email: 'PRAJITADHAKAL1@gmail.com',
    phone: '+977-9824340909',
  },
  projectsSection: {
    title: 'Featured Projects & Case Studies',
    description:
      'Selected enterprise systems, RPA automation pipelines, published machine learning research, and DevOps workflows.',
    categories: ['All', 'Enterprise & RPA', 'AI & Research', 'DevOps'] as const,
    items: [
      {
        id: 'intranet-ememo',
        title: 'Intranet & E-Memo System',
        category: 'Enterprise & RPA',
        badgeLabel: 'Enterprise Case Study',
        summary:
          'Full-stack enterprise web application centralizing electronic memos, policy management, and financial budget tracking at Siddhartha Capital Limited.',
        techStack: ['Python', 'PostgreSQL', 'JavaScript', 'HTML/CSS'],
        problem:
          'Internal memo approvals, departmental policy distribution, and budget tracking relied on fragmented paper workflows and email threads, slowing auditability and cross-department sign-offs.',
        approach:
          'Architected a role-based internal web portal backed by PostgreSQL with structured approval routing, immutable audit trails, policy document versioning, and departmental budget utilization tracking.',
        outcomes: [
          'Digitized multi-tier e-memo approvals across departments with clear status visibility.',
          'Centralized corporate policy repositories and financial budget monitoring in one internal system.',
          'Reduced turnaround delays and eliminated manual paper filing overhead.',
        ],
      },
      {
        id: 'sales-bd-crm',
        title: 'Sales & Business Development CRM',
        category: 'Enterprise & RPA',
        badgeLabel: 'Enterprise Case Study',
        summary:
          'Custom client relationship management platform built for the Sales & BD team at Siddhartha Capital to streamline client pipelines and tracking.',
        techStack: ['Full-Stack Web', 'Relational DB', 'REST API'],
        problem:
          'Sales and Business Development teams lacked a unified system tailored to capital-market client onboarding, follow-up cadences, and institutional pipeline reporting.',
        approach:
          'Designed a relational database schema and REST API layer powering custom pipeline stages, client interaction logs, lead assignment workflows, and management reporting dashboards.',
        outcomes: [
          'Consolidated prospect tracking and client touchpoints into a single source of truth.',
          'Improved visibility into conversion pipelines and follow-up accountability for the Sales & BD team.',
          'Delivered clean, domain-specific workflows without third-party licensing bloat.',
        ],
      },
      {
        id: 'pms-rpa-suite',
        title: 'PMS RPA Automation Suite',
        category: 'Enterprise & RPA',
        badgeLabel: 'Enterprise Case Study',
        summary:
          'Automated Robotic Process Automation workflows handling data extraction, Portfolio Management System (PMS) reconciliation, and automated email reporting.',
        techStack: ['Python', 'RPA', 'Data Reconciliation'],
        problem:
          'Daily Portfolio Management System (PMS) reconciliation and client/internal report distribution required repetitive manual extraction, cross-checking, and email formatting.',
        approach:
          'Engineered modular Python RPA bots to extract multi-source financial records, execute deterministic reconciliation checks against PMS ledgers, flag discrepancies, and dispatch formatted reports via automated email pipelines.',
        outcomes: [
          'Eliminated repetitive manual data entry across daily PMS reconciliation cycles.',
          'Improved reconciliation accuracy through deterministic validation rules and exception logging.',
          'Automated scheduled email reporting delivery to stakeholders.',
        ],
      },
      {
        id: 'nsl-detection',
        title: 'Nepali Sign Language Detection & Finger Spelling',
        category: 'AI & Research',
        badgeLabel: 'Published Research',
        summary:
          'Built a 125,000+ image dataset across 50 labels and trained an ML model to recognize Nepali Sign Language gestures and translate them into Nepali text. Published at the 15th IOE Graduate Conference (2024).',
        techStack: ['Python', 'Machine Learning', 'Computer Vision', 'NumPy'],
        problem:
          'Limited publicly available labeled datasets and real-time translation tooling existed for Nepali Sign Language (NSL) finger spelling, creating accessibility barriers for hearing-impaired individuals.',
        approach:
          'Curated and preprocessed a 125,000+ image dataset spanning 50 NSL gesture classes, extracted normalized hand/spatial features with NumPy and Computer Vision pipelines, and trained a supervised ML classification model mapped to Nepali Unicode text output.',
        outcomes: [
          'Assembled a 125,000+ sample multi-class dataset across 50 Nepali Sign Language labels.',
          'Built an end-to-end gesture-to-Nepali text recognition pipeline.',
          'Peer-reviewed and published in the Proceedings of the 15th IOE Graduate Conference (2024).',
        ],
        publicationVenue: '15th IOE Graduate Conference (2024)',
        publicationUrl:
          'https://conference.ioe.edu.np/publications/ioegc15/IOEGC-15-025-C1-4-63.pdf',
        citation:
          '15th IOE Graduate Conference, Tribhuvan University — Paper ID: IOEGC-15-025-C1-4-63 (2024)',
      },
      {
        id: 'dyslexia-prediction',
        title: 'Dyslexia Prediction via Naive Bayes Classifier',
        category: 'AI & Research',
        badgeLabel: 'AI & Research',
        summary:
          'Designed a 4-test behavioral assessment system and built a Categorical Naive Bayes classifier to predict dyslexia indicators from user interaction data.',
        techStack: ['Python', 'Pandas', 'NumPy', 'Naive Bayes'],
        problem:
          'Early screening for dyslexia indicators often requires specialized clinical sessions, delaying initial identification and supportive intervention.',
        approach:
          'Developed a structured 4-test interactive behavioral assessment capturing response patterns and error metrics, cleaned and encoded features using Pandas and NumPy, and trained a Categorical Naive Bayes classifier for probabilistic risk prediction.',
        outcomes: [
          'Translated four cognitive-behavioral screening exercises into structured, machine-readable features.',
          'Implemented an interpretable Categorical Naive Bayes prediction pipeline.',
          'Provided immediate indicator scoring to support early educational screening.',
        ],
      },
      {
        id: 'docker-django-cicd',
        title: 'Dockerized Django App with CI/CD Pipeline',
        category: 'DevOps',
        badgeLabel: 'DevOps',
        summary:
          'Containerized a Django and MariaDB application with Docker and configured automated GitHub Actions CI/CD workflows to build and push images to Docker Hub.',
        techStack: ['Django', 'MariaDB', 'Docker', 'GitHub Actions'],
        problem:
          'Environment drift between local development and production deployments caused configuration friction and slowed release verification.',
        approach:
          'Packaged the Django web application and MariaDB service using reproducible Dockerfiles and multi-container orchestration, paired with GitHub Actions pipelines triggered on push to run automated checks, build versioned container images, and push to Docker Hub.',
        outcomes: [
          'Standardized development and deployment environments via containerized Django & MariaDB stacks.',
          'Automated build, tagging, and Docker Hub image publishing through GitHub Actions.',
          'Reduced manual deployment steps and improved release repeatability.',
        ],
      },
    ] as ProjectItem[],
  },
  experienceSection: {
    title: 'Experience & Technical Facilitation',
    description:
      'Production enterprise engineering, applied AI instruction, and foundational computer science education.',
    items: [
      {
        id: 'siddhartha-capital',
        role: 'Assistant IT',
        organization: 'Siddhartha Capital Limited',
        location: 'Kathmandu, Nepal',
        period: 'June 2026 – Present',
        highlights: [
          'Designed and deployed RPA bots automating core Portfolio Management System (PMS) reconciliation and reporting workflows.',
          'Engineered a full-stack enterprise intranet application to digitize paper-based approvals (e-memos, policies, budget tracking).',
        ],
      },
      {
        id: 'aashree-innovations',
        role: 'AI Training Assistant',
        organization: 'Aashree Innovations Pvt. Ltd.',
        location: 'Kathmandu, Nepal',
        period: '2026',
        highlights: [
          'Assisted in delivering a comprehensive training program on Agentic and Generative AI in banking for IT and Digital Transformation professionals at Prime Commercial Bank Limited (organized by Upaya Business Solutions Pvt. Ltd.).',
          'Assisted in delivering practical AI application training to educators at Dillibazar Kanya Multiple Campus.',
        ],
      },
      {
        id: 'kantipur-college',
        role: 'Computer Science Lecturer (+2 Level)',
        organization: 'Kantipur International College',
        location: 'Biratnagar, Nepal',
        period: 'July 2024 – April 2026',
        highlights: [
          'Taught Database Management Systems (relational design, normalization, SQL), C Programming, Software Development Life Cycle (SDLC), and Web Development, designing structured coursework and assessments.',
        ],
      },
    ] as ExperienceItem[],
  },
  skillsSection: {
    title: 'Technical Stack',
    description:
      'Core languages, enterprise data engines, applied machine learning tools, and deployment infrastructure.',
    groups: [
      {
        id: 'languages-frameworks',
        title: 'Languages & Web Frameworks',
        skills: ['Python', 'JavaScript', 'Django', 'PHP / Laravel', 'C', 'C++', 'HTML'],
      },
      {
        id: 'data-databases-ai',
        title: 'Data, Databases & AI',
        skills: [
          'PostgreSQL',
          'MySQL',
          'MariaDB',
          'Pandas',
          'NumPy',
          'Machine Learning',
          'Agentic AI',
          'RPA',
        ],
      },
      {
        id: 'devops-cloud',
        title: 'DevOps & Cloud',
        skills: ['Docker', 'GitHub Actions', 'CI/CD', 'AWS'],
      },
    ] as SkillGroup[],
  },
  educationSection: {
    title: 'Education, Publications & Workshops',
    description:
      'Academic foundation in Computer Engineering, peer-reviewed conference research, and specialized technical training.',
    academicTitle: 'Academic Background & Publication',
    workshopsTitle: 'Specialized Workshops & Certifications',
    academicItems: [
      {
        id: 'be-computer',
        title: 'Bachelor in Computer Engineering',
        institution: 'Tribhuvan University, IOE Purwanchal Campus, Dharan',
        period: '2019 – 2024',
        metric: '69.61%',
      },
      {
        id: 'ioegc-publication',
        title: 'Conference Publication — Nepali Sign Language Detection and Finger Spelling',
        institution: '15th IOE Graduate Conference',
        period: '2024',
        isPublication: true,
        paperCode: 'IOEGC-15-025-C1-4-63',
        paperUrl:
          'https://conference.ioe.edu.np/publications/ioegc15/IOEGC-15-025-C1-4-63.pdf',
        citation:
          'Published in Proceedings of the 15th IOE Graduate Conference, Institute of Engineering, Tribhuvan University (2024).',
      },
      {
        id: 'plus-two',
        title: 'Intermediate Level (+2)',
        institution: 'Greenland International College, Biratnagar',
        period: '2017 – 2019',
        metric: 'CGPA: 3.48',
      },
      {
        id: 'see',
        title: 'Secondary Education Examination (SEE)',
        institution: 'Sagarmatha Higher Secondary Boarding School, Biratnagar',
        period: '2017',
        metric: 'CGPA: 3.70',
      },
    ] as EducationItem[],
    workshops: [
      {
        id: 'agentic-ai',
        title: 'Agentic AI with Python',
        provider: 'Deerwalk Training Center',
      },
      {
        id: 'devops-aws',
        title: 'DevOps on AWS',
        provider: 'Deerwalk Training Center',
        status: 'Certified',
      },
      {
        id: 'php-laravel',
        title: 'PHP and Laravel',
        provider: 'ACES Purwanchal Campus',
        status: 'Certified',
      },
      {
        id: 'sql-udemy',
        title: 'SQL for Data Analysis: Advanced SQL Querying Techniques',
        provider: 'Udemy',
        status: 'Ongoing',
      },
    ] as WorkshopItem[],
  },
  contactSection: {
    title: 'Let’s Build Reliable Systems Together',
    description:
      'Open to collaborating on enterprise software architecture, Robotic Process Automation (RPA) pipelines, and applied data or AI engineering roles.',
  },
  footer: {
    text: '© 2026 Prajita Dhakal • Built with React, shadcn/ui & Tailwind CSS',
  },
};
