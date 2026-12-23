export const PROFILE = {
  name: 'Roger Jaden',
  firstName: 'ROGER',
  lastName: 'JADEN',
  roles: ['JAVA BACKEND', 'SDE', 'AI / ML'],
  taglines: [
    'BUILDING BACKEND SYSTEMS THAT MAKE SENSE.',
    'FROM API DESIGN TO PRODUCTION DEPLOYMENT.',
    'LEARNING DEEPLY. SHIPPING CONSISTENTLY.',
  ],
  subtitle:
    'DESIGNING BACKEND APIS, AUTHENTICATION FLOWS, AND DATA MODELS THAT HOLD UP PAST LOCALHOST.',
  description:
    'SPRING BOOT SERVICES WITH CLEAN BOUNDARIES, DEEP LEARNING MODELS THAT ACTUALLY GENERALIZE, AND PRODUCTION DEPLOYMENTS BUILT WITH INTENTION.',
  catchphrase: 'LESS TALK. MORE SHIPPING.',
  catchphraseNote: '(no, seriously.)',
  disclaimers: [
    "yes, i built this from scratch. no, i don't recommend it.",
    'runs on java, caffeine, and questionable git commits.',
    'the animations are intentional. the bugs are character.',
  ],
  email: 'rogerjaden384@gmail.com',
  phone: '+91 9976141541',
  resume: '/Resume_RogerJaden.pdf',
  music: '/music/portfolio-track.mp3',
  social: {
    email: {
      url: 'mailto:rogerjaden384@gmail.com',
      display: 'rogerjaden384@gmail.com',
    },
    linkedin: {
      url: 'https://www.linkedin.com/in/rogerjaden384',
      display: 'linkedin.com/in/rogerjaden384',
    },
    github: {
      url: 'https://github.com/Rogerjaden',
      display: 'github.com/Rogerjaden',
    },
    leetcode: {
      url: 'https://leetcode.com/u/Rogerjaden/',
      display: 'leetcode.com/u/Rogerjaden',
    },
    portfolio: {
      url: 'https://rogerjaden-portfolio.onrender.com',
      display: 'rogerjaden-portfolio.onrender.com',
    },
  },
};

export const MARQUEE_STACK = [
  'JAVA',
  'SPRING BOOT',
  'SPRING SECURITY',
  'REST APIS',
  'POSTGRESQL',
  'MYSQL',
  'REACT',
  'DOCKER',
  'JWT',
  'REDIS',
  'KAFKA',
  'PYTHON',
  'PYTORCH',
  'FASTAPI',
  'COMPUTER VISION',
  'DEEP LEARNING',
];

export const FLOATING_SNIPPETS = [
  { text: '@RestController', top: '15%', right: '5%', rotate: '12deg', opacity: 0.05 },
  { text: 'docker compose up --build', bottom: '20%', left: '3%', rotate: '-6deg', opacity: 0.04 },
  { text: 'SELECT * FROM bookings;', top: '45%', right: '2%', rotate: '90deg', opacity: 0.03 },
  { text: 'Authorization: Bearer <token>', top: '70%', left: '2%', rotate: '-3deg', opacity: 0.04 },
  { text: 'accuracy: 93.37% · model evaluated', bottom: '40%', right: '4%', rotate: '8deg', opacity: 0.04 },
];

export const EXPERIENCE = [
  {
    year: '2026',
    title: 'BUILDING PRODUCTION-MINDED PROJECTS — INDEPENDENT',
    duration: '2026 — Present',
    location: 'Tamil Nadu, India · Remote',
    monogram: 'RJ',
    description:
      'designing backend APIs, authentication flows, database relationships, and deployment workflows while preparing for an SDE-1 role.',
    highlights: [
      'Architecting CloudVault — a scalable cloud file-storage platform with nested folders, quotas, permission-based sharing, Kafka async events, Redis caching/rate limiting, and S3-compatible storage.',
      'Designing resilient REST APIs, relational schemas with indexing and transactions, and containerized Docker Compose + GitHub Actions delivery pipelines.',
      'Practicing daily DSA problem-solving (200+ solved on LeetCode) and system design trade-offs for SDE-1 readiness.',
    ],
    skills: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'PostgreSQL',
      'Kafka',
      'Redis',
      'Docker',
      'AWS S3',
      'React',
    ],
  },
  {
    year: '2025',
    title: 'BACKEND DEVELOPMENT INTERN — CODE ALPHA',
    duration: '01 Jul — 31 Jul 2025',
    location: 'Tamil Nadu, India · Virtual',
    monogram: 'CA',
    description:
      'developed a URL Shortener featuring URL validation, automatic short-code generation, redirection, and MySQL integration. built an Event Registration System with JWT authentication, Spring Security, event management, participant registration, form validation, REST APIs, and PostgreSQL integration.',
    highlights: [
      'Built a URL shortener service with input URL validation, deterministic short-code generation, HTTP redirection, and MySQL persistence.',
      'Developed an end-to-end Event Registration System using Java Spring Boot and React.js backed by PostgreSQL.',
      'Implemented stateless JWT authentication, Spring Security role guards, form validation, and structured REST API contracts.',
    ],
    skills: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'React.js',
      'REST APIs',
      'SQL',
      'JWT',
      'MySQL',
      'PostgreSQL',
    ],
  },
  {
    year: '2025',
    title: 'WEB DEVELOPMENT INTERN — CODSOFT',
    duration: '25 Jan — 25 Feb 2025',
    location: 'Tamil Nadu, India · Virtual',
    monogram: 'CS',
    description:
      'created a vegetarian hotel landing page using React.js and Tailwind CSS. built a personal portfolio website to strengthen practical JavaScript and frontend development skills.',
    highlights: [
      'Built a responsive vegetarian hotel landing page with modular React.js components and Tailwind CSS layouts.',
      'Engineered an interactive personal portfolio website focusing on clean JavaScript fundamentals and responsive design.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    year: '2025',
    title: 'DEEP HYBRID MODEL FOR FEMORAL STEM CLASSIFICATION — RESEARCH PROJECT',
    duration: 'Research Project',
    location: 'PSNA CET · Dindigul, India',
    monogram: 'AI',
    description:
      'built an image classification model for hip X-rays using a hybrid deep-learning approach combining attention and transformer modules; achieved a reported test accuracy of 93.37%.',
    highlights: [
      'Combined ResNet50 backbone, Efficient Channel Attention (ECA) / CBAM attention mechanisms, and a Transformer encoder to classify anatomical, cemented, and uncemented femoral stem implants.',
      'Trained and evaluated on a curated dataset of 2,744 hip X-ray images, achieving 93.37% test accuracy.',
      'Presented the research paper at UNICOTRIPS-26 (8 May 2026).',
    ],
    skills: ['Python', 'PyTorch', 'Deep Learning', 'CNN', 'ECA / CBAM', 'Transformers', 'OpenCV'],
  },
];

export const EDUCATION = [
  {
    year: '2022 — 2026',
    title: 'B.E. ELECTRONICS AND COMMUNICATION ENGINEERING — PSNA CET',
    location: 'Dindigul, Tamil Nadu, India',
    duration: '2022 — 2026',
    gpa: '7.75 / 10',
    monogram: 'PSNA',
    description:
      'PSNA College of Engineering and Technology. focus areas: design, development, fabrication, and maintenance of electronic hardware and communication systems — paired with deep engineering focus on Java backend systems, DSA, and applied deep learning.',
    highlights: [
      'Maintained a 7.75 / 10 CGPA while shipping full-stack backend projects and completing virtual software engineering internships.',
      'Won 1st Place in the Sixth Sense Robotics workshop (Genesis EduTech, Oct 2023) and assembled a working mini drone.',
      'Presented original deep-learning medical imaging research at UNICOTRIPS-26.',
    ],
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Object-Oriented Programming',
      'Digital Signal Processing',
      'Embedded Systems',
      'Deep Learning & Computer Vision',
    ],
  },
];

export const PROJECTS = [
  {
    title: 'CLOUDVAULT',
    status: 'building.',
    building: true,
    description:
      'a cloud file-management application designed around secure file storage, nested folders, quotas, and permission-based sharing.',
    footnote:
      'java · spring boot · spring security · postgresql · react · kafka · redis · docker · aws s3',
    github: 'https://github.com/Rogerjaden',
    live: null,
    highlights: [
      'Building secure file storage with authentication, nested folders, uploads/downloads, storage quotas, and permission-based sharing.',
      'Designed REST APIs and PostgreSQL data model with entity constraints, indexing, pagination, and ACID transactions.',
      'Integrated Kafka asynchronous processing with retries/idempotent consumers, Redis caching & rate limiting, and S3-compatible object storage.',
      'Configuring Docker Compose, GitHub Actions CI, and unit/integration tests with JUnit 5, Mockito, and Testcontainers.',
    ],
    skills: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'PostgreSQL',
      'React',
      'Kafka',
      'Redis',
      'Docker',
      'AWS S3',
      'JUnit 5',
      'Mockito',
      'Testcontainers',
      'GitHub Actions',
    ],
  },
  {
    title: 'BOOKMYSHOW CLONE',
    status: 'shipped.',
    building: false,
    description:
      'a movie-ticket booking application with authentication, time-limited seat locking, bookings, and Razorpay payment workflow design.',
    footnote:
      'java 17 · spring boot · spring security · jwt · react · mysql · razorpay · brevo · docker · render',
    github: 'https://github.com/Rogerjaden/BookMyShow',
    live: 'https://bookmyshow-qlpj.onrender.com',
    highlights: [
      'Built complete REST APIs for authentication, movie discovery, show selection, interactive seat booking, and payments.',
      'Implemented JWT authentication, BCrypt password hashing, email verification, and role-based authorization.',
      'Engineered time-limited seat locks to prevent double bookings under concurrent requests; integrated Razorpay checkout and booking status lifecycle.',
      'Connected Brevo transactional email and deployed frontend + backend on Render with managed MySQL on Aiven.',
    ],
    skills: [
      'Java 17',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL',
      'React',
      'Vite',
      'Razorpay',
      'Brevo API',
      'Docker',
      'Render',
      'Aiven',
    ],
  },
  {
    title: 'FEMORAL STEM CLASSIFICATION',
    status: 'shipped.',
    building: false,
    description:
      'a deep-learning project that classifies femoral stem implant types from hip X-ray images using a hybrid CNN + attention + transformer architecture.',
    footnote:
      'python · pytorch · resnet50 · computer vision · eca attention · transformer encoder · opencv',
    github:
      'https://github.com/Rogerjaden/Deep-Hybrid-Model-For-Classification-of-Femoral-Stem',
    live: null,
    highlights: [
      'Combined ResNet50 feature extraction, Efficient Channel Attention (ECA), and a Transformer encoder for fine-grained orthopedic X-ray classification.',
      'Evaluated on 2,744 hip X-ray images across anatomical, cemented, and uncemented femoral stem classes.',
      'Achieved a reported test accuracy of 93.37% and presented findings at UNICOTRIPS-26.',
    ],
    skills: [
      'Python',
      'PyTorch',
      'ResNet50',
      'CNN',
      'ECA Attention',
      'Transformer Encoder',
      'OpenCV',
      'Computer Vision',
    ],
  },
  {
    title: 'USER MANAGEMENT SYSTEM',
    status: 'shipped.',
    building: false,
    description:
      'a clean, maintainable backend service for registration, authentication, and role-based user management built with Spring Boot and JPA.',
    footnote:
      'java 17 · spring boot · spring security · spring data jpa · hibernate · postgresql · jwt · maven',
    github: 'https://github.com/Rogerjaden',
    live: null,
    highlights: [
      'Built registration, login, and protected user management APIs with JWT stateless auth, BCrypt hashing, and role-based access control.',
      'Structured clean layered architecture with Spring Data JPA, Hibernate persistence, DTO mapping, Bean Validation, and centralized exception handling.',
    ],
    skills: [
      'Java 17',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'PostgreSQL',
      'MySQL',
      'JWT',
      'BCrypt',
      'Maven',
    ],
  },
];

export const SKILLS = [
  {
    title: 'LANGUAGES',
    description: 'java, javascript, python, sql.',
  },
  {
    title: 'BACKEND',
    description:
      'spring boot, spring data jpa, hibernate, spring security, fastapi, rest apis, jwt, bcrypt.',
  },
  {
    title: 'DATABASES & MESSAGING',
    description: 'mysql, postgresql, h2, redis (caching & rate limiting), kafka.',
  },
  {
    title: 'FRONTEND',
    description: 'react, vite, tailwind css, html, css, responsive UI.',
  },
  {
    title: 'TOOLS, TESTING & DEPLOYMENT',
    description:
      'git, github, github actions, maven, postman, junit 5, mockito, testcontainers, docker, docker compose, kubernetes, aws s3, render, vercel.',
  },
  {
    title: 'AI & ML',
    description: 'pytorch, deep learning, computer vision, cnn, transformers, opencv, model evaluation.',
  },
];

export const CODING_STATS_CONFIG = {
  leetcodeUsername: 'Rogerjaden',
  leetcodeUrl: 'https://leetcode.com/u/Rogerjaden/',
  githubUsername: 'Rogerjaden',
  githubUrl: 'https://github.com/Rogerjaden',
  fallbackTotalSolved: 200,
  fallbackEasy: 95,
  fallbackMedium: 90,
  fallbackHard: 15,
  quip: 'I SOLVE PROBLEMS FOR FUN. THE FUN IS DEBATABLE.',
};

export const BLOG_POSTS = [
  {
    slug: 'designing-seat-locking-booking-system',
    date: 'NOTES · BACKEND',
    readTime: '6 min',
    tags: ['Backend', 'Java', 'Concurrency', 'Spring Boot'],
    title: 'Designing Seat Locking for a Booking System',
    excerpt:
      'thinking through expiry, duplicate bookings, and concurrent requests while building a BookMyShow-style ticketing engine.',
    content: [
      'When two users click the same seat in the same second, a naive SELECT-then-UPDATE will happily sell both of them seat J14. Building the BookMyShow Clone forced me to think beyond happy-path CRUD into locking windows, crash recovery, and payment callbacks.',
      '### The Core Problem: Hold Without Blocking Forever',
      'A booking flow has a human gap between picking seats and completing Razorpay checkout. You cannot hold a database row lock across a 5-minute payment page. Instead, you model an explicit temporary seat-lock state with a hard TTL (e.g., 5–10 minutes) backed by atomic status transitions.',
      '### Atomic Acquisition & Idempotent Confirmation',
      '1. Validate show and seat availability inside a single database transaction with row-level locking or optimistic version checks.\n2. Write a LOCKED record stamped with `lockedUntil` and `userId`.\n3. Reject overlapping lock attempts unless the previous lock has expired.\n4. When the payment webhook or verification callback lands, verify ownership and lock validity before transitioning to BOOKED.',
      '### Key Takeaway',
      'Concurrency bugs rarely appear when testing alone on localhost. Designing explicit state machines (`AVAILABLE → LOCKED → BOOKED / EXPIRED`) makes edge cases inspectable, testable, and recoverable.',
    ],
  },
  {
    slug: 'authentication-beyond-login-endpoint',
    date: 'NOTES · JAVA',
    readTime: '7 min',
    tags: ['Java', 'Spring Security', 'JWT', 'Auth'],
    title: 'Building Authentication Beyond the Login Endpoint',
    excerpt:
      'JWT, roles, validation, and the details that make auth reliable across Spring Security applications.',
    content: [
      'Getting `/api/auth/login` to return a JWT is the easiest 20% of authentication. The remaining 80% is what makes an API trustworthy in production.',
      '### What Usually Breaks First',
      'Across the Event Registration System, User Management System, and CloudVault, the real work sits in the boundaries: password hashing with BCrypt, strict DTO validation before hitting service layers, predictable 401 vs 403 responses, and centralized exception handling so stack traces never leak to clients.',
      '### Authorization Is More Than Role Strings',
      'Checking `ROLE_USER` proves who can call an endpoint — it does not prove that user A owns folder #42 in CloudVault or booking #819 in BookMyShow. Ownership checks belong explicitly in the service layer, paired with clean database constraints.',
      '### Key Takeaway',
      'Treat security as architecture, not a single filter class. Stateless JWTs, clear filter chains, email verification, and ownership enforcement compound into an API you can safely extend.',
    ],
  },
  {
    slug: 'model-notebook-to-measurable-results',
    date: 'NOTES · LEARNING',
    readTime: '5 min',
    tags: ['AI/ML', 'PyTorch', 'Computer Vision'],
    title: 'From Model Notebook to Measurable Results',
    excerpt:
      'what i learned while evaluating a hybrid CNN + attention + transformer computer-vision model on 2,744 hip X-rays.',
    content: [
      'Training a deep learning model until loss goes down is easy. Proving that it actually generalizes on clinical X-rays without leaking data across splits is the real engineering work.',
      '### Why Hybrid Architecture Worked',
      'While building the Femoral Stem Classification model, standard CNN backbones captured local edge geometry well, while adding Efficient Channel Attention (ECA) sharpened feature channel weighting and a Transformer encoder modeled global spatial context across the implant silhouette.',
      '### Evaluation Over Hype',
      'Evaluating across 2,744 images spanning anatomical, cemented, and uncemented classes taught me to inspect confusion matrices, class balance, and augmentation leakage rather than chasing a single training epoch spike — culminating in a verified 93.37% test accuracy and a paper presentation at UNICOTRIPS-26.',
      '### Key Takeaway',
      'Reproducible pipelines, disciplined validation splits, and honest error analysis matter far more than adding layers blindly.',
    ],
  },
];

export const FREELANCE = [
  {
    company: 'DEXTER BUILDERS',
    title: 'FRONTEND WEBSITE · CLIENT PROJECT',
    description:
      'modern, responsive landing page and showcase website built for a construction builder client. clean visual hierarchy, mobile-first layouts, and production deployment on Vercel.',
    website: 'https://dexter-builders.vercel.app/',
  },
];

export const SIDE_QUESTS = [
  {
    title: 'DSA PRACTICE — 200+ LEETCODE',
    description:
      'consistent daily problem-solving and strengthening core algorithmic patterns in Java across graphs, DP, trees, and sliding windows.',
  },
  {
    title: 'SYSTEM DESIGN',
    description:
      'learning to reason about trade-offs, service boundaries, caching strategies, async queues, and scalable backend architecture.',
  },
  {
    title: 'SIXTH SENSE ROBOTICS — 1ST PLACE',
    description:
      'secured 1st place in the Sixth Sense Robotics workshop at PSNA College and assembled a working mini drone from scratch.',
  },
  {
    title: 'RESEARCH PAPER — UNICOTRIPS-26',
    description:
      'presented "Deep Hybrid Model-Based Automatic Femoral Stem Classification in Hip Arthroplasty" achieving 93.37% test accuracy.',
  },
  {
    title: 'OPEN SOURCE & FREELANCE',
    description:
      'improving repository quality, documentation, testing, and shipping responsive client websites to sharpen real-world engineering instincts.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nptel-dsa-java',
    issuer: 'NPTEL · IIT Kharagpur',
    monogram: 'IIT',
    date: 'Jul — Oct 2024',
    title: 'Data Structures and Algorithms using Java',
    ongoing: false,
    description:
      'Completed IIT Kharagpur NPTEL certification covering core data structures, asymptotic analysis, graph algorithms, trees, sorting, and object-oriented problem solving in Java.',
    skills: ['Java', 'Data Structures', 'Algorithms', 'Complexity Analysis'],
    credentialURL: null,
  },
  {
    id: 'unicotrips-26',
    issuer: 'UNICOTRIPS-26',
    monogram: 'AI',
    date: 'May 2026',
    title: 'Paper Presentation: Deep Hybrid Femoral Stem Classification',
    ongoing: false,
    description:
      'Presented original research paper "Deep Hybrid Model-Based Automatic Femoral Stem Classification in Hip Arthroplasty" combining ResNet50, ECA attention, and Transformer encoder on 2,744 hip X-ray images (93.37% test accuracy).',
    skills: ['PyTorch', 'Computer Vision', 'ECA Attention', 'Transformers', 'Medical Imaging'],
    credentialURL:
      'https://github.com/Rogerjaden/Deep-Hybrid-Model-For-Classification-of-Femoral-Stem',
  },
  {
    id: 'sixth-sense-robotics',
    issuer: 'Genesis EduTech · PSNA',
    monogram: '1ST',
    date: 'Oct 2023',
    title: 'Sixth Sense Robotics — 1st Place & Workshop',
    ongoing: false,
    description:
      'Awarded 1st place in the Sixth Sense Robotics hands-on workshop hosted by Genesis EduTech at PSNA College of Engineering and Technology.',
    skills: ['Robotics', 'Embedded Systems', 'Computer Vision', 'Hardware Prototyping'],
    credentialURL: null,
  },
  {
    id: 'codealpha-backend',
    issuer: 'CodeAlpha',
    monogram: 'CA',
    date: 'July 2025',
    title: 'Backend Development Internship',
    ongoing: false,
    description:
      'Completed virtual Backend Development internship building a URL Shortener (MySQL) and a JWT-secured Event Registration System using Java Spring Boot, Spring Security, React.js, and PostgreSQL.',
    skills: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'MySQL'],
    credentialURL: 'https://github.com/Rogerjaden',
  },
  {
    id: 'codsoft-web',
    issuer: 'CodSoft',
    monogram: 'CS',
    date: 'Jan — Feb 2025',
    title: 'Web Development Internship',
    ongoing: false,
    description:
      'Completed virtual Web Development internship delivering a React.js + Tailwind CSS hotel landing page and a personal portfolio application.',
    skills: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
    credentialURL: 'https://github.com/Rogerjaden',
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'HOME' },
  { id: 'experience', label: 'EXP' },
  { id: 'education', label: 'EDU' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'blog', label: 'BLOG' },
  { id: 'freelance', label: 'FREELANCE' },
  { id: 'sidequests', label: 'QUESTS' },
  { id: 'certifications', label: 'CERTS' },
  { id: 'contact', label: 'CONTACT' },
];
