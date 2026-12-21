/**
 * ============================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================
 * Edit this single file to update your personal information,
 * social links, skills, projects, achievements, and learning
 * journey without touching component code.
 *
 * NOTE: Empty strings ("") or null values are handled honestly
 * in the UI (no broken links or fake placeholder data).
 */

export const PROFILE = {
  name: 'Varsharani Patil',
  headline: "Hi, I'm Varsharani Patil.",
  subtitle: 'Software Engineering Undergraduate · MIT Academy of Engineering, Alandi',
  description:
    '2nd-year B.Tech Software Engineering student building practical applications with Java, Python, and web technologies while participating in team hackathons.',
  role: 'Software Engineering Undergraduate',
  year: '2nd Year B.Tech SE',
  college: 'MIT Academy of Engineering, Alandi, Pune',
  location: 'Alandi, Pune, India',

  // Institutional identity line shown in the Hero top bar (no generic availability claim)
  showStatusBadge: true,
  statusLabel: 'MIT Academy of Engineering · Alandi',

  // Profile photo displayed in the Hero section.
  photoUrl: '/images/hero-profile.jpg',

  // Drop your resume PDF in public/resume.pdf.
  resumePath: '/resume.pdf',
  resumeFileName: 'Varsharani_Patil_Resume.pdf',

  // Optional combined certificates PDF (place at public/certificates.pdf once approved).
  certificatesPath: '/certificates.pdf',
  certificatesFileName: 'Varsharani_Patil_Certificates.pdf',

  // Social & Contact Links
  githubUrl: 'https://github.com/varsharani-codes',
  linkedinUrl: 'https://www.linkedin.com/in/varsharanipatil/',
  leetcodeUrl: 'https://leetcode.com/u/VARSHARANI_SHIVAJI_PATIL/',
  email: 'varsharani.0922@gmail.com',

  // Optional Formspree integration for live contact form submission.
  // How to configure:
  // 1. Create a free form at https://formspree.io/
  // 2. Paste your endpoint URL below (e.g. 'https://formspree.io/f/yourFormId')
  // Until then, the contact form gracefully uses a validated mailto: fallback.
  formspreeEndpoint: '',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'coursework', label: 'Coursework' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT = {
  paragraphs: [
    "I'm a 2nd-year Software Engineering student at MIT Academy of Engineering, Pune, India. I enjoy turning real-world problems into clean, maintainable software and learning steadily through hands-on building.",
    'I focus on strengthening my core computer science fundamentals while exploring AI-assisted tools, modern web interfaces, and collaborative hackathon projects.',
  ],
  highlights: [
    {
      label: 'Mindset',
      value: 'Problem Solving First',
      detail: 'Clean code and strong CS fundamentals',
      icon: 'Code2',
    },
    {
      label: 'Interests',
      value: 'AI, Web & Emerging Tech',
      detail: 'Practical tools for everyday needs',
      icon: 'Sparkles',
    },
    {
      label: 'Teamwork',
      value: 'Hackathons & Collaboration',
      detail: 'Rapid prototyping with peers',
      icon: 'Users',
    },
    {
      label: 'Availability',
      value: 'Open to Opportunities',
      detail: 'Roles, collaborations & partnerships',
      icon: 'GraduationCap',
    },
  ],
};

/**
 * Technical Skills
 * Add or remove items inside any category's `skills` array.
 * Intentionally no fake proficiency percentages—just honest, clear categories.
 */
/**
 * Technical Skills — Animated Logo Marquee
 * Exact learned technologies displayed with official brand colors and logos.
 */
export const SKILL_ITEMS = [
  'Java',
  'Python',
  'C',
  'C++',
  'HTML',
  'CSS',
  'JavaScript',
  'Supabase',
  'PostgreSQL',
  'MongoDB',
  'VS Code',
  'Antigravity',
  'Git',
  'GitHub',
  'Linux',
  'Streamlit',
  'Code::Blocks',
  'Prompt Engineering',
  'Tableau',
  'Orange',
  'Docker',
  'GitHub Actions',
  'CI/CD',
  'Vercel',
  'Render',
];

/**
 * Structured skill taxonomy organized across seven core categories
 * with zero duplicates and zero exaggerated proficiency levels.
 */
export const SKILL_GROUPS = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    items: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'C' },
      { name: 'C++' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
    ],
  },
  {
    id: 'databases-backend',
    title: 'Databases & Backend Services',
    items: [
      { name: 'Supabase' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
    ],
  },
  {
    id: 'dev-tools-ides',
    title: 'Development Tools & IDEs',
    items: [
      { name: 'VS Code', title: 'Visual Studio Code (VS Code)' },
      { name: 'Antigravity' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Linux' },
      { name: 'Streamlit' },
      {
        name: 'Code::Blocks',
        note: 'Computer Graphics',
        title: 'Code::Blocks (used for Computer Graphics development)',
      },
    ],
  },
  {
    id: 'ai-prompting',
    title: 'AI & Prompting',
    items: [{ name: 'Prompt Engineering' }],
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization',
    items: [
      { name: 'Tableau' },
      { name: 'Orange' },
    ],
  },
  {
    id: 'devops-deployment',
    title: 'DevOps & Deployment',
    items: [
      { name: 'Docker' },
      { name: 'GitHub Actions' },
      { name: 'CI/CD' },
      { name: 'Vercel' },
      { name: 'Render' },
    ],
  },
];

/**
 * Projects — Verified App Showcases (6 projects across 4 groups)
 * Every technology, feature, commit-verified contribution, and screenshot below
 * is sourced directly from the project repositories and user-supplied captures.
 */
export const PROJECT_GROUPS = [
  {
    id: 'academic-projects',
    title: 'CREATIVE THINKING — ACADEMIC PROJECTS',
    subtitle: 'Individual Creative Thinking Subject Builds',
    filterLabel: 'Academic Projects',
    projects: [
      {
        id: 'pdf-summarizer',
        title: 'PDF-Summarizer',
        category: 'Academic Project · Creative Thinking',
        scope: 'Individual Project',
        type: 'Non-AI Extractive Tool',
        statusBadge: 'Extractive · Non-AI',
        problem:
          'Extracting core takeaways from lengthy PDF research papers takes significant time when reading full documents manually without external AI APIs.',
        contribution:
          'Complete individual project development using prompt engineering — implemented text extraction, sentence scoring, bullet display, and .txt summary export.',
        shortDescription:
          'An individual non-AI Python and Streamlit application that extracts text from uploaded PDF documents and generates extractive bullet-point summaries using word-frequency scoring.',
        fullDescription:
          'Developed individually for the Creative Thinking subject using prompt engineering. PDF-Summarizer reads uploaded PDFs page-by-page with PyPDF2, cleans whitespace using regular expressions, splits text into sentences, scores sentences via word frequency against a built-in stopwords list (note: NLTK is not imported in the current repo requirements.txt or app.py — confirmed non-AI extractive scoring), selects top N sentences using heapq.nlargest, and supports downloading summaries as summary.txt.',
        highlights: [
          'Page-by-page PDF text extraction via PyPDF2',
          'Non-AI extractive summarization using word-frequency scoring and heapq',
          'Configurable bullet-point count and one-click summary.txt download',
        ],
        techStack: ['Python', 'Streamlit', 'PyPDF2'],
        repoUrl: 'https://github.com/varsharani-codes/PDF-Summarizer',
        liveUrl: 'https://summarizer-inbulletpoints.streamlit.app/',
        imageUrl: '/projects/pdf-summarizer.png',
        imageAlt: 'PDF-Summarizer Streamlit application screenshot',
      },
      {
        id: 'kokan-webpage',
        title: 'KOKAN Webpage',
        category: 'Academic Project · Creative Thinking',
        scope: 'Individual Project',
        type: 'Static Tourism Website',
        statusBadge: 'Static HTML / CSS',
        problem:
          'Presenting regional tourism highlights, geography, local cuisine, and a practical itinerary for the Konkan Coast in one structured, easy-to-browse static website.',
        contribution:
          'Complete individual project development using prompt engineering — structured all six sections, responsive grids, tables, CSS popularity chart, and embedded map.',
        shortDescription:
          'A static tourism website introducing travelers and learners to Maharashtra’s Konkan Coast — covering destinations, cuisine, a 3-day travel plan, tourism popularity chart, and map location.',
        fullDescription:
          'Built individually for the Creative Thinking subject using prompt engineering. Konkan Coast - Dream Destination organizes travel content into six anchor-linked sections: About (with overview table for location, climate, specialties, and occupations), Famous Places (Ganpatipule, Tarkarli, Sindhudurg, Ratnagiri, Dapoli), Food & Cuisine cards, a 3-Day Travel Plan table, a pure-CSS Tourism Popularity bar chart, and an embedded Google Maps location iframe.',
        highlights: [
          'Six anchor-linked sections covering overview, places, cuisine, and 3-day itinerary',
          'Pure-CSS tourism popularity bar chart and responsive card grids',
          'Font Awesome icons and embedded Google Maps location view',
        ],
        techStack: ['HTML5', 'CSS3', 'Font Awesome'],
        repoUrl: 'https://github.com/varsharani-codes/KOKANwebpage',
        liveUrl: 'https://varsharani-codes.github.io/KOKANwebpage/',
        imageUrl: '/projects/kokan-preview.webp',
        imageAlt: 'Ganpatipule coastal image featured in the KOKAN Webpage project',
      },
    ],
  },
  {
    id: 'development-projects',
    title: 'SOFTWARE DEVELOPMENT PROJECTS',
    subtitle: 'Full-Stack Web Applications & Engineering Ownership',
    filterLabel: 'Software Development',
    projects: [
      {
        id: 'crewforge-ai',
        title: 'CrewForge AI',
        category: 'Software Prototype · Team Twin Tech',
        scope: 'Team Twin Tech · Prototype',
        scopeBadge: 'Team Twin Tech',
        type: 'Software Prototype · Event Staffing & Crew Assembly',
        statusBadge: 'Prototype · Team Twin Tech',
        problem:
          'Event organizers, festival directors, and production managers struggle to coordinate reliable freelance crews across skills, availability, budgets, and locations—and risk disruption when critical roles (such as sound engineers, photographers, or security) drop out last minute.',
        workflow:
          'Organizers create and manage events through Draft, Published, In Progress, Completed, and Cancelled stages. A 5-factor matching engine scores candidates on skills, availability, reliability, budget fit, and proximity while flagging schedule conflicts. High-risk roles can be paired with standby backups for 1-click replacement synced directly to crew call sheets.',
        contributionGroups: [
          {
            label: 'My Verified Feature Contributions',
            items: [
              'Added crew certificate management, Help Center, and event team approval workflows',
              'Integrated mobile navigation updates and call sheet coordination',
              'Synchronized live search with certificate, Help Center, and approval views',
            ],
          },
          {
            label: 'My Verified Supporting Engineering',
            items: [
              'Prepared deployment configuration for Vercel (frontend) and Render (backend)',
              'Improved environment variable protection and .gitignore hygiene',
              'Improved project README documentation',
            ],
          },
        ],
        limitations:
          'Developed as a team software prototype (not a commercial production product). Dashboard views currently blend sample events with live MongoDB records for demonstration.',
        shortDescription:
          'A team-built software prototype by Team Twin Tech that helps event organizers source, match, and coordinate freelance event crews with explainable scoring and backup pairing.',
        fullDescription:
          'CrewForge AI is a team-developed software prototype created by Team Twin Tech to simplify event staffing and crew coordination for organizers, freelancers, and admins. Built on React, TypeScript, Express, and MongoDB Atlas, it pairs role-based access (JWT and bcrypt) with event lifecycle tracking, a 5-factor explainable matching engine, conflict detection, and 1-click standby backup pairing. It is presented as an academic/team prototype rather than a commercial production platform.',
        highlights: [
          'Multi-role Organizer, Freelancer, and Admin workflows backed by JWT & bcrypt authentication',
          '5-factor explainable crew matching (Skills 30%, Availability 25%, Reliability 20%, Budget 15%, Proximity 10%) with conflict detection',
          'Standby backup pairing synced with live assignments and crew call sheets',
          'Global live search, mobile slide-over navigation, and offline cache fallback',
        ],
        techStack: [
          'React',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Node.js',
          'Express',
          'MongoDB',
        ],
        repoUrl: 'https://github.com/varsharani-codes/CrewforgeAI',
        liveUrl: 'https://crewforge-ai.vercel.app/',
        imageUrl: '/projects/crewforge-ai.png',
        imageAlt: 'CrewForge AI web application screenshot',
      },
      {
        id: 'nisarg-connect',
        title: 'Nisarg_Connect',
        category: 'Software Development Project',
        scope: 'Individual Project',
        type: 'Environmental Social Network',
        statusBadge: 'Individual · Deployed',
        problem:
          'Local conservation efforts are scattered, scientific AQI telemetry lacks community context, and English-only environmental tools exclude regional communities.',
        contribution:
          'Complete individual development — designed, implemented, tested, and deployed the frontend, Supabase database schema, RLS policies, triggers, telemetry integration, and 27-language localization.',
        shortDescription:
          'An independently developed, multilingual environmental social network combining community feeds, 24-hour stories, live AQI telemetry (Nisarg Pulse), EcoVibes video reels, and sustainability challenges.',
        fullDescription:
          'Independently built end-to-end with React 19, Vite 8, Tailwind CSS v4, and Supabase (PostgreSQL 15+, Auth, Storage, Realtime, RLS policies, triggers, and RPCs). Serves eco-conscious citizens, grassroots activists, NGOs, students, and the public through multimedia posts, nested replies, Open-Meteo & Copernicus CAMS live air quality telemetry (US EPA & EU CAQI) with 72-hour Recharts trends, 8-category vertical EcoVibes reels, sustainability challenges, and 27-language i18next localization. Deployed on Vercel and Render.',
        highlights: [
          'Live AQI & pollutant telemetry (Open-Meteo & Copernicus CAMS) with 72-hour charts',
          'Community feed, 24-hour stories, EcoVibes video reels, and sustainability challenges',
          '27-language localization with Supabase Auth, RLS, Storage, and PostgreSQL triggers',
        ],
        techStack: [
          'React',
          'Vite',
          'Tailwind CSS',
          'Supabase',
          'PostgreSQL',
          'Recharts',
          'i18next',
        ],
        repoUrl: 'https://github.com/varsharani-codes/Nisarg_Connect',
        liveUrl: 'https://nisarg-connect.vercel.app/',
        imageUrl: '/projects/nisarg-connect.png',
        imageAlt: 'Nisarg_Connect environmental social network screenshot',
      },
    ],
  },
  {
    id: 'team-projects',
    title: 'TEAM PROJECTS',
    subtitle: 'Collaborative College Engineering Builds',
    filterLabel: 'Team Projects',
    projects: [
      {
        id: 'vasundhara-ai',
        title: 'Vasundhara AI',
        category: 'EVS Group Project · 5-Member Team',
        scope: 'Five-Member College Team',
        scopeBadge: '5-Member Team',
        type: 'AI-Powered Litter Detection & Pollution Hotspot Mapping',
        statusBadge: 'EVS Group Project · 5 Members',
        problem:
          'Public litter reporting is often scattered without reliable GPS location data, duplicate reports inflate urgency, and communities lack clear visibility from initial complaint to verified cleanup.',
        workflow:
          'Citizens submit litter photos with GPS coordinates, which the backend checks against municipal boundaries (PMC and PCMC). Photos pass through a YOLOv8/TACO-compatible vision triage pipeline, nearby complaints are clustered into pollution hotspots (≤300m radius with deduplication) and ranked with a 5-factor priority score, and officers/crews track cleanup through photo verification and Recharts dashboards.',
        contributionLabel: 'My Verified Contributions (5-Member Team)',
        contributionItems: [
          'Led the rebranding from EcoWatchAI to Vasundhara AI across repository references and workspace files',
          'Integrated the official Vasundhara AI emblem',
          'Improved website page content for clearer presentation',
          'Contributed to promoting the FastAPI backend integration',
          'Participated in Phase 1 application stabilization and cross-service synchronization',
        ],
        limitations:
          'The team’s computer-vision module includes a YOLOv8/TACO pipeline that transparently uses a heuristic fallback when local PyTorch weights are unavailable, and 2D images cannot physically measure waste weight. Current GeoJSON boundary checks cover PMC and PCMC, with broader city uploads, cloud object storage, and offline PWA sync documented as future improvements.',
        shortDescription:
          'A five-member EVS college group project connecting citizen litter reporting, AI-assisted image triage, and interactive map hotspot visualization to support cleaner urban waste management.',
        fullDescription:
          'Vasundhara AI is a five-member Environmental Studies (EVS) college group project focused on litter detection and pollution hotspot mapping. Built with React, Vite, Tailwind CSS, Leaflet, Recharts, Python, FastAPI, PostgreSQL/SQLite (WAL), and Docker/Nginx, it brings citizens, municipal officers, and cleanup teams onto one map-based platform—helping communities identify recurring dumping zones, reduce duplicate reporting, and track cleanup awareness and verification. My individual role focused on branding, content, FastAPI integration promotion, and stabilization rather than building the entire system or AI model.',
        highlights: [
          'Citizen photo-and-GPS litter reporting with GeoJSON municipal boundary validation (PMC & PCMC)',
          'Leaflet GIS hotspot clustering (≤300m radius, deduplicated) and 5-factor priority scoring',
          'FastAPI backend with YOLOv8/TACO-compatible triage pipeline (heuristic fallback when model weights are absent)',
          'Multi-tenant municipal RBAC, Recharts analytics dashboards, and Docker/Nginx deployment setup',
        ],
        techStack: [
          'React',
          'Vite',
          'Tailwind CSS',
          'Leaflet',
          'Recharts',
          'Python',
          'FastAPI',
          'PostgreSQL',
          'SQLite',
          'YOLOv8',
          'Docker',
          'Nginx',
        ],
        repoUrl: 'https://github.com/Sakshi-Pathare/VasundharaAI',
        liveUrl: 'https://vasundhara-ai.vercel.app/',
        imageUrl: '/projects/vasundhara-ai.png',
        imageAlt: 'Vasundhara AI environmental intelligence platform screenshot',
      },
    ],
  },
  {
    id: 'integrated-academic-projects',
    title: 'INTEGRATED ACADEMIC PROJECT · SEMESTER 3',
    subtitle: 'Four Core Software Engineering Subjects Integrated into One Application',
    filterLabel: 'Integrated Academic',
    projects: [
      {
        id: 'clash-of-bytes',
        title: 'Clash of Bytes',
        category: 'INTEGRATED ACADEMIC PROJECT · SEMESTER 3',
        scope: 'Team Project',
        type: 'Two-Player Fighting Game',
        statusBadge: 'Integrated Academic Project · Semester 3',
        shortDescription:
          'A two-player fighting game developed as an integrated third-semester team project, combining concepts and practical implementations from four core Software Engineering subjects into one interactive application.',
        fullDescription:
          'Clash of Bytes is a two-player fighting game developed as a team-based integrated academic project for the third semester. It combines concepts and practical implementations from four core Software Engineering subjects—Computer Graphics, Data Structures & Algorithms, Computer Organization & Architecture, and Object-Oriented Programming with Java—into one interactive application.',
        subjectIntegration: [
          {
            code: 'CG',
            subject: 'Computer Graphics',
            items: [
              'Bresenham Line and Circle Algorithms',
              '2D Clipping',
              'Shading and 3D Transformations',
              'Interactive graphics practicals',
            ],
          },
          {
            code: 'DSA',
            subject: 'Data Structures & Algorithms',
            items: [
              'Linked Lists',
              'Stack and Queue',
              'Searching and Sorting',
              'Hashing and Sparse Matrices',
            ],
          },
          {
            code: 'COA',
            subject: 'Computer Organization & Architecture',
            items: [
              '80386 ALU Simulation',
              'x86-64 Assembly Damage Engine',
              'Hex to Packed-BCD Conversion',
              'Control Unit Micro-Decoder',
            ],
          },
          {
            code: 'OOP',
            subject: 'Object-Oriented Programming with Java',
            items: [
              'Inheritance and Polymorphism',
              'Java Collections',
              'Exception Handling',
              'Generics and File Handling',
              'Swing GUI',
            ],
          },
        ],
        subjectTags: ['CG', 'DSA', 'COA', 'OOP with Java'],
        techStack: ['Java', 'Swing GUI', 'x86-64 Assembly'],
        repoUrl: 'https://github.com/varsharani-codes/Clash-Of-Bytes',
        liveUrl: 'https://clash-of-bytes-game-frontend.vercel.app/',
        imageUrl: '/projects/clash-of-bytes.jpg',
        imageAlt: 'Clash of Bytes two-player fighting game gameplay screenshot showing Ironclad Warrior vs Shadow Ninja in the Victorian Mansion Grand Hall',
      },
    ],
  },
];

// Flat convenience export derived from PROJECT_GROUPS (single source of truth)
export const PROJECTS = PROJECT_GROUPS.flatMap((group) => group.projects);

/**
 * Internship Experience (Chapter 01)
 * Strictly verified details only—no invented duration, tasks, or responsibilities.
 */
export const INTERNSHIPS = [
  {
    id: 'cisco-sip',
    title: 'Cisco Virtual Internship — SIP',
    organization: 'Cisco',
    summary: 'Cisco Virtual Internship · Summer internship after first year.',
    certificateUrl:
      'https://drive.google.com/file/d/1VwFws6w47F6wCFTMCE2SWKBu2ACJt5Gh/view?usp=drive_link',
  },
];

/**
 * Achievements & Recognition (Chapter 02)
 * Ordered as a vertical editorial milestone timeline.
 * Zero college projects, zero course completion certificates, zero duplicates.
 * Pending certificates/images remain non-clickable until provided.
 */
export const ACHIEVEMENTS = [
  {
    id: 'sih-2026-netra-x',
    title: 'NETRA-X — SIH Internal Round Cleared',
    tag: 'Internal Qualification',
    organization: 'MIT Academy of Engineering',
    date: '5 September 2026',
    summary:
      'Internal round cleared — Top 50 among 250+ team entries (internal-round qualification only).',
    details:
      'Team members: Varsharani Patil, Sakshi Pathare, Vivek Dhamale, Chaitanya Sonaje, Sahil Solanke, Krishna Mishra.',
    certificateUrl: '',
  },
  {
    id: 'vit-codeapex-3',
    title: 'VIT CodeApex 3.0 — Team VISHWAM',
    tag: 'Hackathon',
    organization: "Artificial Intelligence Students' Forum (AISF), VIT Pune",
    date: '',
    summary:
      'iMocha Track 2 · Project: Parikshit — AI-powered codebase mentor.',
    details:
      'AI-Powered Codebase Mentor and Autonomous Software Engineering Assistant helping developers understand unfamiliar codebases, identify bugs, validate AI-generated code, execute tests, and verify results.',
    certificateUrl:
      'https://drive.google.com/file/d/1XweP0E41rj8zRfKkQzDnS9G4Jfido3T1/view?usp=drive_link',
  },
  {
    id: 'mit-india-hackathon-2026',
    title: 'MIT India Hackathon (National Level)',
    tag: 'Hackathon',
    organization: 'Maharashtra Institute of Technology · IRS & IES 2026',
    date: '',
    summary:
      'Certificate of Participation — A Flagship Innovation Track of IRS & IES 2026 (Industry Institute Reconnect Summit Pune 2026).',
    details: '',
    certificateUrl:
      'https://drive.google.com/file/d/1O32JADrgRvhYaReNQpyZKiX4CVGYdBTh/view?usp=drive_link',
  },
  {
    id: 'datathon-2026',
    title: 'Datathon 2026 — Team NexTech',
    tag: 'Participation',
    organization: 'MIT Academy of Engineering · GirlScript Club',
    date: '',
    summary: 'Participation certificate.',
    details: '',
    certificateUrl:
      'https://drive.google.com/file/d/1gAvOoZvtL1U911MZozLmXQ36DUPlQBwm/view?usp=drive_link',
  },
  {
    id: 'codewars',
    title: 'CodeWars participation',
    tag: 'Competition',
    organization: 'Algo Vedas Club & ASTRA, MIT AOE',
    date: '',
    summary: 'Technical competition participation.',
    details: '',
    certificateUrl:
      'https://drive.google.com/file/d/1scKIsO1TimTMxcQDA562gw94envvg622/view?usp=drive_link',
  },
  {
    id: 'pccoe-indradhanu',
    title: 'PCCOE Indradhanu',
    tag: 'Hackathon',
    organization: 'PCCOE',
    date: '',
    summary: 'Team-based college hackathon participation.',
    details: '',
    // Add verified Google Drive/PDF URL below once certificate is received
    certificateUrl: '',
    certificatePending: true,
  },
];

/**
 * Academic Recognition (Directly visible outside collapsed categories)
 * Actual award photographs — zero trophy placeholders, zero duplication.
 */
export const ACADEMIC_RECOGNITION = [
  {
    id: 'best-student-10th',
    title: 'Best Student Award — 10th Standard',
    organization: 'Saraswati English Medium School, Talandage',
    imageUrl: '/recognition/10th-best-student.jpg',
    imageAlt:
      'Best Student Award — 10th Standard stage recognition at Saraswati English Medium School, Talandage',
  },
  {
    id: 'best-student-12th',
    title: 'Best Student Award — 12th Standard',
    organization: "KLE Society's Independent Pre-University College, Nipani",
    imageUrl: '/recognition/12th-best-student.jpeg',
    imageAlt:
      "Best Student Award — 12th Standard farewell recognition at KLE Society's Independent Pre-University College, Nipani",
  },
];

/**
 * Earlier Recognition (Optional, visually secondary school recognition)
 * Keep entries here only when an actual verified photo/image is available.
 */
export const EARLIER_RECOGNITION = [
  {
    id: 'best-student-10th',
    title: '10th Standard — Best Student',
    institution: 'Saraswati English Medium School, Talandage',
    imageUrl: '/recognition/10th-best-student.jpg',
    imageAlt: 'Stage recognition at Saraswati English Medium School, Talandage',
  },
  // Add 12th Standard recognition once image is provided:
  // {
  //   id: 'best-student-12th',
  //   title: '12th Standard — Best Student',
  //   institution: 'KLE Independent PU College, Nipani',
  //   imageUrl: '/recognition/12th-best-student.jpg',
  //   imageAlt: '12th Standard Best Student recognition at KLE Independent PU College, Nipani',
  // },
];

export const FOOTER = {
  closingLine: 'B.Tech Software Engineering · MIT Academy of Engineering, Alandi',
};

/**
 * Education Timeline
 * Verified details confirmed from old portfolio & user approval.
 * Optional `imageUrl` can be enabled later if campus photos are approved.
 */
export const EDUCATION = [
  {
    id: 'ssc-saraswati',
    level: 'School',
    degree: 'Secondary School Certificate (10th)',
    institution: 'Saraswati English Medium School, Talandage',
    period: '2023',
    status: 'Completed',
    results: [
      { label: 'Result', value: '95.20%' },
    ],
    details:
      'Completed schooling through Class 10 under the SSC Board Examination with strong academic consistency.',
    resultLinks: [
      {
        label: '10th Result',
        url: 'https://drive.google.com/file/d/1Zuim4QiSN5ICta0SCgQd671vv0_ZKUPg/view?usp=drivesdk',
      },
    ],
    imageUrl: '/education/saraswati-school.jpeg',
    imageAlt: 'Saraswati English Medium School, Talandage campus',
  },
  {
    id: 'hsc-kle',
    level: 'Junior College',
    degree: 'Higher Secondary / 12th (KSEAB Board)',
    institution: 'KLE Independent PU College, Nipani',
    period: '2023 – 2025',
    status: 'Completed',
    results: [
      { label: 'Result', value: '92.50%' },
    ],
    details:
      'Completed 11th and 12th in Belagavi, Karnataka, building a strong analytical foundation for engineering studies.',
    resultLinks: [
      {
        label: '12th Result',
        url: 'https://drive.google.com/file/d/180bVsOk8awoJ4PxwrLwpVkZd23uUtDtJ/view?usp=drivesdk',
      },
    ],
    imageUrl: '/education/kle-pu-college.jpg',
    imageAlt: 'KLE Independent PU College, Nipani campus',
  },
  {
    id: 'btech-mitaoe',
    level: 'Engineering',
    degree: 'B.Tech in Software Engineering',
    institution: 'MIT Academy of Engineering, Alandi, Pune',
    period: '2025 – 2029',
    status: 'Currently Pursuing',
    results: [
      { label: 'Semester 1 SGPA', value: '8.48/10' },
      { label: 'Semester 2 SGPA', value: '8.9/10' },
    ],
    details:
      'Currently pursuing a B.Tech in Software Engineering, focusing on programming fundamentals, DSA, web development, AI exploration, and collaborative projects.',
    resultLinks: [
      {
        label: 'View 1st Year Marksheet',
        url: 'https://drive.google.com/file/d/1QkrOMUSs-YKRamV53LzHDTD5AgAe9Ksn/view?usp=sharing',
        icon: 'file',
      },
    ],
    imageUrl: '/education/mitaoe-college.jpg',
    imageAlt: 'MIT Academy of Engineering, Alandi, Pune campus',
  },
];

/**
 * Academic Journey & Technical Coursework
 * Official semester-wise subject names and verified status only.
 * Semester 3 is strictly marked as "Registered Coursework" (not completed).
 */
export const COURSEWORK = [
  {
    id: 'semester-1',
    semesterNumber: '01',
    semesterLabel: 'SEMESTER 01',
    term: 'December 2025',
    focus: 'Foundations',
    status: 'Completed',
    sgpa: '8.48 / 10',
    subjects: [
      { name: 'Calculus & Differential Equations' },
      { name: 'Foundations of Computing' },
      {
        name: 'Linux Fundamentals and Programming',
        icon: 'Linux',
      },
      { name: 'Indian Knowledge System (Vedic Mathematics)' },
      { name: 'Science of Nature' },
      { name: 'Applied Mechanics' },
      { name: 'Design Thinking' },
      { name: 'Liberal Learning' },
    ],
  },
  {
    id: 'semester-2',
    semesterNumber: '02',
    semesterLabel: 'SEMESTER 02',
    term: 'May 2026',
    focus: 'Computing & Data',
    status: 'Completed',
    sgpa: '8.9 / 10',
    subjects: [
      { name: 'Statistics and Integral Calculus' },
      { name: 'Essentials of Data Science' },
      { name: 'Discrete Structure' },
      {
        name: 'Data Visualization',
        icon: 'Data Visualization',
      },
      { name: 'Engineering Physics' },
      { name: 'Digital Electronics Engineering' },
      { name: 'Communication Skills-English' },
      {
        name: 'Creative Technologies',
        note: 'Learned practical web fundamentals',
        practical: ['HTML', 'CSS', 'Basic JavaScript'],
      },
      { name: 'Universal Human Values' },
    ],
  },
  {
    id: 'semester-3',
    semesterNumber: '03',
    semesterLabel: 'SEMESTER 03',
    term: 'Currently Studying',
    focus: 'Core Software Engineering',
    status: 'Registered Coursework / Currently Studying',
    sgpa: null,
    subjects: [
      { name: 'Project Design' },
      { name: 'Internship Life and Soft Skills' },
      { name: 'Prototyping' },
      {
        name: 'Problem Solving Using OOP (Java)',
        icon: 'Java',
        note: 'Java programming and Object-Oriented Programming concepts',
      },
      { name: 'Environmental Science' },
      { name: 'Universal Human Values-II' },
      {
        name: 'Data Structures',
        icon: 'Data Structures & Algorithms',
      },
      {
        name: 'Computer Graphics',
        icon: 'OpenGL',
        note: 'OpenGL and computer graphics programming fundamentals',
      },
      {
        name: 'Computer Organization and Architecture',
        icon: 'Assembly Basics',
        note: 'Assembly language basics and computer architecture concepts',
      },
      { name: 'Universal Human Values-II Practical' },
      { name: 'Programming Lab' },
      { name: 'Computer Graphics Lab' },
      { name: 'Computer Organization and Architecture Lab' },
    ],
  },
];

/**
 * Course Completion Certificates
 * Grouped by subject area and learning progression (foundational -> applied).
 * Strictly course completion credentials (no internships, hackathons, or competitions).
 * Zero duplicate entries; only verified URLs, issuers, and dates are included.
 */
export const CERTIFICATE_CATEGORIES = [
  {
    id: 'programming-dev',
    title: 'Programming & Software Development',
    icon: 'Code2',
    certificates: [
      {
        id: 'cisco-python-1',
        title: 'Python Essentials 1',
        issuer: 'Cisco Networking Academy · Python Institute',
        date: 'Mar 30, 2026',
        url: 'https://drive.google.com/file/d/1A5dVBmzW0isSkhx5yZL-AopWfbKU1muE/view?usp=drive_link',
      },
      {
        id: 'cisco-python-2',
        title: 'Python Essentials 2',
        issuer: 'Cisco Networking Academy · Python Institute',
        date: 'Mar 31, 2026',
        url: 'https://drive.google.com/file/d/17haN4ut7YfXHTr9w_7-AWxfhjB_kDo4T/view?usp=drive_link',
      },
      {
        id: 'js-essentials-1',
        title: 'JavaScript Essentials 1',
        issuer: '',
        date: '',
        url: 'https://drive.google.com/file/d/1K1AtpN7VNxtfCbloGmtTOMhSKVFZPOY2/view?usp=drive_link',
      },
      {
        id: 'js-essentials-2',
        title: 'JavaScript Essentials 2',
        issuer: '',
        date: '',
        url: 'https://drive.google.com/file/d/1EnraFZvzg4h85QNj-LYAW2rP4LlfLajs/view?usp=drive_link',
      },
      {
        id: 'ibm-learn-javascript',
        title: 'IBM JavaScript Certificate',
        issuer: 'IBM SkillsBuild · Codecademy',
        date: 'Mar 17, 2026',
        url: 'https://drive.google.com/file/d/1ej8lvx68m55Yde85Iw-EJYCnX__sxRoe/view?usp=drive_link',
      },
    ],
  },
  {
    id: 'ai-genai',
    title: 'Artificial Intelligence & Generative AI',
    icon: 'BrainCircuit',
    certificates: [
      {
        id: 'ibm-ai-fundamentals',
        title: 'Artificial Intelligence Fundamentals',
        issuer: 'IBM SkillsBuild',
        date: 'Mar 19, 2026',
        url: 'https://drive.google.com/file/d/1TzXFdReA6LBJMYZl0cmMGziC8aNcmkMr/view?usp=drive_link',
        badgeUrl:
          'https://www.credly.com/badges/ac732d47-3ff6-4766-804d-9f77925b66de',
      },
      {
        id: 'intro-modern-ai',
        title: 'Introduction to Modern AI',
        issuer: '',
        date: '',
        url: 'https://drive.google.com/file/d/1gfBMLEdT9-ZlyF-_cTyVLgpEYbFNGWfF/view?usp=drive_link',
      },
      {
        id: 'practical-guide-genai',
        title: 'Practical Guide to Generative AI Systems',
        issuer: '',
        date: '',
        url: 'https://drive.google.com/file/d/152aExGn4rc7YCbz3DPxh4jmkbI_oK6TG/view?usp=drive_link',
      },
      {
        id: 'anthropic-claude-101',
        title: 'Claude 101',
        issuer: 'Anthropic',
        date: '',
        url: 'https://drive.google.com/file/d/1rJ5lbiHFJbY5Q4ljS4TyQssL0amMcIWf/view?usp=drive_link',
      },
      {
        id: 'anthropic-ai-foundations',
        title: 'AI Fluency: Framework & Foundations',
        issuer: 'Anthropic',
        date: '',
        url: 'https://drive.google.com/file/d/18P-Imj6pD7IjjH0FKDW-vBmLfFLvupaL/view?usp=drive_link',
      },
      {
        id: 'anthropic-ai-students',
        title: 'AI Fluency for Students',
        issuer: 'Anthropic',
        date: '',
        url: 'https://drive.google.com/file/d/1UQS5DGp5CGftFGht8qrfc6ipZoG9_DtP/view?usp=drive_link',
      },
      {
        id: 'anthropic-ai-nonprofits',
        title: 'AI Fluency for Nonprofits',
        issuer: 'Anthropic & GivingTuesday',
        date: '',
        url: 'https://drive.google.com/file/d/1lC6voz75nfPSYat3wmVUHlsbARJ4gLHz/view?usp=drive_link',
      },
    ],
  },
  {
    id: 'data-analytics-viz',
    title: 'Data Analytics & Visualization',
    icon: 'ChartNoAxesCombined',
    certificates: [
      {
        id: 'data-analytics-essentials',
        title: 'Data Analytics Essentials',
        issuer: '',
        date: '',
        url: 'https://drive.google.com/file/d/1LzcVo0fFlVxnwLUA8xMQ3tOtWAIqmyGv/view?usp=drive_link',
      },
      {
        id: 'ibm-data-viz',
        title: 'The Importance of Data Visualization',
        issuer: 'IBM SkillsBuild',
        date: 'Apr 21, 2026',
        url: 'https://drive.google.com/file/d/1afnYfCdo5Jdf73nMF4OXLBi7A3EvWlR4/view?usp=drive_link',
      },
      {
        id: 'apply-ai-customer-reviews',
        title: 'Apply AI: Analyze Customer Reviews',
        issuer: '',
        date: '',
        url: 'https://drive.google.com/file/d/1fTdkIwsiz_gNiaToCs1foZvnsDK3KH_1/view?usp=drive_link',
      },
    ],
  },
  {
    id: 'professional-dev',
    title: 'Professional Development',
    icon: 'BriefcaseBusiness',
    certificates: [
      {
        id: 'ibm-career-management',
        title: 'Career Management Essentials',
        issuer: 'IBM SkillsBuild',
        date: 'Mar 17, 2026',
        url: 'https://drive.google.com/file/d/15DOtzAbtUw0PWUyiP0-E18VccRVIBn_H/view?usp=drive_link',
        badgeUrl:
          'https://www.credly.com/badges/320185ab-2d0b-4ba3-b7bd-d44ad8e72e06',
      },
    ],
  },
];

// Flat convenience export derived from CERTIFICATE_CATEGORIES (single source of truth)
export const CERTIFICATES = CERTIFICATE_CATEGORIES.flatMap(
  (group) => group.certificates
);
