export const ROLES = [
  'Full Stack Web Developer',
  'Data Science & ML Enthusiast',
  'CSE (Data Science) Student',
  'Python & MERN Developer',
];

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Internships' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const SWATCH_THEMES = [
  { id: 'yellow', label: 'Sunny Yellow', block: '#FFE156', accent: '#FF6B6B' },
  { id: 'coral', label: 'Coral Pop', block: '#FF8A8A', accent: '#FFE156' },
  { id: 'violet', label: 'Electric Violet', block: '#C5B4FF', accent: '#FFE156' },
  { id: 'teal', label: 'Mint Teal', block: '#72E4DA', accent: '#FF6B6B' },
  { id: 'sky', label: 'Sky Blue', block: '#8FDFFF', accent: '#FFE156' },
  { id: 'peach', label: 'Peach Burst', block: '#FFB88C', accent: '#4ECDC4' },
];

export const MARQUEE_ITEMS = [
  'Python & MERN Stack',
  'Machine Learning & Flask',
  'React & TypeScript',
  '9.28 CGPA • Raghu Engg College',
  'Flipkart GRiD 8.0 Round 2',
  'Infosys Springboard Selected',
  'GenAI & Groq API',
  'LeetCode @pranathii_1127',
];

export const PROFILE_CONTACT = {
  email: 'yarnagulapranathi@gmail.com',
  phoneDisplay: '+91 8688498007',
  phoneHref: '+918688498007',
  location: 'Rajahmundry, Andhra Pradesh, 533105',
  locationSub: 'India • Open to Relocation & Remote Roles',
  github: 'https://github.com/pranathi1127',
  linkedin: 'https://www.linkedin.com/in/pranathiyarnagula',
  leetcode: 'https://leetcode.com/u/pranathii_1127/',
};

export const PROJECTS = [
  {
    id: 1,
    visualType: 'learnloop',
    headerColor: 'var(--pop-coral)',
    title: 'LearnLoop — Educational Web Platform',
    shortTitle: 'LearnLoop',
    category: 'Web Development',
    badgeText: '24-HR HACKATHON PROJECT',
    description:
      'Full-stack gamified learning platform with interactive quizzes, learning streaks, and live leaderboards built in a 24-hour hackathon.',
    impact: 'Earned official Certificate of Achievement for Hackathon project.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    demoLink: 'https://pranathi1127.github.io/LearnLoop/',
    codeLink: 'https://github.com/Charan-718/LearnLoop',
    features: [
      'Gamified quizzes with instant score calculations',
      'Daily user streak counters to boost retention',
      'Real-time leaderboards with MongoDB backend',
    ],
    highlights: [
      { label: 'Architecture', value: 'HTML/CSS/JS client + Node.js & Express.js REST API + MongoDB' },
      { label: 'Build Context', value: 'Engineered end-to-end inside a 24-hour hackathon sprint' },
      { label: 'Recognition', value: 'Official Certificate of Achievement for Hackathon project' },
    ],
  },
  {
    id: 2,
    visualType: 'extinctera',
    headerColor: 'var(--pop-teal)',
    title: 'Extinct Species Prediction System (ExtinctEra)',
    shortTitle: 'ExtinctEra',
    category: 'Machine Learning',
    badgeText: 'MACHINE LEARNING & FLASK',
    description:
      'Machine learning web application to predict extinct animal species and prehistoric habitats using classification models.',
    impact: 'Integrated predictive ML models with interactive Flask web endpoints.',
    tags: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'Bootstrap'],
    demoLink: 'https://pranathi1127.github.io/Extinct-Species-ML/dino_landing_page.html',
    codeLink: 'https://github.com/pranathi1127/Extinct-Species-ML',
    features: [
      'Predictive species classification using Scikit-learn',
      'Prehistoric habitat correlation & visualization',
      'Responsive Bootstrap UI with Flask REST API',
    ],
    highlights: [
      { label: 'ML Pipeline', value: 'Data preprocessing with Pandas and classification models in Scikit-learn' },
      { label: 'Web Serving', value: 'Python Flask REST endpoints connected to a responsive Bootstrap frontend' },
      { label: 'Focus', value: 'Species prediction paired with prehistoric habitat correlation' },
    ],
  },
  {
    id: 3,
    visualType: 'studydesk',
    headerColor: 'var(--pop-violet)',
    title: 'Study Desk — Interactive AI Study Assistant',
    shortTitle: 'Study Desk',
    category: 'AI & Next-Gen',
    badgeText: 'GENAI & REACT + VITE',
    description:
      'AI study assistant converting notes into validated study packs with automated flashcards, quizzes, and spaced-repetition re-tests.',
    impact: 'High-speed Groq API LLM inference with React + TypeScript UI.',
    tags: ['React', 'TypeScript', 'Vite', 'Groq API', 'Express.js'],
    demoLink: 'https://flam-assignment-e9d9.onrender.com/',
    codeLink: 'https://github.com/pranathi1127/Study-Desk',
    features: [
      'Automated note-to-flashcard generation via Groq LLM',
      'Interactive quiz generator with accuracy tracking',
      'Spaced-repetition missed-answer re-test engine',
    ],
    highlights: [
      { label: 'Frontend', value: 'Typed React + TypeScript interface bundled with Vite' },
      { label: 'AI Layer', value: 'Fast LLM inference powered by Groq API via Express.js backend' },
      { label: 'Learning Loop', value: 'Validated study packs with flashcards, quizzes, and spaced re-testing' },
    ],
  },
];

export const EDUCATION_COURSES = [
  'Data Structures & Algorithms (DSA)',
  'Database Management Systems (DBMS)',
  'Object-Oriented Programming (OOP)',
  'Operating Systems (OS)',
  'Cloud Computing Basics',
  'Machine Learning & Data Science',
];

export const SKILL_CATEGORIES = [
  {
    category: 'Programming & Languages',
    icon: 'fa-solid fa-terminal',
    color: 'var(--pop-coral)',
    skills: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 & CSS3'],
  },
  {
    category: 'Machine Learning & Data Science',
    icon: 'fa-solid fa-brain',
    color: 'var(--pop-violet)',
    skills: ['Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Data Analysis'],
  },
  {
    category: 'Web Development & Frameworks',
    icon: 'fa-solid fa-code',
    color: 'var(--pop-teal)',
    skills: ['MERN Stack', 'React', 'Node.js', 'Express.js', 'Flask', 'Bootstrap', 'Vite'],
  },
  {
    category: 'Databases & Storage',
    icon: 'fa-solid fa-database',
    color: 'var(--pop-yellow)',
    skills: ['SQL', 'MongoDB', 'Database Schema Design'],
  },
  {
    category: 'Tools & Platforms',
    icon: 'fa-solid fa-screwdriver-wrench',
    color: 'var(--pop-sky)',
    skills: ['Git', 'GitHub', 'VS Code', 'Groq API'],
  },
  {
    category: 'Computer Science Fundamentals',
    icon: 'fa-solid fa-network-wired',
    color: 'var(--pop-peach)',
    skills: [
      'Data Structures & Algorithms',
      'Cloud Basics',
      'DBMS',
      'Object-Oriented Programming (OOP)',
      'Operating Systems (OS)',
    ],
  },
];

export const INTERNSHIPS = [
  {
    id: 3,
    color: 'var(--pop-coral)',
    period: 'Jun 2026 — Jul 2026',
    role: 'Full Stack Development Intern',
    organization: 'Thiranex Skill Development & Future Tech',
    type: 'Internship',
    highlights: [
      'Completed Full Stack Development internship focused on engineering responsive and user-friendly web applications.',
      'Worked hands-on with HTML, CSS, JavaScript, and modern backend integration concepts.',
    ],
  },
  {
    id: 1,
    color: 'var(--pop-violet)',
    period: 'July 2025 — Sep 2025',
    role: 'Python Full Stack Development Intern',
    organization: 'AICTE Virtual Internship',
    type: 'Virtual Internship',
    highlights: [
      'Completed comprehensive industry training in Python Full Stack Development, covering both frontend architectures and backend design.',
      'Developed end-to-end web applications implementing Python, HTML, CSS, and JavaScript.',
    ],
  },
  {
    id: 2,
    color: 'var(--pop-teal)',
    period: 'Virtual Job Simulation',
    role: 'Data Analytics Intern',
    organization: 'Deloitte | via Forage',
    type: 'Job Simulation',
    highlights: [
      'Analyzed complex datasets to derive strategic, data-driven insights using core data analytics techniques.',
      'Simulated corporate consulting workflows and applied forensic data analysis concepts to evaluate operational scenarios.',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Flipkart GRiD 8.0 Qualifier',
    tag: 'Competition Milestone',
    icon: 'fa-solid fa-bolt',
    color: 'var(--pop-yellow)',
    desc: 'Qualified Round 2 in Flipkart GRiD 8.0, one of India’s premier national engineering and technology flagship competitions.',
  },
  {
    title: 'Selected for Infosys Springboard',
    tag: 'Selection Honor',
    icon: 'fa-solid fa-star',
    color: 'var(--pop-coral)',
    desc: 'Selected for the prestigious Infosys Springboard Virtual Internship Program for technical proficiency and potential.',
  },
  {
    title: 'Outstanding Academic Record (9.28 CGPA)',
    tag: 'Academic Excellence',
    icon: 'fa-solid fa-graduation-cap',
    color: 'var(--pop-teal)',
    desc: 'Maintained a strong 9.28 / 10 CGPA in B.Tech Computer Science and Engineering (Data Science) at Raghu Engineering College.',
  },
  {
    title: 'LeetCode Problem Solver',
    tag: 'DSA & Algorithms',
    icon: 'fa-solid fa-code',
    color: 'var(--pop-violet)',
    desc: 'Consistently practicing algorithms and data structures on LeetCode (@pranathii_1127) across Python & problem solving.',
    link: 'https://leetcode.com/u/pranathii_1127/',
    linkLabel: 'View Profile',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Python Full Stack Development',
    issuer: 'AICTE Virtual Internship',
    icon: 'fa-solid fa-certificate',
    color: 'var(--pop-peach)',
    desc: 'Completed training covering full-stack web concepts with Python, backend development, and responsive frontend UI.',
  },
  {
    title: 'The Joy of Computing using Python',
    issuer: 'NPTEL',
    icon: 'fa-solid fa-award',
    color: 'var(--pop-sky)',
    desc: 'Rigorous national certification program focusing on core Python algorithms, problem solving, and computational thinking.',
  },
  {
    title: 'LearnLoop Hackathon Project Certificate',
    issuer: 'Hackathon Award',
    icon: 'fa-solid fa-trophy',
    color: 'var(--pop-yellow)',
    desc: 'Recognized for engineering the LearnLoop full-stack educational web platform with streaks and leaderboards in a 24-hr hackathon.',
    link: 'https://pranathi1127.github.io/LearnLoop/',
    linkLabel: 'Open LearnLoop',
  },
  {
    title: 'Generative AI Essentials',
    issuer: 'TCS iON Career Edge',
    icon: 'fa-solid fa-brain',
    color: 'var(--pop-violet)',
    desc: 'Focused credential covering foundational Generative AI principles, LLMs, and real-world AI applications.',
  },
];
