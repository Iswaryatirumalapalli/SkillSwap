export const POPULAR_SKILLS = [
  {
    id: 'python',
    name: 'Python',
    icon: '🐍',
    category: 'Software Development',
    level: 'Beginner to Advanced',
    learners: '14.2K',
    rating: 4.95,
    description: 'Master clean scripting, automation, backend logic, and data analysis with real-world peer code reviews.',
    topics: ['Data Structures', 'Automation Scripts', 'FastAPI & Flask', 'NumPy & Pandas'],
    exchangesActive: 480,
    badgeColor: '#00E5D4',
    popularExchangeWith: 'UI/UX Design, React'
  },
  {
    id: 'aiml',
    name: 'AI & Machine Learning',
    icon: '🤖',
    category: 'Artificial Intelligence',
    level: 'Intermediate to Pro',
    learners: '18.9K',
    rating: 4.98,
    description: 'Build neural models, fine-tune LLMs, computer vision pipelines, and prompt architectures together.',
    topics: ['PyTorch & TensorFlow', 'LLM Agents', 'LangChain & RAG', 'Computer Vision'],
    exchangesActive: 620,
    badgeColor: '#48C9FF',
    popularExchangeWith: 'Python, Cloud Architecture'
  },
  {
    id: 'uiux',
    name: 'UI/UX Design',
    icon: '🎨',
    category: 'Design & Experience',
    level: 'All Levels',
    learners: '12.8K',
    rating: 4.93,
    description: 'Craft high-converting user journeys, micro-interactions, Figma design systems, and visual fidelity.',
    topics: ['Design Systems', 'User Research', 'Micro-Interactions', 'Prototyping'],
    exchangesActive: 395,
    badgeColor: '#00E5D4',
    popularExchangeWith: 'React, Frontend Development'
  },
  {
    id: 'react',
    name: 'React',
    icon: '⚛️',
    category: 'Frontend Engineering',
    level: 'Intermediate',
    learners: '16.5K',
    rating: 4.96,
    description: 'Construct high-performance SPAs, reactive custom hooks, 3D Canvas interfaces, and clean state architectures.',
    topics: ['Custom Hooks', 'Next.js & SSR', 'Performance Tuning', 'State Engines'],
    exchangesActive: 540,
    badgeColor: '#48C9FF',
    popularExchangeWith: 'UI/UX, Backend APIs'
  },
  {
    id: 'figma',
    name: 'Figma',
    icon: '🖌️',
    category: 'Creative Design',
    level: 'Beginner to Advanced',
    learners: '11.4K',
    rating: 4.91,
    description: 'Build scalable token-based component libraries, auto-layout variants, and interactive motion prototypes.',
    topics: ['Component Variants', 'Variables & Tokens', 'Interactive Components', 'Handoff'],
    exchangesActive: 310,
    badgeColor: '#10BFB3',
    popularExchangeWith: 'Webflow, CSS Architecture'
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: '💻',
    category: 'Web Core',
    level: 'Foundational',
    learners: '15.1K',
    rating: 4.89,
    description: 'Deep dive into asynchronous runtimes, Event Loop mechanics, DOM optimization, and modern ESNext patterns.',
    topics: ['Event Loop & Promises', 'Functional Patterns', 'WebGL & Canvas', 'Modular Architecture'],
    exchangesActive: 410,
    badgeColor: '#00E5D4',
    popularExchangeWith: 'Node.js, Creative Coding'
  },
  {
    id: 'data-analytics',
    name: 'Data Analytics',
    icon: '📊',
    category: 'Data Science',
    level: 'Intermediate',
    learners: '9.8K',
    rating: 4.92,
    description: 'Transform raw datasets into actionable executive dashboards, statistical models, and automated reporting pipelines.',
    topics: ['SQL Queries', 'PowerBI & Tableau', 'Statistical Testing', 'ETL Pipelines'],
    exchangesActive: 285,
    badgeColor: '#48C9FF',
    popularExchangeWith: 'Python, Product Management'
  }
];

export const STATS_DATA = [
  {
    value: 10000,
    suffix: '+',
    label: 'Active Learners',
    description: 'Global builders sharing knowledge weekly',
    icon: 'Users'
  },
  {
    value: 2000,
    suffix: '+',
    label: 'Skill Exchanges',
    description: 'Verified collaborative swap sessions completed',
    icon: 'Repeat'
  },
  {
    value: 500,
    suffix: '+',
    label: 'Communities',
    description: 'Specialized peer groups and study guilds',
    icon: 'Globe'
  },
  {
    value: 94,
    suffix: '%',
    label: 'Average Match Compatibility',
    description: 'High affinity based on skill overlap & pace',
    icon: 'Sparkles'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    tag: 'DISCOVER',
    title: 'Find skills you want to learn',
    description: 'Search hundreds of peer-led domains. Filter by skill maturity, time commitment, and complementary exchange offers.',
    icon: 'Search',
    highlight: 'Instant discovery'
  },
  {
    number: '02',
    tag: 'MATCH',
    title: 'Connect with people whose skills complement yours',
    description: 'Our neural compatibility engine matches your strengths with what someone else is eager to learn. Zero friction.',
    icon: 'Zap',
    highlight: '94% compatibility'
  },
  {
    number: '03',
    tag: 'SWAP',
    title: 'Teach, learn and grow together',
    description: 'Schedule interactive co-learning sessions, share projects, exchange code reviews, and earn mutual verification badges.',
    icon: 'ArrowRightLeft',
    highlight: 'Collaborative growth'
  }
];

export const FEATURED_MATCH = {
  userA: {
    name: 'Riya Sharma',
    role: 'UI/UX Designer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    canTeach: 'UI/UX Design',
    wantsToLearn: 'Python',
    experience: '4+ Years in Product Design',
    rating: 4.96,
    badge: 'Design System Lead'
  },
  userB: {
    name: 'Iswarya',
    role: 'AI & Software Explorer',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    canTeach: 'Python',
    wantsToLearn: 'UI/UX',
    experience: 'Senior AI Engineer & Pythonist',
    rating: 4.98,
    badge: 'Open Source Contributor'
  },
  compatibility: 94,
  breakdown: [
    { label: 'Complementary skills', score: 98 },
    { label: 'Shared interests', score: 96 },
    { label: 'Learning compatibility', score: 92 }
  ]
};

export const COMMUNITY_EVENTS = [
  {
    id: 1,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
    text: 'Riya just learned Python from Aarav',
    category: 'Completed Session',
    time: '2 mins ago',
    tag: 'Verified Swap'
  },
  {
    id: 2,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
    text: '24 learners are currently exploring UI/UX',
    category: 'Live Guild',
    time: 'Happening now',
    tag: 'Trending Room'
  },
  {
    id: 3,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    text: 'Python reached 1,420 active learners',
    category: 'Milestone',
    time: '15 mins ago',
    tag: 'Platform Milestone'
  },
  {
    id: 4,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    text: 'New skill exchange started: React ↔ Data Science',
    category: 'Active Pairing',
    time: 'Just now',
    tag: 'Cross-Domain'
  },
  {
    id: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    text: 'Kavya shared Figma design system guide with David',
    category: 'Resource Exchange',
    time: '34 mins ago',
    tag: 'Knowledge Base'
  }
];

export const MOCK_SWAP_PAIRS = [
  {
    id: 'p1',
    user: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
    teaches: 'Next.js & React',
    wants: 'AI Prompt Engineering',
    matchScore: 97,
    status: 'Online Now',
    timezone: 'UTC-5'
  },
  {
    id: 'p2',
    user: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    teaches: 'Figma & Design Tokens',
    wants: 'TypeScript & React',
    matchScore: 94,
    status: 'Active 10m ago',
    timezone: 'UTC+1'
  },
  {
    id: 'p3',
    user: 'Marcus Chen',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    teaches: 'Cloud & Docker DevOps',
    wants: 'Python Backend',
    matchScore: 91,
    status: 'In Swap Session',
    timezone: 'UTC+8'
  }
];
