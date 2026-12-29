export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: 'AI / ML' | 'Full-Stack' | '3D & Graphics';
  badge: string;
  summary: string;
  metrics: string[];
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
  image?: string;
  animatedKind?: 'rag' | 'security' | 'flood-grid' | 'racing';
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Research' | 'Leadership';
  highlights: string[];
  metrics?: { label: string; value: string }[];
}

export interface PruningBenchmark {
  ratio: number;
  compression: string;
  speedup: string;
  sst2Accuracy: string;
  delta: string;
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const RESUME_URL = asset('Gaurav_Gautam_Resume.pdf');

export const PROFILE = {
  name: 'Gaurav Gautam',
  handle: 'ggthedeveloper',
  title: 'AI/ML Researcher & Full-Stack Engineer',
  headline: 'Engineering compressed intelligence & resilient systems.',
  subtext:
    'B.Tech CSE at SRM University AP (9.49 CGPA). Former ML/DL Research Intern at IIT Bhubaneswar building pruned Transformers and local-first AI.',
  email: 'ggraipurchor@gmail.com',
  phone: '+91-6205385753',
  location: 'Amaravati, Andhra Pradesh, India',
  avatar: asset('images/gaurav.jpg'),
  links: {
    github: 'https://github.com/ggthedeveloper',
    leetcode: 'https://leetcode.com/u/ggthedeveloper/',
    linkedin: 'https://www.linkedin.com/in/ggthedeveloper',
  },
  education: {
    institution: 'SRM University AP, Amaravati',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'Aug 2024 - 2028',
    cgpa: '9.49 / 10.0',
    cgpaNote: 'Through 4th semester',
  },
};

export const PRUNING_BENCHMARKS: PruningBenchmark[] = [
  { ratio: 0, compression: '1.0x', speedup: '1.00x', sst2Accuracy: '93.23%', delta: 'Baseline' },
  { ratio: 25, compression: '1.4x', speedup: '1.15x', sst2Accuracy: '92.89%', delta: '-0.34 pts' },
  { ratio: 50, compression: '2.1x', speedup: '1.42x', sst2Accuracy: '92.18%', delta: '-1.05 pts' },
  { ratio: 75, compression: '3.8x', speedup: '1.89x', sst2Accuracy: '91.06%', delta: '-2.17 pts' },
  { ratio: 90, compression: '7.4x', speedup: '2.45x', sst2Accuracy: '86.40%', delta: '-6.83 pts' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'iit-bbs',
    role: 'Research Intern (ML / DL)',
    organization: 'IIT Bhubaneswar',
    location: 'Bhubaneswar, India',
    period: 'May 2026 - Jul 2026',
    type: 'Research',
    highlights: [
      'Implemented CoFi structured pruning and evaluation pipelines in PyTorch and Hugging Face for BERT-base, DistilBERT, and GPT-2 on SST-2, QNLI, and AG News (10% to 90% pruning ratios).',
      'At 50% pruning ratio, BERT-base stayed within 1.14 accuracy points of its baseline across all three datasets with 1.19x to 1.57x faster inference.',
      'At 75% pruning on SST-2, achieved 3.8x compression and 1.89x speedup for a 2.17-point accuracy drop (93.23% to 91.06%).',
    ],
    metrics: [
      { label: 'Compression (75%)', value: '3.8x' },
      { label: 'Speedup (SST-2)', value: '1.89x' },
      { label: '50% Acc Delta', value: '< 1.14 pts' },
    ],
  },
  {
    id: 'srm-research',
    role: 'Summer Research Intern',
    organization: 'SRM University AP',
    location: 'Amaravati, India',
    period: 'Jun 2026 - Jul 2026',
    type: 'Research',
    highlights: [
      'Implemented and evaluated CoFi structured pruning across Transformer architectures and benchmark NLP datasets using PyTorch and Hugging Face Transformers.',
      'Benchmarked sparsity patterns, latency trade-offs, and parameter-efficient adaptation strategies under constrained compute.',
    ],
  },
  {
    id: 'coding-club',
    role: 'Associate Convenor, Coding Club',
    organization: 'SRM University AP',
    location: 'Amaravati, India',
    period: 'Sep 2026 - Present',
    type: 'Leadership',
    highlights: [
      'Lead a 500+ member developer community across competitive programming, open-source engineering, and AI/ML.',
      'Organize university hackathons, algorithmic coding contests, and hands-on ML/web workshops.',
    ],
    metrics: [
      { label: 'Community', value: '500+ Members' },
      { label: 'SIH 2026', value: 'Internal Finalist' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agrisync',
    title: 'AgriSync',
    tagline: 'Verification-first digital agriculture platform with 10-language live AI & voice RAG',
    category: 'AI / ML',
    badge: 'PDF RAG · Voice AI · Open-Meteo',
    summary:
      'India-wide verification-first farming platform combining React, Python HTTP + SQLite persistence, Open-Meteo live district forecasts, and a 10-language AI & Live 1-on-1 voice assistant grounded in audited DPPQS IPM PDFs with page citations and chemical dosage safety guards.',
    metrics: ['10-Language AI & Live Voice', 'Grounded DPPQS PDF-RAG', '25 Backend Tests Passing'],
    stack: ['Python', 'React', 'SQLite', 'Gemini API', 'Open-Meteo', 'Pytest'],
    githubUrl: 'https://github.com/ggthedeveloper/AgriSync',
    image: asset('images/projects/agrisync-landing.png'),
    featured: true,
  },
  {
    id: 'takenotes',
    title: 'TakeNotes',
    tagline: 'Local-first hybrid RAG study workspace with multilingual handwritten PDF exports',
    category: 'AI / ML',
    badge: 'RAG · React 19 · FastAPI',
    summary:
      'Converts lecture transcripts and PDFs into structured notes, flashcards, and quizzes with handwritten PDF exports in English, Hindi, and Hinglish. Hybrid RAG combines SQLite FTS5 and NumPy vectors via Reciprocal Rank Fusion, returning cited answers and declining when evidence is insufficient.',
    metrics: ['Hybrid FTS5 + Vector RRF', 'Strict Citation Guardrails', 'EN / HI / Hinglish Exports'],
    stack: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'SQLite FTS5', 'NumPy'],
    githubUrl: 'https://github.com/ggthedeveloper/TakeNotes',
    image: asset('images/projects/takenotes-landing-dark.png'),
    featured: true,
  },
  {
    id: 'tejvion-ai',
    title: 'TEJVION AI',
    tagline: 'Local-first AI assistant with voice, hand-gesture controls, and allowlisted tool security',
    category: 'Full-Stack',
    badge: 'Ollama · 393 Tests · TypeScript',
    summary:
      'Local-first AI assistant uniting voice input, computer-vision hand-gesture controls, and a productivity hub on atomic local storage. Secures tool execution with an allowlist registry, hash-verified confirmation, and immutable audit logging.',
    metrics: ['393 Automated Tests', 'Hash-Verified Tool Guard', 'Voice + Gesture Control'],
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'Vite', 'Ollama', 'Vitest'],
    githubUrl: 'https://github.com/ggthedeveloper/TEJVION-AI',
    image: asset('images/projects/tejvion-hero.png'),
    featured: true,
  },
  {
    id: 'thumb-ai',
    title: 'Thumb-AI',
    tagline: 'Compute-aware training continuation intelligence & optimal stopping frontier for ML/LLMs',
    category: 'AI / ML',
    badge: 'Scaling Laws · TCV · Gemini Co-Pilot',
    summary:
      'Compute-aware training continuation intelligence engine for ML, DL, and LLM runs. Fits asymptotic neural scaling laws, segments training regimes via CUSUM change-point detection, compares counterfactual LR/stop strategies, and achieves 48.2% average compute saved across real Hugging Face and UCI logs.',
    metrics: ['48.2% Avg Compute Saved', 'Asymptotic Scaling + TCV', 'CUSUM Regime Detection'],
    stack: ['Python', 'NumPy', 'PyTorch', 'Hugging Face', 'Gemini API', 'Pytest'],
    githubUrl: 'https://github.com/ggthedeveloper/Thumb-AI',
    image: asset('images/projects/thumbai-hero.png'),
    featured: true,
  },
  {
    id: 'varshapurvanuman',
    title: 'VarshaPurvanumanAI',
    tagline: 'Regime-aware ML post-processing of rainfall forecasts across 763 Indian districts',
    category: 'AI / ML',
    badge: 'SIH26080 Finalist · Live',
    summary:
      'Led a team building regime-aware ML post-processing of NWP rainfall forecasts for Smart India Hackathon 2026. Reduced gridded RMSE by 11.7% and mean bias by 64.8% on held-out June 2024 data, served via FastAPI and a React telemetry dashboard.',
    metrics: ['-11.7% Gridded RMSE', '-64.8% Mean Bias', '763 Districts · 150 Tests'],
    stack: ['Python', 'PyTorch', 'FastAPI', 'React 19', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/ggthedeveloper/VarshaPurvanumanAI',
    demoUrl: 'https://varsha-purvanuman-ai.vercel.app/',
    image: asset('images/projects/varsha-hero.png'),
    featured: true,
  },
  {
    id: 'drainsense',
    title: 'DrainSense AI',
    tagline: 'Urban waterlogging early-warning across 810 spatial grid cells (500 m)',
    category: 'AI / ML',
    badge: 'XGBoost · TreeSHAP · Docker',
    summary:
      'Urban flood susceptibility early-warning system evaluating 810 deterministic 500 m grid cells. Trained a calibrated XGBoost classifier paired with local TreeSHAP explanations, served through FastAPI and Next.js.',
    metrics: ['810 Grid Cells (500 m)', 'Calibrated XGBoost + SHAP', '18 Automated Tests'],
    stack: ['Python', 'XGBoost', 'TreeSHAP', 'FastAPI', 'Next.js', 'TypeScript', 'Docker'],
    githubUrl: 'https://github.com/ggthedeveloper/DrainSenseAI',
    image: asset('images/projects/drainsense-landing-v2-dark.png'),
    featured: true,
  },
  {
    id: 'railsamanvay',
    title: 'RailSamanvayAI',
    tagline: 'Conflict-aware railway maintenance block scheduling and asset risk solver',
    category: 'Full-Stack',
    badge: 'SIH26027 · Live',
    summary:
      'Decision-support optimization platform for the Ministry of Railways balancing asset failure probability, track possession windows, and crew rosters using multi-constraint heuristic solvers.',
    metrics: ['Zero Direct Block Conflicts', 'Multi-Constraint Solver', 'Live on Vercel'],
    stack: ['Python', 'Scikit-Learn', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/ggthedeveloper/RailSamanvayAI',
    demoUrl: 'https://rail-samanvay-ai.vercel.app/',
    image: asset('images/projects/railsamanvay-hero.jpg'),
    featured: false,
  },
  {
    id: 'smart-route-finder',
    title: 'Smart Route Finder',
    tagline: 'Multi-criteria Dijkstra & A* graph navigation over OpenStreetMap road topology',
    category: 'Full-Stack',
    badge: 'OSMnx · NetworkX · Live',
    summary:
      'Full-stack routing engine extracting real-world street graphs via OSMnx and comparing Dijkstra and A* with haversine heuristics across shortest, fastest, and low-toll trade-offs.',
    metrics: ['Dijkstra & A* Introspection', 'OSMnx Graph Caching', 'Live on Render'],
    stack: ['Python', 'Flask', 'OSMnx', 'NetworkX', 'Folium', 'OpenStreetMap'],
    githubUrl: 'https://github.com/ggthedeveloper/Smart-Route-Finder',
    demoUrl: 'https://smart-route-finder-n52n.onrender.com/',
    image: asset('images/projects/smartroute-hero.png'),
    featured: false,
  },
  {
    id: 'yatra-app',
    title: 'YatraApp',
    tagline: 'AI/ML trip planner across India with 0/1 Knapsack, 2-Opt TSP & live ride/stay links',
    category: 'Full-Stack',
    badge: '0/1 Knapsack · 2-Opt TSP · Live',
    summary:
      'Smart India trip planner combining 0/1 Knapsack DP, 2-Opt TSP route optimization, GradientBoosting crowd predictions, and Gemini travel concierge with direct Ola, Uber, Namma Yatri, Zomato, Swiggy, and hotel booking flows.',
    metrics: ['0/1 Knapsack + 2-Opt TSP', '60+ Indian Attractions', 'Live Ride & Stay Links'],
    stack: ['Python', 'JavaScript', 'Google Maps API', 'Scikit-Learn', 'Gemini API', 'HTML/CSS'],
    githubUrl: 'https://github.com/ggthedeveloper/YatraApp-Trip-Planner',
    demoUrl: 'https://ggthedeveloper.github.io/YatraApp-Trip-Planner/',
    image: asset('images/projects/yatra-landing-dark.png'),
    featured: false,
  },
  {
    id: 'space-shooter-3d',
    title: 'Space-Shooter-3D',
    tagline: '60-FPS WebGL arcade space combat with procedural asteroids & custom shaders',
    category: '3D & Graphics',
    badge: 'Three.js · WebGL · Live',
    summary:
      'Browser-native 3D space combat simulation built with Three.js and WebGL featuring procedural asteroid fields, spatial particle collisions, and Web Audio synthesis.',
    metrics: ['60 FPS WebGL Loop', 'Procedural Particle Shaders', 'Zero Engine Overhead'],
    stack: ['JavaScript', 'Three.js', 'WebGL', 'HTML5 Canvas', 'Web Audio API'],
    githubUrl: 'https://github.com/ggthedeveloper/Space-Shooter-3D',
    demoUrl: 'https://ggthedeveloper.github.io/Space-Shooter-3D/',
    image: asset('images/projects/spaceshooter-hero.png'),
    featured: false,
  },
  {
    id: 'car-racing-3d',
    title: 'Car-Racing-3D',
    tagline: 'Interactive 3D browser driving physics and procedural track simulator',
    category: '3D & Graphics',
    badge: 'Three.js · Live',
    summary:
      'Real-time 3D driving experience in the browser with responsive vehicle physics, dynamic camera tracking, and obstacle avoidance deployed on Vercel.',
    metrics: ['Real-Time 3D Physics', 'Dynamic Chase Camera', 'Live on Vercel'],
    stack: ['JavaScript', 'Three.js', 'WebGL', 'CSS'],
    githubUrl: 'https://github.com/ggthedeveloper/Car-Racing-3D',
    demoUrl: 'https://car-racing-3-d.vercel.app',
    image: asset('images/projects/carracing-hero.png'),
    featured: false,
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: ['C++', 'C', 'Python', 'TypeScript', 'JavaScript (ES6+)', 'SQL', 'Java'],
  },
  {
    title: 'AI & Deep Learning',
    items: ['PyTorch', 'Hugging Face Transformers', 'CoFi Pruning', 'QA-LoRA', 'PEFT', 'XGBoost', 'Scikit-Learn'],
  },
  {
    title: 'Web & Backend',
    items: ['React 19', 'Next.js', 'FastAPI', 'Node.js', 'Express.js', 'Tailwind CSS', 'Three.js', 'Vite'],
  },
  {
    title: 'Data, Infra & Testing',
    items: ['MongoDB', 'MySQL', 'SQLite FTS5', 'Docker', 'Linux / Bash', 'Git / GitHub', 'Pytest', 'Vitest'],
  },
];

export const CERTIFICATIONS = [
  {
    name: 'MongoDB Certified Associate Developer',
    issuer: 'MongoDB, Inc.',
    tag: 'Database Architecture',
    issued: 'Apr 2026',
    credentialId: 'MDB95u8tocb8b',
    previewImage: asset('certificates/mongodb-associate.jpg'),
    fileUrl: asset('certificates/mongodb-associate.jpg'),
    verifyUrl: 'https://www.credly.com/badges/4a33fd89-27a5-4550-9d38-3d92ea546177/public_url',
  },
  {
    name: 'Java Programming: Solving Problems with Software',
    issuer: 'Duke University · Coursera',
    tag: 'Software Engineering',
    issued: 'Oct 2026',
    credentialId: 'J68197YIF1EU',
    previewImage: asset('certificates/duke-java-preview.png'),
    fileUrl: asset('certificates/duke-java.pdf'),
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/J68197YIF1EU',
  },
  {
    name: '100 Days of Code: The Complete Python Pro Bootcamp',
    issuer: 'Udemy · Dr. Angela Yu',
    tag: 'Python Systems',
    issued: 'May 2026',
    credentialId: 'UC-06c87541',
    previewImage: asset('certificates/udemy-python.jpg'),
    fileUrl: asset('certificates/udemy-python.jpg'),
    verifyUrl: 'https://www.udemy.com/certificate/UC-06c87541-a7d1-40d9-ad8b-5c31b6f447ea/',
  },
  {
    name: 'Problem Solving (Intermediate)',
    issuer: 'HackerRank',
    tag: 'Algorithms',
    issued: 'Aug 2026',
    credentialId: '267919A1F6FE',
    previewImage: asset('certificates/hackerrank-preview.png'),
    fileUrl: asset('certificates/hackerrank-problem-solving.pdf'),
    verifyUrl: 'https://www.hackerrank.com/certificates/iframe/267919a1f6fe',
  },
];

export const LEETCODE_FALLBACK = {
  username: 'ggthedeveloper',
  ranking: 644082,
  totalSolved: 265,
  totalSubmissions: 388,
  easy: 97,
  medium: 143,
  hard: 25,
  badges: ['50 Days Badge 2026', 'Data Navigator Badge'],
};

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  homepage: string | null;
  updated_at: string;
}

export const GITHUB_FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    name: 'AgriSync',
    description: 'Verification-first digital agriculture platform with 10-language live AI & voice RAG.',
    language: 'Python',
    stargazers_count: 0,
    html_url: 'https://github.com/ggthedeveloper/AgriSync',
    homepage: null,
    updated_at: '2026-12-26T18:00:00Z',
  },
  {
    name: 'TEJVION-AI',
    description: 'Local-first AI assistant with voice, hand-gesture controls, and allowlisted tool execution.',
    language: 'TypeScript',
    stargazers_count: 0,
    html_url: 'https://github.com/ggthedeveloper/TEJVION-AI',
    homepage: null,
    updated_at: '2026-12-11T15:00:00Z',
  },
  {
    name: 'Thumb-AI',
    description: 'Compute-aware training continuation intelligence for ML, DL & LLM runs.',
    language: 'Python',
    stargazers_count: 0,
    html_url: 'https://github.com/ggthedeveloper/Thumb-AI',
    homepage: null,
    updated_at: '2026-12-25T02:45:00Z',
  },
  {
    name: 'TakeNotes',
    description: 'Local-first hybrid RAG study workspace with FTS5 + vector Reciprocal Rank Fusion.',
    language: 'Python',
    stargazers_count: 0,
    html_url: 'https://github.com/ggthedeveloper/TakeNotes',
    homepage: null,
    updated_at: '2026-12-10T10:00:00Z',
  },
  {
    name: 'VarshaPurvanumanAI',
    description: 'Regime-aware ML post-processing of rainfall forecasts across 763 Indian districts.',
    language: 'TypeScript',
    stargazers_count: 2,
    html_url: 'https://github.com/ggthedeveloper/VarshaPurvanumanAI',
    homepage: 'https://varsha-purvanuman-ai.vercel.app',
    updated_at: '2026-11-28T10:00:00Z',
  },
  {
    name: 'DrainSenseAI',
    description: 'Urban waterlogging early-warning across 810 spatial grid cells with XGBoost and TreeSHAP.',
    language: 'TypeScript',
    stargazers_count: 1,
    html_url: 'https://github.com/ggthedeveloper/DrainSenseAI',
    homepage: null,
    updated_at: '2026-11-15T10:00:00Z',
  },
  {
    name: 'RailSamanvayAI',
    description: 'ML model for asset and block allocation in the Indian Railways.',
    language: 'TypeScript',
    stargazers_count: 1,
    html_url: 'https://github.com/ggthedeveloper/RailSamanvayAI',
    homepage: 'https://rail-samanvay-ai.vercel.app',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    name: 'Solar-System-Simulation-HNY-2026',
    description: 'Interactive 3D Solar System orbital simulation.',
    language: 'JavaScript',
    stargazers_count: 2,
    html_url: 'https://github.com/ggthedeveloper/Solar-System-Simulation-HNY-2026',
    homepage: null,
    updated_at: '2026-01-01T10:00:00Z',
  },
];

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export const GITHUB_TOTAL_LAST_YEAR = 414;

export const GITHUB_CONTRIBUTION_FALLBACK: ContributionDay[] = [{"date": "2026-06-25", "count": 0, "level": 0}, {"date": "2026-06-26", "count": 0, "level": 0}, {"date": "2026-06-27", "count": 0, "level": 0}, {"date": "2026-06-28", "count": 0, "level": 0}, {"date": "2026-06-29", "count": 0, "level": 0}, {"date": "2026-06-30", "count": 0, "level": 0}, {"date": "2026-07-01", "count": 0, "level": 0}, {"date": "2026-07-02", "count": 0, "level": 0}, {"date": "2026-07-03", "count": 0, "level": 0}, {"date": "2026-07-04", "count": 0, "level": 0}, {"date": "2026-07-05", "count": 0, "level": 0}, {"date": "2026-07-06", "count": 0, "level": 0}, {"date": "2026-07-07", "count": 0, "level": 0}, {"date": "2026-07-08", "count": 0, "level": 0}, {"date": "2026-07-09", "count": 0, "level": 0}, {"date": "2026-07-10", "count": 0, "level": 0}, {"date": "2026-07-11", "count": 0, "level": 0}, {"date": "2026-07-12", "count": 0, "level": 0}, {"date": "2026-07-13", "count": 0, "level": 0}, {"date": "2026-07-14", "count": 0, "level": 0}, {"date": "2026-07-15", "count": 0, "level": 0}, {"date": "2026-07-16", "count": 0, "level": 0}, {"date": "2026-07-17", "count": 0, "level": 0}, {"date": "2026-07-18", "count": 0, "level": 0}, {"date": "2026-07-19", "count": 0, "level": 0}, {"date": "2026-07-20", "count": 0, "level": 0}, {"date": "2026-07-21", "count": 0, "level": 0}, {"date": "2026-07-22", "count": 0, "level": 0}, {"date": "2026-07-23", "count": 0, "level": 0}, {"date": "2026-07-24", "count": 0, "level": 0}, {"date": "2026-07-25", "count": 0, "level": 0}, {"date": "2026-07-26", "count": 0, "level": 0}, {"date": "2026-07-27", "count": 0, "level": 0}, {"date": "2026-07-28", "count": 0, "level": 0}, {"date": "2026-07-29", "count": 0, "level": 0}, {"date": "2026-07-30", "count": 0, "level": 0}, {"date": "2026-07-31", "count": 0, "level": 0}, {"date": "2026-08-01", "count": 0, "level": 0}, {"date": "2026-08-02", "count": 0, "level": 0}, {"date": "2026-08-03", "count": 0, "level": 0}, {"date": "2026-08-04", "count": 0, "level": 0}, {"date": "2026-08-05", "count": 0, "level": 0}, {"date": "2026-08-06", "count": 0, "level": 0}, {"date": "2026-08-07", "count": 0, "level": 0}, {"date": "2026-08-08", "count": 0, "level": 0}, {"date": "2026-08-09", "count": 0, "level": 0}, {"date": "2026-08-10", "count": 0, "level": 0}, {"date": "2026-08-11", "count": 0, "level": 0}, {"date": "2026-08-12", "count": 0, "level": 0}, {"date": "2026-08-13", "count": 0, "level": 0}, {"date": "2026-08-14", "count": 0, "level": 0}, {"date": "2026-08-15", "count": 0, "level": 0}, {"date": "2026-08-16", "count": 0, "level": 0}, {"date": "2026-08-17", "count": 0, "level": 0}, {"date": "2026-08-18", "count": 0, "level": 0}, {"date": "2026-08-19", "count": 0, "level": 0}, {"date": "2026-08-20", "count": 0, "level": 0}, {"date": "2026-08-21", "count": 0, "level": 0}, {"date": "2026-08-22", "count": 0, "level": 0}, {"date": "2026-08-23", "count": 0, "level": 0}, {"date": "2026-08-24", "count": 0, "level": 0}, {"date": "2026-08-25", "count": 0, "level": 0}, {"date": "2026-08-26", "count": 0, "level": 0}, {"date": "2026-08-27", "count": 0, "level": 0}, {"date": "2026-08-28", "count": 0, "level": 0}, {"date": "2026-08-29", "count": 0, "level": 0}, {"date": "2026-08-30", "count": 0, "level": 0}, {"date": "2026-08-31", "count": 1, "level": 1}, {"date": "2026-09-01", "count": 0, "level": 0}, {"date": "2026-09-02", "count": 1, "level": 1}, {"date": "2026-09-03", "count": 1, "level": 1}, {"date": "2026-09-04", "count": 9, "level": 2}, {"date": "2026-09-05", "count": 12, "level": 2}, {"date": "2026-09-06", "count": 2, "level": 1}, {"date": "2026-09-07", "count": 0, "level": 0}, {"date": "2026-09-08", "count": 0, "level": 0}, {"date": "2026-09-09", "count": 0, "level": 0}, {"date": "2026-09-10", "count": 2, "level": 1}, {"date": "2026-09-11", "count": 0, "level": 0}, {"date": "2026-09-12", "count": 0, "level": 0}, {"date": "2026-09-13", "count": 0, "level": 0}, {"date": "2026-09-14", "count": 0, "level": 0}, {"date": "2026-09-15", "count": 0, "level": 0}, {"date": "2026-09-16", "count": 0, "level": 0}, {"date": "2026-09-17", "count": 0, "level": 0}, {"date": "2026-09-18", "count": 0, "level": 0}, {"date": "2026-09-19", "count": 13, "level": 2}, {"date": "2026-09-20", "count": 19, "level": 3}, {"date": "2026-09-21", "count": 0, "level": 0}, {"date": "2026-09-22", "count": 0, "level": 0}, {"date": "2026-09-23", "count": 6, "level": 1}, {"date": "2026-09-24", "count": 5, "level": 1}, {"date": "2026-09-25", "count": 8, "level": 2}, {"date": "2026-09-26", "count": 23, "level": 4}, {"date": "2026-09-27", "count": 17, "level": 3}, {"date": "2026-09-28", "count": 5, "level": 1}, {"date": "2026-09-29", "count": 15, "level": 3}, {"date": "2026-09-30", "count": 0, "level": 0}, {"date": "2026-10-01", "count": 2, "level": 1}, {"date": "2026-10-02", "count": 0, "level": 0}, {"date": "2026-10-03", "count": 0, "level": 0}, {"date": "2026-10-04", "count": 0, "level": 0}, {"date": "2026-10-05", "count": 0, "level": 0}, {"date": "2026-10-06", "count": 0, "level": 0}, {"date": "2026-10-07", "count": 1, "level": 1}, {"date": "2026-10-08", "count": 6, "level": 1}, {"date": "2026-10-09", "count": 3, "level": 1}, {"date": "2026-10-10", "count": 2, "level": 1}, {"date": "2026-10-11", "count": 0, "level": 0}, {"date": "2026-10-12", "count": 0, "level": 0}, {"date": "2026-10-13", "count": 0, "level": 0}, {"date": "2026-10-14", "count": 3, "level": 1}, {"date": "2026-10-15", "count": 1, "level": 1}, {"date": "2026-10-16", "count": 0, "level": 0}, {"date": "2026-10-17", "count": 0, "level": 0}, {"date": "2026-10-18", "count": 0, "level": 0}, {"date": "2026-10-19", "count": 1, "level": 1}, {"date": "2026-10-20", "count": 2, "level": 1}, {"date": "2026-10-21", "count": 0, "level": 0}, {"date": "2026-10-22", "count": 1, "level": 1}, {"date": "2026-10-23", "count": 0, "level": 0}, {"date": "2026-10-24", "count": 3, "level": 1}, {"date": "2026-10-25", "count": 16, "level": 3}, {"date": "2026-10-26", "count": 11, "level": 2}, {"date": "2026-10-27", "count": 17, "level": 3}, {"date": "2026-10-28", "count": 9, "level": 2}, {"date": "2026-10-29", "count": 6, "level": 1}, {"date": "2026-10-30", "count": 3, "level": 1}, {"date": "2026-10-31", "count": 2, "level": 1}, {"date": "2026-11-01", "count": 1, "level": 1}, {"date": "2026-11-02", "count": 0, "level": 0}, {"date": "2026-11-03", "count": 1, "level": 1}, {"date": "2026-11-04", "count": 2, "level": 1}, {"date": "2026-11-05", "count": 1, "level": 1}, {"date": "2026-11-06", "count": 12, "level": 2}, {"date": "2026-11-07", "count": 1, "level": 1}, {"date": "2026-11-08", "count": 1, "level": 1}, {"date": "2026-11-09", "count": 1, "level": 1}, {"date": "2026-11-10", "count": 0, "level": 0}, {"date": "2026-11-11", "count": 1, "level": 1}, {"date": "2026-11-12", "count": 1, "level": 1}, {"date": "2026-11-13", "count": 1, "level": 1}, {"date": "2026-11-14", "count": 3, "level": 1}, {"date": "2026-11-15", "count": 1, "level": 1}, {"date": "2026-11-16", "count": 4, "level": 1}, {"date": "2026-11-17", "count": 1, "level": 1}, {"date": "2026-11-18", "count": 1, "level": 1}, {"date": "2026-11-19", "count": 1, "level": 1}, {"date": "2026-11-20", "count": 1, "level": 1}, {"date": "2026-11-21", "count": 1, "level": 1}, {"date": "2026-11-22", "count": 1, "level": 1}, {"date": "2026-11-23", "count": 2, "level": 1}, {"date": "2026-11-24", "count": 0, "level": 0}, {"date": "2026-11-25", "count": 0, "level": 0}, {"date": "2026-11-26", "count": 2, "level": 1}, {"date": "2026-11-27", "count": 0, "level": 0}, {"date": "2026-11-28", "count": 1, "level": 1}, {"date": "2026-11-29", "count": 5, "level": 1}, {"date": "2026-11-30", "count": 1, "level": 1}, {"date": "2026-12-01", "count": 1, "level": 1}, {"date": "2026-12-02", "count": 1, "level": 1}, {"date": "2026-12-03", "count": 1, "level": 1}, {"date": "2026-12-04", "count": 1, "level": 1}, {"date": "2026-12-05", "count": 1, "level": 1}, {"date": "2026-12-06", "count": 1, "level": 1}, {"date": "2026-12-07", "count": 1, "level": 1}, {"date": "2026-12-08", "count": 1, "level": 1}, {"date": "2026-12-09", "count": 29, "level": 4}, {"date": "2026-12-10", "count": 5, "level": 1}, {"date": "2026-12-11", "count": 0, "level": 0}, {"date": "2026-12-12", "count": 2, "level": 1}, {"date": "2026-12-13", "count": 0, "level": 0}, {"date": "2026-12-14", "count": 7, "level": 1}, {"date": "2026-12-15", "count": 8, "level": 2}, {"date": "2026-12-16", "count": 1, "level": 1}, {"date": "2026-12-17", "count": 1, "level": 1}, {"date": "2026-12-18", "count": 1, "level": 1}, {"date": "2026-12-19", "count": 1, "level": 1}, {"date": "2026-12-20", "count": 1, "level": 1}, {"date": "2026-12-21", "count": 0, "level": 0}, {"date": "2026-12-22", "count": 2, "level": 1}, {"date": "2026-12-23", "count": 4, "level": 1}];

export const LEETCODE_STREAK = 26;
export const LEETCODE_ACTIVE_DAYS = 73;

export const LEETCODE_CONTRIBUTION_FALLBACK: ContributionDay[] = [{"date": "2026-06-25", "count": 0, "level": 0}, {"date": "2026-06-26", "count": 0, "level": 0}, {"date": "2026-06-27", "count": 0, "level": 0}, {"date": "2026-06-28", "count": 0, "level": 0}, {"date": "2026-06-29", "count": 0, "level": 0}, {"date": "2026-06-30", "count": 0, "level": 0}, {"date": "2026-07-01", "count": 0, "level": 0}, {"date": "2026-07-02", "count": 0, "level": 0}, {"date": "2026-07-03", "count": 0, "level": 0}, {"date": "2026-07-04", "count": 0, "level": 0}, {"date": "2026-07-05", "count": 0, "level": 0}, {"date": "2026-07-06", "count": 0, "level": 0}, {"date": "2026-07-07", "count": 0, "level": 0}, {"date": "2026-07-08", "count": 0, "level": 0}, {"date": "2026-07-09", "count": 0, "level": 0}, {"date": "2026-07-10", "count": 0, "level": 0}, {"date": "2026-07-11", "count": 0, "level": 0}, {"date": "2026-07-12", "count": 0, "level": 0}, {"date": "2026-07-13", "count": 0, "level": 0}, {"date": "2026-07-14", "count": 0, "level": 0}, {"date": "2026-07-15", "count": 0, "level": 0}, {"date": "2026-07-16", "count": 0, "level": 0}, {"date": "2026-07-17", "count": 0, "level": 0}, {"date": "2026-07-18", "count": 0, "level": 0}, {"date": "2026-07-19", "count": 0, "level": 0}, {"date": "2026-07-20", "count": 0, "level": 0}, {"date": "2026-07-21", "count": 0, "level": 0}, {"date": "2026-07-22", "count": 0, "level": 0}, {"date": "2026-07-23", "count": 0, "level": 0}, {"date": "2026-07-24", "count": 0, "level": 0}, {"date": "2026-07-25", "count": 0, "level": 0}, {"date": "2026-07-26", "count": 0, "level": 0}, {"date": "2026-07-27", "count": 0, "level": 0}, {"date": "2026-07-28", "count": 0, "level": 0}, {"date": "2026-07-29", "count": 0, "level": 0}, {"date": "2026-07-30", "count": 0, "level": 0}, {"date": "2026-07-31", "count": 0, "level": 0}, {"date": "2026-08-01", "count": 0, "level": 0}, {"date": "2026-08-02", "count": 0, "level": 0}, {"date": "2026-08-03", "count": 0, "level": 0}, {"date": "2026-08-04", "count": 0, "level": 0}, {"date": "2026-08-05", "count": 0, "level": 0}, {"date": "2026-08-06", "count": 0, "level": 0}, {"date": "2026-08-07", "count": 0, "level": 0}, {"date": "2026-08-08", "count": 0, "level": 0}, {"date": "2026-08-09", "count": 0, "level": 0}, {"date": "2026-08-10", "count": 0, "level": 0}, {"date": "2026-08-11", "count": 0, "level": 0}, {"date": "2026-08-12", "count": 0, "level": 0}, {"date": "2026-08-13", "count": 0, "level": 0}, {"date": "2026-08-14", "count": 0, "level": 0}, {"date": "2026-08-15", "count": 0, "level": 0}, {"date": "2026-08-16", "count": 0, "level": 0}, {"date": "2026-08-17", "count": 0, "level": 0}, {"date": "2026-08-18", "count": 0, "level": 0}, {"date": "2026-08-19", "count": 0, "level": 0}, {"date": "2026-08-20", "count": 0, "level": 0}, {"date": "2026-08-21", "count": 0, "level": 0}, {"date": "2026-08-22", "count": 0, "level": 0}, {"date": "2026-08-23", "count": 0, "level": 0}, {"date": "2026-08-24", "count": 0, "level": 0}, {"date": "2026-08-25", "count": 0, "level": 0}, {"date": "2026-08-26", "count": 0, "level": 0}, {"date": "2026-08-27", "count": 0, "level": 0}, {"date": "2026-08-28", "count": 0, "level": 0}, {"date": "2026-08-29", "count": 0, "level": 0}, {"date": "2026-08-30", "count": 0, "level": 0}, {"date": "2026-08-31", "count": 0, "level": 0}, {"date": "2026-09-01", "count": 0, "level": 0}, {"date": "2026-09-02", "count": 0, "level": 0}, {"date": "2026-09-03", "count": 0, "level": 0}, {"date": "2026-09-04", "count": 0, "level": 0}, {"date": "2026-09-05", "count": 0, "level": 0}, {"date": "2026-09-06", "count": 0, "level": 0}, {"date": "2026-09-07", "count": 0, "level": 0}, {"date": "2026-09-08", "count": 0, "level": 0}, {"date": "2026-09-09", "count": 0, "level": 0}, {"date": "2026-09-10", "count": 0, "level": 0}, {"date": "2026-09-11", "count": 0, "level": 0}, {"date": "2026-09-12", "count": 0, "level": 0}, {"date": "2026-09-13", "count": 0, "level": 0}, {"date": "2026-09-14", "count": 0, "level": 0}, {"date": "2026-09-15", "count": 0, "level": 0}, {"date": "2026-09-16", "count": 0, "level": 0}, {"date": "2026-09-17", "count": 0, "level": 0}, {"date": "2026-09-18", "count": 0, "level": 0}, {"date": "2026-09-19", "count": 0, "level": 0}, {"date": "2026-09-20", "count": 0, "level": 0}, {"date": "2026-09-21", "count": 0, "level": 0}, {"date": "2026-09-22", "count": 0, "level": 0}, {"date": "2026-09-23", "count": 0, "level": 0}, {"date": "2026-09-24", "count": 0, "level": 0}, {"date": "2026-09-25", "count": 0, "level": 0}, {"date": "2026-09-26", "count": 0, "level": 0}, {"date": "2026-09-27", "count": 0, "level": 0}, {"date": "2026-09-28", "count": 0, "level": 0}, {"date": "2026-09-29", "count": 0, "level": 0}, {"date": "2026-09-30", "count": 0, "level": 0}, {"date": "2026-10-01", "count": 0, "level": 0}, {"date": "2026-10-02", "count": 0, "level": 0}, {"date": "2026-10-03", "count": 0, "level": 0}, {"date": "2026-10-04", "count": 0, "level": 0}, {"date": "2026-10-05", "count": 0, "level": 0}, {"date": "2026-10-06", "count": 0, "level": 0}, {"date": "2026-10-07", "count": 0, "level": 0}, {"date": "2026-10-08", "count": 0, "level": 0}, {"date": "2026-10-09", "count": 0, "level": 0}, {"date": "2026-10-10", "count": 0, "level": 0}, {"date": "2026-10-11", "count": 0, "level": 0}, {"date": "2026-10-12", "count": 0, "level": 0}, {"date": "2026-10-13", "count": 0, "level": 0}, {"date": "2026-10-14", "count": 0, "level": 0}, {"date": "2026-10-15", "count": 0, "level": 0}, {"date": "2026-10-16", "count": 0, "level": 0}, {"date": "2026-10-17", "count": 0, "level": 0}, {"date": "2026-10-18", "count": 0, "level": 0}, {"date": "2026-10-19", "count": 24, "level": 4}, {"date": "2026-10-20", "count": 9, "level": 4}, {"date": "2026-10-21", "count": 0, "level": 0}, {"date": "2026-10-22", "count": 1, "level": 1}, {"date": "2026-10-23", "count": 0, "level": 0}, {"date": "2026-10-24", "count": 13, "level": 4}, {"date": "2026-10-25", "count": 1, "level": 1}, {"date": "2026-10-26", "count": 1, "level": 1}, {"date": "2026-10-27", "count": 3, "level": 2}, {"date": "2026-10-28", "count": 2, "level": 1}, {"date": "2026-10-29", "count": 1, "level": 1}, {"date": "2026-10-30", "count": 1, "level": 1}, {"date": "2026-10-31", "count": 2, "level": 1}, {"date": "2026-11-01", "count": 1, "level": 1}, {"date": "2026-11-02", "count": 0, "level": 0}, {"date": "2026-11-03", "count": 1, "level": 1}, {"date": "2026-11-04", "count": 1, "level": 1}, {"date": "2026-11-05", "count": 1, "level": 1}, {"date": "2026-11-06", "count": 1, "level": 1}, {"date": "2026-11-07", "count": 1, "level": 1}, {"date": "2026-11-08", "count": 1, "level": 1}, {"date": "2026-11-09", "count": 1, "level": 1}, {"date": "2026-11-10", "count": 1, "level": 1}, {"date": "2026-11-11", "count": 1, "level": 1}, {"date": "2026-11-12", "count": 1, "level": 1}, {"date": "2026-11-13", "count": 2, "level": 1}, {"date": "2026-11-14", "count": 1, "level": 1}, {"date": "2026-11-15", "count": 1, "level": 1}, {"date": "2026-11-16", "count": 1, "level": 1}, {"date": "2026-11-17", "count": 1, "level": 1}, {"date": "2026-11-18", "count": 2, "level": 1}, {"date": "2026-11-19", "count": 1, "level": 1}, {"date": "2026-11-20", "count": 1, "level": 1}, {"date": "2026-11-21", "count": 1, "level": 1}, {"date": "2026-11-22", "count": 1, "level": 1}, {"date": "2026-11-23", "count": 1, "level": 1}, {"date": "2026-11-24", "count": 0, "level": 0}, {"date": "2026-11-25", "count": 0, "level": 0}, {"date": "2026-11-26", "count": 0, "level": 0}, {"date": "2026-11-27", "count": 0, "level": 0}, {"date": "2026-11-28", "count": 1, "level": 1}, {"date": "2026-11-29", "count": 1, "level": 1}, {"date": "2026-11-30", "count": 1, "level": 1}, {"date": "2026-12-01", "count": 5, "level": 3}, {"date": "2026-12-02", "count": 1, "level": 1}, {"date": "2026-12-03", "count": 1, "level": 1}, {"date": "2026-12-04", "count": 1, "level": 1}, {"date": "2026-12-05", "count": 1, "level": 1}, {"date": "2026-12-06", "count": 1, "level": 1}, {"date": "2026-12-07", "count": 1, "level": 1}, {"date": "2026-12-08", "count": 1, "level": 1}, {"date": "2026-12-09", "count": 2, "level": 1}, {"date": "2026-12-10", "count": 1, "level": 1}, {"date": "2026-12-11", "count": 1, "level": 1}, {"date": "2026-12-12", "count": 2, "level": 1}, {"date": "2026-12-13", "count": 1, "level": 1}, {"date": "2026-12-14", "count": 1, "level": 1}, {"date": "2026-12-15", "count": 2, "level": 1}, {"date": "2026-12-16", "count": 1, "level": 1}, {"date": "2026-12-17", "count": 1, "level": 1}, {"date": "2026-12-18", "count": 1, "level": 1}, {"date": "2026-12-19", "count": 2, "level": 1}, {"date": "2026-12-20", "count": 1, "level": 1}, {"date": "2026-12-21", "count": 3, "level": 2}, {"date": "2026-12-22", "count": 3, "level": 2}, {"date": "2026-12-23", "count": 5, "level": 3}];
