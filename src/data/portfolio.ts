export type ProjectCategory = 'systems' | 'fullstack' | 'ai' | 'hardware';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: ProjectCategory[];
  categoryLabels: string[];
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  github: string;
  liveUrl?: string;
}

export interface ExtraRepo {
  name: string;
  lang: string;
  summary: string;
  url: string;
}

export const PROFILE = {
  name: 'Pithani Mohith Sai Satya',
  shortName: 'Mohith Sai Satya',
  initials: 'PM',
  rollNo: '23EC39041',
  institute: 'IIT Kharagpur',
  degree: 'Dual Degree (B.Tech + M.Tech) · E&ECE',
  specialization: 'Vision & Intelligence Systems',
  cgpa: '8.07',
  problemsSolved: '400+',
  phone: '+91 8499899286',
  location: 'Kharagpur / Bengaluru, India',
  incoming: {
    role: 'Incoming Software Intern',
    company: 'Synopsys',
    location: 'Bengaluru',
    term: 'Summer 2027',
    description:
      'Joining Synopsys Bengaluru as a Summer 2027 Software Engineering Intern, bridging systems software, algorithmic optimization, and electronic design automation.'
  },
  links: {
    github: 'https://github.com/Mohith-Techie',
    linkedin: 'https://www.linkedin.com/in/mohith-sai-satya-99b055288/',
    codeforces: 'https://codeforces.com/profile/mohithsaisatya',
    leetcode: 'https://leetcode.com/u/DangerousThunder/'
  }
};

export const CP_STATS = {
  totalLabel: '400+',
  codeforces: {
    handle: 'mohithsaisatya',
    peakRating: 1653,
    peakRank: 'Expert',
    currentRating: 1429,
    currentRank: 'Specialist',
    solved: 271,
    url: 'https://codeforces.com/profile/mohithsaisatya'
  },
  leetcode: {
    handle: 'DangerousThunder',
    total: 127,
    easy: 7,
    medium: 76,
    hard: 44,
    url: 'https://leetcode.com/u/DangerousThunder/'
  },
  topics: [
    'Dynamic Programming',
    'Graph Theory',
    'Trees & Shortest Paths',
    'Greedy & Constructive',
    'IDA* / Heuristic Search',
    'Binary Search',
    'Backtracking',
    'Bitmask & State Compression'
  ]
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'codearena',
    index: '01',
    title: 'CodeArena',
    tagline: 'Distributed Online Judge & Contest Platform',
    category: ['systems', 'fullstack'],
    categoryLabels: ['Systems', 'Full-Stack'],
    year: '2026',
    summary:
      'Distributed competitive programming judge featuring isolated Docker-based code execution, asynchronous job queuing, live contests, and Codeforces-style Elo rating updates.',
    highlights: [
      'Built sandboxed code execution workers with Docker, BullMQ, and Redis for deterministic verdicts and resource isolation.',
      'Integrated a Monaco-based coding workspace with real-time submission status streaming via Socket.IO.',
      'Designed PostgreSQL + Prisma schemas supporting contests, leaderboards, and Elo rating calculation.'
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Docker', 'Socket.IO'],
    github: 'https://github.com/Mohith-Techie/CodeArena'
  },
  {
    id: 'microshell',
    index: '02',
    title: 'MicroShell',
    tagline: 'Minimalist C++ Unix Shell & Process Manager',
    category: ['systems'],
    categoryLabels: ['Systems', 'C++'],
    year: '2026',
    summary:
      'Custom Unix-like shell written in C++ exploring OS-level process creation, inter-process communication, I/O redirection, and user-kernel system call boundaries.',
    highlights: [
      'Implemented command parsing, process spawning, and foreground/background execution control via POSIX syscalls.',
      'Built pipeline chaining and IPC primitives to coordinate multi-process standard input/output streams.',
      'Structured cleanly in modern C++ to demonstrate low-level memory and process lifecycle discipline.'
    ],
    stack: ['C++', 'POSIX', 'IPC', 'Process Management', 'Linux'],
    github: 'https://github.com/Mohith-Techie/MicroShell'
  },
  {
    id: 'financial-risk-engine',
    index: '03',
    title: 'AI/NLP Financial Risk Engine',
    tagline: 'S&P Global & CRISIL Campus Hackathon 2026',
    category: ['ai'],
    categoryLabels: ['AI / NLP'],
    year: '2026',
    summary:
      'Automated NLP and machine learning pipeline built for the S&P Global & CRISIL Campus Hackathon 2026 to extract, analyze, and score financial risk signals.',
    highlights: [
      'Processed financial disclosures and textual signals through an end-to-end Python NLP classification and scoring pipeline.',
      'Surfaced structured risk indicators to support credit and market risk assessment workflows.',
      'Engineered under hackathon time constraints for reproducibility and clear risk interpretability.'
    ],
    stack: ['Python', 'NLP', 'Machine Learning', 'Data Pipelines'],
    github: 'https://github.com/Mohith-Techie/iitkgp-mohith-hackathon'
  },
  {
    id: 'gesturegrid',
    index: '04',
    title: 'GestureGrid',
    tagline: 'Computer-Vision Sliding Puzzle Engine',
    category: ['ai'],
    categoryLabels: ['Computer Vision'],
    year: '2026',
    summary:
      'Touchless sliding puzzle engine driven by real-time hand-landmark detection using MediaPipe and PyGame, architected around strict Model-View-Controller separation.',
    highlights: [
      'Translated live webcam hand landmarks into low-latency directional tile moves via MediaPipe.',
      'Enforced strict MVC decoupling between CV gesture inference, puzzle state logic, and PyGame rendering.',
      'Designed smooth visual state feedback for reliable gesture recognition without hardware touch input.'
    ],
    stack: ['Python', 'MediaPipe', 'PyGame', 'Computer Vision', 'MVC'],
    github: 'https://github.com/Mohith-Techie/GestureGrid'
  },
  {
    id: 'collegecompass',
    index: '05',
    title: 'CollegeCompass',
    tagline: 'Multi-Faceted Discovery & Comparison Platform',
    category: ['fullstack'],
    categoryLabels: ['Full-Stack'],
    year: '2026',
    summary:
      'Full-stack college discovery MVP built with Next.js App Router, Prisma, and Neon Postgres, featuring URL-synced filtering, side-by-side comparison, and optimistic UI.',
    highlights: [
      'Engineered URL-synchronized multi-faceted search so filtered views remain shareable and bookmarkable.',
      'Built a persistent side-by-side comparison engine with cross-category evaluation logic.',
      'Delivered snappy interactions using Next.js App Router, TypeScript, and optimistic UI updates.'
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Neon Postgres', 'App Router'],
    github: 'https://github.com/Mohith-Techie/CollegeCompass',
    liveUrl: 'https://collegecompass-nine.vercel.app'
  },
  {
    id: 'rubiks',
    index: '06',
    title: "Rubik's Cube Solver",
    tagline: "Korf's IDA* Optimal 3x3 Solver in C++",
    category: ['systems'],
    categoryLabels: ['Algorithms', 'C++'],
    year: '2025',
    summary:
      "High-speed 3x3 Rubik's Cube solver implementing Korf's Iterative Deepening A* (IDA*) alongside BFS, DFS, and IDDFS across three polymorphic OOP cube models.",
    highlights: [
      'Solves arbitrary 8-move scrambles in under 3 seconds and 13-move scrambles in under 10 seconds.',
      'Architected three distinct cube representations (including bitboard and array models) behind a unified solver API.',
      'Benchmarked heuristic pruning and branching factor tradeoffs across uninformed and informed graph search.'
    ],
    stack: ['C++', "Korf's IDA*", 'BFS / DFS / IDDFS', 'OOP', 'STL'],
    github: 'https://github.com/Mohith-Techie/rubiks-cube-solver'
  },
  {
    id: 'velozity',
    index: '07',
    title: 'Velozity Workspace',
    tagline: 'Real-Time RBAC Project Dashboard',
    category: ['fullstack'],
    categoryLabels: ['Full-Stack'],
    year: '2026',
    summary:
      'Collaborative project management dashboard featuring API-enforced Role-Based Access Control (RBAC) and live WebSocket activity feeds.',
    highlights: [
      'Enforced granular permission checks at the API middleware layer across roles and workspace resources.',
      'Streamed live task updates and audit activity feeds over WebSockets.',
      'Typed end-to-end with TypeScript across React frontend, Node.js API, Prisma ORM, and PostgreSQL.'
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'WebSockets'],
    github: 'https://github.com/Mohith-Techie/velozity-fullstack-assessment'
  },
  {
    id: 'verilog-rtl',
    index: '08',
    title: 'UART & Moore FSM (Verilog)',
    tagline: 'Synthesizable RTL Design & Testbenches',
    category: ['hardware'],
    categoryLabels: ['Hardware / RTL'],
    year: '2025 – 2026',
    summary:
      'Digital hardware implementations in Verilog including a full Universal Asynchronous Receiver/Transmitter (UART) and Moore finite-state-machine sequence detector.',
    highlights: [
      'Designed modular Verilog transmitter, receiver, baud-rate generator, and Moore FSM state transition logic.',
      'Authored self-checking testbenches to validate timing, framing, and edge-case state transitions in simulation.',
      'Applied digital circuit fundamentals directly relevant to RTL verification and EDA toolchains.'
    ],
    stack: ['Verilog', 'RTL Design', 'Testbenches', 'FSM', 'Digital Logic'],
    github: 'https://github.com/Mohith-Techie/UART'
  }
];

export const MORE_REPOS: ExtraRepo[] = [
  {
    name: 'MiniLedger',
    lang: 'TypeScript · React Native',
    summary: 'Mobile expense & lending ledger with Express and PostgreSQL backend.',
    url: 'https://github.com/Mohith-Techie/MiniLedger'
  },
  {
    name: 'SnakeArena',
    lang: 'JavaScript · Socket.IO',
    summary: 'Real-time LAN multiplayer Snake game with synchronized state and scoring.',
    url: 'https://github.com/Mohith-Techie/SnakeArena'
  },
  {
    name: 'DigitalHeroes',
    lang: 'TypeScript · Next.js',
    summary: 'Golf performance tracking and charity draw platform.',
    url: 'https://github.com/Mohith-Techie/DigitalHeroes'
  },
  {
    name: 'celebrare-photo-gallery',
    lang: 'React · Vite · Tailwind',
    summary: 'Responsive photo gallery application with clean state and filtering.',
    url: 'https://github.com/Mohith-Techie/celebrare-photo-gallery'
  },
  {
    name: 'LunarLanderReinforcement',
    lang: 'Python · TensorFlow',
    summary: 'Deep Q-Learning (DQN) agent with experience replay and target networks.',
    url: 'https://github.com/Mohith-Techie/LunarLanderReinforcement'
  },
  {
    name: 'Movie-recommendation',
    lang: 'Python · Flask · NLP',
    summary: 'Content-based TF-IDF / cosine similarity top-10 recommender served via Flask.',
    url: 'https://github.com/Mohith-Techie/Movie-recommendation'
  },
  {
    name: 'sudoku',
    lang: 'JavaScript · HTML/CSS',
    summary: 'Interactive 9x9 backtracking Sudoku solver with hints and keyboard nav.',
    url: 'https://github.com/Mohith-Techie/sudoku'
  },
  {
    name: 'anomaly-detection',
    lang: 'Python · ML',
    summary: 'Gaussian-based server throughput & latency anomaly detection.',
    url: 'https://github.com/Mohith-Techie/anomaly-detection'
  }
];

export const COURSEWORK = [
  {
    title: 'CS, AI & Vision Systems',
    subtitle: 'Algorithms, intelligence & systems core',
    items: [
      { name: 'Information Retrieval', isNew: true },
      { name: 'Pattern Recognition and Machine Intelligence', isNew: true },
      { name: 'Foundations of Learning Theory', isNew: true },
      { name: 'Data Structures and Object Representation', isNew: true },
      { name: 'Image Processing', isNew: true },
      { name: 'Programming & Data Structures', lab: true },
      { name: 'Algorithms' },
      { name: 'Advanced Operating Systems Design' },
      { name: 'Computer Architecture' },
      { name: 'Database Management Systems' },
      { name: 'Object-Oriented Programming' }
    ]
  },
  {
    title: 'Mathematics & Theory',
    subtitle: 'Optimization, probability & analysis',
    items: [
      { name: 'Linear Algebra & Optimization Models' },
      { name: 'Probability and Statistics' },
      { name: 'Advanced Calculus' },
      { name: 'Linear Algebra' },
      { name: 'Numerical Analysis & Complex Analysis' }
    ]
  },
  {
    title: 'Electronics, Signals & VLSI',
    subtitle: 'Hardware, communication & control',
    items: [
      { name: 'Digital Electronic Circuits', lab: true },
      { name: 'Analog Electronic Circuits', lab: true },
      { name: 'Signals & Systems' },
      { name: 'Semiconductor Devices', lab: true },
      { name: 'Network Theory', lab: true },
      { name: 'Systems and Control' },
      { name: 'Electromagnetic Engineering' },
      { name: 'Analog Communications', lab: true },
      { name: 'RF & Microwave Engineering', lab: true }
    ]
  }
];

export const STACK_GROUPS = [
  {
    title: 'Languages',
    items: ['C++17', 'Python', 'TypeScript', 'JavaScript', 'C', 'Verilog', 'SQL', 'Assembly']
  },
  {
    title: 'Full-Stack & Mobile',
    items: ['React', 'Next.js', 'React Native', 'Node.js', 'Express', 'Flask', 'Prisma', 'PostgreSQL', 'Redis', 'Socket.IO']
  },
  {
    title: 'ML, Vision & Retrieval',
    items: ['TensorFlow', 'Keras', 'Scikit-learn', 'MediaPipe', 'NumPy', 'Pandas', 'NLP / TF-IDF', 'Image Processing']
  },
  {
    title: 'Systems, Cloud & EDA',
    items: ['Docker', 'BullMQ', 'Linux', 'Git', 'AMD Vivado', 'Cadence', 'MATLAB', 'Arduino']
  }
];

export const EDUCATION = [
  {
    period: '2023 – Present',
    degree: 'Dual Degree (B.Tech + M.Tech)',
    institution: 'IIT Kharagpur — E&ECE · Specialization: Vision & Intelligence Systems',
    badge: 'CGPA 8.07 / 10',
    active: true
  },
  {
    period: '2023',
    degree: 'CBSE Class XII Board Examination',
    institution: 'Sasi EM High School, Velivennu (Andhra Pradesh)',
    badge: '92.8%',
    active: false
  },
  {
    period: '2021',
    degree: 'Board of Secondary Education AP (Class X)',
    institution: 'Sasi EM High School, Velivennu (Andhra Pradesh)',
    badge: '10.0 GPA',
    active: false
  }
];

export const RANKS = [
  { metric: '2,287', exam: 'JEE Advanced 2023', detail: 'CRL Rank · Among 2+ lakh candidates', tag: 'IIT JEE' },
  { metric: 'Top 0.3%', exam: 'JEE Mains 2023', detail: 'CRL Rank 3,251 · National level', tag: '99.7%ile' },
  { metric: '230', exam: 'TS EAPCET 2023', detail: 'Out of 3.2 lakh candidates' },
  { metric: '244', exam: 'AP EAPCET 2023', detail: 'Out of 2.25 lakh candidates' },
  { metric: '14', exam: 'AP POLYCET 2021', detail: 'Rank 14 out of 68,137 candidates' }
];

export const CERTIFICATIONS = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI · Coursera · May 2025',
    description:
      '3-course specialization by Andrew Ng covering Supervised & Unsupervised Learning, Neural Networks, Recommender Systems, and Reinforcement Learning.'
  },
  {
    title: "NCC Air Wing 'B' Certificate",
    issuer: 'Indian Air Force · 3 Bengal Tech Air Sqn, IIT KGP · June 2025',
    description:
      'Drill, parade protocol, arms handling, first-aid, and multi-day military training camps & team coordination.'
  }
];

export const EXTRACURRICULAR = [
  'Bronze in Illumination & 5th in Rangoli — Radhakrishnan Hall, Kshitij, IIT Kharagpur',
  'Weightlifting — General Championship (Under 74kg), Radhakrishnan Hall (2024–25)'
];
