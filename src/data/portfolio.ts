export type SkillDomainGroup = 'all' | 'fullstack' | 'ai' | 'foundations';

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  group: Exclude<SkillDomainGroup, 'all'>;
  summary: string;
  skills: string[];
  spanClass: string;
  icon: 'code' | 'layout' | 'server' | 'database' | 'sparkles' | 'brain' | 'wrench';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  /** Replace with actual repository URL once published. */
  githubUrl: string | null;
  /** Replace with actual deployment URL once live. */
  liveDemoUrl: string | null;
  isPlaceholder: boolean;
}

export interface JourneyMilestone {
  id: string;
  step: string;
  title: string;
  phase: string;
  description: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const PROFILE = {
  fullName: 'S. Sivabalan',
  greetingLead: 'Hello, I’m',
  heroName: 'Sivabalan',
  roles: ['Full Stack Python Developer', 'Generative AI Developer'] as const,
  headlineQuote:
    'Building intelligent web applications and AI-powered solutions through Python, modern technologies, and Generative AI.',
  aboutStatement:
    'I am a Computer Science and Engineering graduate passionate about Full Stack Python Development and Generative AI. I enjoy building modern web applications, exploring Large Language Models, developing Retrieval-Augmented Generation systems, and creating intelligent AI-powered solutions.',
  degreeShort: 'CSE',
  degreeLabel: 'Computer Science & Engineering',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  availability: 'Open to Software Engineer & Generative AI roles',
  email: 'sivabalandev333@gmail.com',
  linkedin: 'https://www.linkedin.com/in/siva-balan-57a32031a',
  github: 'https://github.com/sivabalan2000',
  portraitUrl: '/assets/aistudio/siva_5eba135c.png',
  portraitAlt: 'Portrait of S. Sivabalan, Full Stack Python and Generative AI Developer',
} as const;

export const RESUME_CONFIG = {
  title: 'Explore My Resume',
  description:
    'Discover my technical skills, education, projects, and development journey.',
  downloadFileName: 'S_Sivabalan_Resume_Placeholder.pdf',
  /** Place a real PDF at /public/S_Sivabalan_Resume.pdf and set staticPdfUrl to switch off the placeholder generator. */
  staticPdfUrl: null as string | null,
  isPlaceholder: true,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'resume', label: 'Resume' },
];

export const MARQUEE_TERMS: string[] = [
  'Python',
  'FastAPI',
  'Flask',
  'React.js',
  'Generative AI',
  'Large Language Models',
  'Retrieval-Augmented Generation',
  'Prompt Engineering',
  'REST APIs',
  'MySQL',
  'Machine Learning',
  'NLP',
];

export const SKILL_FILTER_TABS: { id: SkillDomainGroup; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'ai', label: 'AI & GenAI' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'foundations', label: 'Core & Tools' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'generative-ai',
    index: '01',
    title: 'Generative AI',
    group: 'ai',
    summary: 'Designing grounded, prompt-driven LLM workflows and intelligent applications.',
    skills: ['LLMs', 'RAG', 'Prompt Engineering', 'AI Application Development'],
    spanClass: 'lg:col-span-6',
    icon: 'sparkles',
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    group: 'fullstack',
    summary: 'Building responsive, accessible interfaces with modern component architecture.',
    skills: ['HTML5', 'CSS3', 'Bootstrap', 'React.js'],
    spanClass: 'lg:col-span-6',
    icon: 'layout',
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    group: 'fullstack',
    summary: 'Developing structured Python web services and clean RESTful interfaces.',
    skills: ['Flask', 'FastAPI', 'REST APIs'],
    spanClass: 'lg:col-span-4',
    icon: 'server',
  },
  {
    id: 'ai-ml',
    index: '04',
    title: 'AI & Machine Learning',
    group: 'ai',
    summary: 'Foundational knowledge across statistical learning, neural models, and language.',
    skills: ['Machine Learning', 'Deep Learning', 'NLP'],
    spanClass: 'lg:col-span-4',
    icon: 'brain',
  },
  {
    id: 'developer-tools',
    index: '05',
    title: 'Developer Tools',
    group: 'foundations',
    summary: 'Everyday workflow for writing, versioning, and collaborating on code.',
    skills: ['VS Code', 'Git', 'GitHub'],
    spanClass: 'lg:col-span-4',
    icon: 'wrench',
  },
  {
    id: 'programming',
    index: '06',
    title: 'Programming',
    group: 'foundations',
    summary: 'Core languages powering backend logic, scripting, and interactive UIs.',
    skills: ['Python', 'JavaScript'],
    spanClass: 'lg:col-span-6',
    icon: 'code',
  },
  {
    id: 'database',
    index: '07',
    title: 'Database',
    group: 'fullstack',
    summary: 'Relational schema design and structured querying for persistent data.',
    skills: ['MySQL', 'SQL'],
    spanClass: 'lg:col-span-6',
    icon: 'database',
  },
];

export const TOTAL_TECHNOLOGIES = SKILL_CATEGORIES.reduce(
  (sum, category) => sum + category.skills.length,
  0
);

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-application',
    number: '01',
    title: 'AI-Powered RAG Application',
    category: 'Generative AI · Document Intelligence',
    tagline: 'Grounded question answering over documents using Retrieval-Augmented Generation.',
    description:
      'A Retrieval-Augmented Generation architecture pairing Large Language Models with a Python backend to retrieve relevant document context and deliver intelligent question answering.',
    overview:
      'This placeholder showcase reserves space for an AI-Powered RAG Application. The architecture centers on ingesting source documents, retrieving relevant context segments for a user query, and passing grounded context to a Large Language Model through a Python backend service.',
    highlights: [
      'Large Language Models integration for context-aware synthesis',
      'Retrieval-Augmented Generation workflow for grounded responses',
      'Intelligent document question answering interface',
      'Structured Python backend orchestration',
    ],
    technologies: ['Python', 'Large Language Models', 'RAG', 'Document QA'],
    image: '/src/assets/images/project_rag_system_1797489254289.jpg',
    imageAlt:
      'Conceptual dark glass architectural render representing layered document retrieval converging into a luminous prism',
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'fullstack-web-app',
    number: '02',
    title: 'Full Stack Web Application',
    category: 'Full Stack Engineering · Web Platform',
    tagline: 'End-to-end web system uniting React.js, Python APIs, and relational storage.',
    description:
      'A complete full-stack web application connecting a responsive React.js frontend with a Python Flask or FastAPI backend, REST API integration, and a MySQL relational database.',
    overview:
      'This placeholder showcase reserves space for a Full Stack Web Application. It highlights clear separation across presentation, API service, and persistence layers — pairing React.js on the client with Flask or FastAPI endpoints backed by MySQL and SQL.',
    highlights: [
      'Responsive React.js component-based frontend',
      'Python Flask / FastAPI backend application layer',
      'MySQL relational database modeling and SQL queries',
      'Clean REST API integration between client and server',
    ],
    technologies: ['React.js', 'Flask / FastAPI', 'MySQL', 'REST APIs'],
    image: '/src/assets/images/project_fullstack_app_1797489254288.jpg',
    imageAlt:
      'Conceptual isometric render of three stacked smoked-glass architecture layers over cylindrical storage tiers',
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'generative-ai-app',
    number: '03',
    title: 'Generative AI Application',
    category: 'Generative AI · Prompt Engineering',
    tagline: 'Interactive AI experience shaped by structured prompting and LLM integration.',
    description:
      'An interactive Generative AI application focused on direct LLM integration, deliberate prompt engineering, and intuitive AI-powered user interaction.',
    overview:
      'This placeholder showcase reserves space for a Generative AI Application. Its focus is translating real user intent into structured prompts, communicating reliably with Large Language Models, and presenting clear, helpful responses inside a clean web workflow.',
    highlights: [
      'Direct LLM integration for dynamic text generation',
      'Thoughtful prompt engineering for consistent output quality',
      'Responsive AI-powered user interaction workflow',
    ],
    technologies: ['Python', 'LLM Integration', 'Prompt Engineering', 'Generative AI'],
    image: '/src/assets/images/project_genai_studio_1797489253936.jpg',
    imageAlt:
      'Conceptual sculptural render of a dark glass ribbon passing through concentric illuminated optical rings',
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholder: true,
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'cse-graduate',
    step: '01',
    phase: 'Education',
    title: 'Computer Science and Engineering Graduate',
    description:
      'Completed formal education in Computer Science and Engineering, building a structured foundation in computing principles, software design, and problem solving.',
  },
  {
    id: 'fullstack-learning',
    step: '02',
    phase: 'Core Engineering',
    title: 'Full Stack Python Development Learning',
    description:
      'Developed end-to-end web development skills spanning Python, JavaScript, React.js, HTML5, CSS3, Bootstrap, Flask, FastAPI, REST APIs, MySQL, and SQL.',
  },
  {
    id: 'genai-exploration',
    step: '03',
    phase: 'Specialization',
    title: 'Generative AI and LLM Exploration',
    description:
      'Focused on exploring Large Language Models, Retrieval-Augmented Generation, prompt engineering, and core concepts in Machine Learning, Deep Learning, and NLP.',
  },
  {
    id: 'hands-on-projects',
    step: '04',
    phase: 'Application',
    title: 'Hands-on Project Development',
    description:
      'Applying Full Stack Python and Generative AI concepts through practical builds — spanning RAG workflows, REST-backed web platforms, and prompt-driven AI interfaces.',
  },
  {
    id: 'career-goal',
    step: '05',
    phase: 'Next Chapter',
    title: 'Career Goal: Software Engineer / Generative AI Developer',
    description:
      'Ready to contribute to engineering teams as a Software Engineer or Generative AI Developer, building dependable web applications and thoughtful AI-powered solutions.',
  },
];
