// Om Patil — portfolio seed data (single source of truth until Supabase is connected)
// TODO_OM placeholders: semester SGPA, certificate images/verify URLs.
export const profile = {
  name: 'Om K. Patil',
  displayName: 'Om Patil',
  initials: 'OP',
  headline: 'AI/ML Engineer & Full-Stack Developer',
  subHeadline: 'B.Tech CSE (AI & ML) @ Pimpri Chinchwad University',
  location: 'Pune, Maharashtra, India',
  email: 'om709528@gmail.com',
  emailAlt: 'om.patil25@pcu.edu.in',
  phone: '+91 7666339149',
  whatsapp: '917666339149',
  photo: '/om-patil.jpg',
  cgpa: '8.64',
  availability: 'Open to ML / Python / AI / Full-Stack internships and entry-level roles',
  summary:
    'I build practical ML systems, agentic RAG pipelines, computer-vision applications and full-stack products — from a seven-model city-recommendation engine and an offline human-activity-recognition system that won the SIH 2026 Internal Hackathon, to campus platforms built for real students.',
  languages: ['English', 'Hindi', 'Marathi'],
  socials: [
    { label: 'GitHub', handle: 'ompatil0007', url: 'https://github.com/ompatil0007' },
    { label: 'LinkedIn', handle: 'om-patil-okp02', url: 'https://www.linkedin.com/in/om-patil-okp02' },
    { label: 'LeetCode', handle: 'ompatil9090', url: 'https://leetcode.com/u/1rlikxOFuA/' },
  ],
  resume: { label: 'Resume', file: '/resumes/Om_Patil_Resume.pdf' },
};

export const projects = [
  {
    slug: 'space-har', title: 'Space-HAR', subtitle: 'Offline human activity recognition',
    category: 'AI', subcategory: 'Computer Vision · Offline HAR', year: '2026', role: 'AI model & agent training/testing', featured: true,
    description: 'An offline human activity recognition system built for low-connectivity environments. Winner of the SIH 2026 Internal Hackathon.',
    problem: 'Activity recognition usually depends on cloud inference and constant connectivity — exactly what is missing in remote, field, and safety-critical settings where monitoring matters most.',
    solution: 'Space-HAR runs recognition fully offline. I led AI model and agent training and testing: building training/evaluation loops, validating behaviour across test scenarios, analysing failure cases, and iterating to improve accuracy and reliability under offline constraints.',
    tech: ['Python', 'PyTorch', 'YOLOv8', 'MediaPipe', 'Offline Inference'],
    steps: [
      { title: 'Capture', detail: 'Pose/activity signals are captured from camera input and converted into structured features.' },
      { title: 'Train', detail: 'Models and agents are trained and tuned against labelled activity scenarios.' },
      { title: 'Test & validate', detail: 'Behaviour is validated across scenarios; failure cases are logged and analysed.' },
      { title: 'Iterate', detail: 'Accuracy and reliability are improved from failure analysis, then re-tested.' },
      { title: 'Deploy offline', detail: 'The final system recognises activity with no network dependency.' },
    ],
    architecture: ['On-device inference pipeline', 'Model/agent training & evaluation loop', 'Scenario-based validation suite', 'Failure-case analysis workflow'],
    keyPoints: [
      { title: 'SIH 2026 Internal Hackathon Winner', detail: 'Won the Smart India Hackathon 2026 Internal Hackathon at PCU.' },
      { title: 'My role', detail: 'AI model and agent training and testing — validation, failure analysis, accuracy/reliability improvement.' },
      { title: 'Offline-first', detail: 'Designed for low-connectivity use where cloud inference is not an option.' },
    ],
    skills: ['Computer Vision', 'Model Training', 'Model Evaluation', 'PyTorch', 'YOLOv8', 'MediaPipe'],
    liveUrl: '', githubUrl: '', accent: 'violet', icon: '◉',
  },
  {
    slug: 'urbanplanai', title: 'UrbanPlanAI', subtitle: 'Seven-model city recommendation engine',
    category: 'AI', subcategory: 'Machine Learning · Urban Analytics', year: '2025–26', role: 'ML engineer (end-to-end)', featured: true,
    description: 'A hybrid ML pipeline of seven models over 50 Indian cities, with a custom Survival Difficulty Metric, recommending where to relocate — and an IEEE-format paper in progress.',
    problem: 'Relocation decisions juggle cost, climate, safety, infrastructure and opportunity across dozens of cities. Single-model rankings hide trade-offs and are hard to trust.',
    solution: 'UrbanPlanAI combines seven models into one hybrid pipeline over 50 Indian cities and introduces a custom Survival Difficulty Metric so recommendations are explainable, not just ranked. The work is being written up in IEEE format targeting IEEE Access / Expert Systems with Applications.',
    tech: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'TensorFlow', 'Pandas'],
    steps: [
      { title: 'Collect', detail: 'City-level indicators gathered and cleaned for 50 Indian cities.' },
      { title: 'Engineer', detail: 'Features and the custom Survival Difficulty Metric are constructed.' },
      { title: 'Model', detail: 'Seven models trained and compared inside one hybrid pipeline.' },
      { title: 'Recommend', detail: 'Model outputs are fused into ranked, explainable city recommendations.' },
      { title: 'Publish', detail: 'Results documented in an IEEE-format research paper.' },
    ],
    architecture: ['Data layer: 50-city indicator dataset', 'Feature engineering + Survival Difficulty Metric', 'Seven-model hybrid ensemble', 'Recommendation & explanation layer'],
    keyPoints: [
      { title: '7-model hybrid', detail: 'Ensemble design instead of a single fragile model.' },
      { title: 'Custom metric', detail: 'Survival Difficulty Metric designed for this problem.' },
      { title: 'Research output', detail: 'IEEE-format paper targeting IEEE Access / Expert Systems with Applications.' },
    ],
    skills: ['Machine Learning', 'Ensemble Methods', 'Feature Engineering', 'XGBoost', 'LightGBM', 'Data Analysis'],
    liveUrl: '', githubUrl: 'https://github.com/ompatil0007', accent: 'blue', icon: '◎',
  },
  {
    slug: 'campusflow', title: 'CampusFlow', subtitle: 'Android campus facilities platform',
    category: 'Full-Stack', subcategory: 'Android · Campus Platform', year: '2024–25', role: 'Full-stack / Android developer', featured: true,
    description: 'An Android campus facilities app with a FastAPI backend — 8 roles, 70+ endpoints, JWT/Firebase auth. ISTE national competition participant and department runner-up.',
    problem: 'Campus facilities and services run on fragmented, manual processes with no single system for students, faculty and staff to request, approve and track anything.',
    solution: 'CampusFlow unifies campus workflows in one Android app backed by FastAPI: role-based access for 8 roles across 70+ API endpoints, JWT/Firebase authentication, and end-to-end request flows.',
    tech: ['Kotlin', 'Android', 'FastAPI', 'Python', 'JWT', 'Firebase'],
    steps: [
      { title: 'Roles', detail: '8 user roles modelled with distinct permissions.' },
      { title: 'API', detail: '70+ FastAPI endpoints covering campus facility workflows.' },
      { title: 'Auth', detail: 'JWT + Firebase authentication secures every role.' },
      { title: 'App', detail: 'Kotlin Android client consumes the API for daily campus use.' },
    ],
    architecture: ['Kotlin Android client', 'FastAPI REST backend (70+ endpoints)', 'JWT/Firebase auth', 'Role-based access control (8 roles)'],
    keyPoints: [
      { title: 'ISTE national participant', detail: 'Presented at the ISTE National Level Tech Project Competition.' },
      { title: 'Department runner-up', detail: 'Recognised as runner-up at department level.' },
      { title: 'Real scale', detail: '8 roles and 70+ endpoints — a system, not a demo screen.' },
    ],
    skills: ['Android', 'Kotlin', 'FastAPI', 'REST APIs', 'Authentication', 'System Design'],
    liveUrl: '', githubUrl: 'https://github.com/ompatil0007/CampusFlow', accent: 'pink', icon: '⬡',
  },
  {
    slug: 'dual-hybrid-agentic-rag', title: 'Dual-Hybrid Agentic RAG', subtitle: 'Vector + vectorless retrieval with agents',
    category: 'AI', subcategory: 'Agentic RAG · LLM Systems', year: '2026–present', role: 'AI engineer', featured: false,
    description: 'An agentic RAG pipeline combining vector and vectorless retrieval, orchestrated by agents, backed by PostgreSQL/pgvector on Supabase.',
    problem: 'Pure vector RAG misses exact-term and structured-document queries; pure keyword retrieval misses semantic ones. Single-strategy retrieval caps answer quality.',
    solution: 'A dual-hybrid design runs vector and vectorless retrieval together and lets agents orchestrate retrieval, reasoning and answer assembly, with PostgreSQL/pgvector as the store.',
    tech: ['Python', 'PostgreSQL', 'pgvector', 'Supabase', 'LLM Agents', 'RAG'],
    steps: [
      { title: 'Ingest', detail: 'Documents are chunked, embedded and indexed.' },
      { title: 'Retrieve (dual)', detail: 'Vector and vectorless retrieval run in parallel.' },
      { title: 'Orchestrate', detail: 'Agents decide, combine and verify retrieved context.' },
      { title: 'Answer', detail: 'Grounded answers are generated from fused context.' },
    ],
    architecture: ['Ingestion + embedding pipeline', 'pgvector store on Supabase', 'Dual retrieval layer', 'Agent orchestration layer'],
    keyPoints: [
      { title: 'Dual retrieval', detail: 'Semantic + exact retrieval fused, not either/or.' },
      { title: 'Agentic', detail: 'Agents orchestrate retrieval instead of a fixed chain.' },
    ],
    skills: ['RAG', 'LLM Agents', 'pgvector', 'PostgreSQL', 'Prompt Engineering'],
    liveUrl: '', githubUrl: '', accent: 'orange', icon: '✦',
  },
  {
    slug: 'replica', title: 'ЯReplica', subtitle: 'Campus print & xerox platform + WhatsApp agent',
    category: 'Full-Stack', subcategory: 'Web Platform · Payments', year: '2026', role: 'Full-stack developer', featured: false,
    description: 'A TypeScript campus print/xerox ordering platform on Supabase and Cloudflare with live UPI payments and a WhatsApp agent — forward PDFs/images with specs in English/Hinglish/Marathi, confirm, pay, skip the queue.',
    problem: 'Campus print shops run on physical queues, pen-drive handoffs and cash — slow for students, chaotic for shop operators.',
    solution: 'ЯReplica moves ordering online and onto WhatsApp: upload in the PWA or forward files with specifications to the WhatsApp agent, which maps specs per file, quotes deterministic per-sheet pricing from the shop rate card, sends a payment link, and queues the order for pickup. Built in TypeScript on Supabase (data/auth) and Cloudflare (edge delivery); zero-budget deterministic parser, no paid LLM.',
    tech: ['TypeScript', 'Supabase', 'Cloudflare', 'UPI Payments', 'WhatsApp Cloud API', 'PostgreSQL'],
    steps: [
      { title: 'Upload or forward', detail: 'Students upload in the PWA or forward PDFs/images on WhatsApp with print specifications.' },
      { title: 'Confirm & pay', detail: 'Agent confirms specs and price, then a UPI payment link confirms the order.' },
      { title: 'Queue', detail: 'Orders enter the shop queue digitally.' },
      { title: 'Collect', detail: 'Students collect finished prints without waiting in line.' },
    ],
    architecture: ['TypeScript web app', 'WhatsApp Cloud API webhook agent', 'Supabase database + auth', 'Cloudflare edge hosting', 'UPI gateway payments'],
    keyPoints: [
      { title: 'Real payments', detail: 'Live UPI gateway payments, not a mock checkout.' },
      { title: 'WhatsApp agent', detail: 'English/Hinglish/Marathi spec parsing, shop picker, deterministic pricing, READY alerts — 444/444 tests.' },
      { title: 'Edge deployed', detail: 'Cloudflare delivery with Supabase backend.' },
    ],
    skills: ['TypeScript', 'Supabase', 'Payments', 'Cloudflare', 'Agentic AI', 'Product Building'],
    liveUrl: 'https://replica-attempt-2.pages.dev', githubUrl: '', accent: 'yellow', icon: '▣', image: '/replica-logo.svg',
  },
  {
    slug: 'ai-edtech-extension', title: 'AI EdTech Automation Extension', subtitle: 'Workflow & assessment automation',
    category: 'AI', subcategory: 'Browser Extension · EdTech', year: '2026–present', role: 'Developer', featured: false,
    description: 'A browser extension automating EdTech workflows and assessment tasks with AI assistance.',
    problem: 'Repetitive EdTech workflow and assessment steps eat hours that should go into learning and teaching.',
    solution: 'An AI-assisted browser extension that automates those workflow and assessment steps directly in the browser.',
    tech: ['JavaScript', 'Chrome Extension', 'AI APIs'],
    steps: [
      { title: 'Detect', detail: 'Extension recognises the workflow context in-page.' },
      { title: 'Automate', detail: 'AI assistance completes repetitive steps.' },
      { title: 'Review', detail: 'User reviews before anything is finalised.' },
    ],
    architecture: ['Browser extension shell', 'In-page workflow detection', 'AI assistance layer'],
    keyPoints: [{ title: 'In-browser AI', detail: 'Automation where the work already happens.' }],
    skills: ['JavaScript', 'Browser Extensions', 'AI Integration', 'Automation'],
    liveUrl: '', githubUrl: '', accent: 'blue', icon: '⬢',
  },
  {
    slug: 'ai-notes-summarizer', title: 'AI Notes Summarizer', subtitle: 'NLP notes-to-summary utility',
    category: 'AI', subcategory: 'NLP · Productivity', year: '2026', role: 'Developer', featured: false,
    description: 'An AI utility that turns long notes into concise, structured summaries for faster revision.',
    problem: 'Long, unstructured notes are hard to revise from under time pressure.',
    solution: 'AI summarization converts notes into concise structured summaries that preserve the key points.',
    tech: ['Python', 'NLP', 'LLM APIs'],
    steps: [
      { title: 'Input', detail: 'Notes are provided as text/documents.' },
      { title: 'Summarize', detail: 'AI extracts and structures key points.' },
      { title: 'Revise', detail: 'Concise summary ready for quick revision.' },
    ],
    architecture: ['Text ingestion', 'Summarization pipeline', 'Structured output'],
    keyPoints: [{ title: 'Revision-first', detail: 'Built around how students actually revise.' }],
    skills: ['NLP', 'Python', 'LLM APIs'],
    liveUrl: '', githubUrl: '', accent: 'violet', icon: '≡',
  },
];

export const skillGroups = [
  { name: 'Programming', code: 'CODE', subtitle: 'Languages I think in', skills: [
    ['Python', 'PY', 'project'], ['Java', 'JV', 'know'], ['C / C++', 'C++', 'know'],
    ['JavaScript', 'JS', 'project'], ['TypeScript', 'TS', 'project'], ['SQL', 'SQL', 'project']] },
  { name: 'AI & Machine Learning', code: 'AI', subtitle: 'Models, vision and agents', skills: [
    ['scikit-learn', 'SK', 'project'], ['TensorFlow', 'TF', 'project'], ['PyTorch', 'PT', 'project'],
    ['XGBoost', 'XGB', 'project'], ['LightGBM', 'LGB', 'project'], ['YOLOv8', 'YOLO', 'project'],
    ['MediaPipe', 'MP', 'project'], ['Agentic RAG', 'RAG', 'project'], ['Prompt Engineering', 'PE', 'know']] },
  { name: 'Backend', code: 'API', subtitle: 'Services and APIs', skills: [
    ['Django', 'DJ', 'project'], ['FastAPI', 'FA', 'project'], ['Flask', 'FL', 'know'],
    ['REST APIs', 'API', 'project'], ['Node.js', 'ND', 'know']] },
  { name: 'Frontend & Mobile', code: 'WEB', subtitle: 'Interfaces people use', skills: [
    ['React', 'RE', 'know'], ['HTML / CSS', 'HC', 'know'], ['Android', 'AND', 'project'], ['Kotlin', 'KT', 'project']] },
  { name: 'Database & Cloud', code: 'DATA', subtitle: 'Storage, edge and payments', skills: [
    ['PostgreSQL + pgvector', 'PG', 'project'], ['Supabase', 'SB', 'project'], ['Firebase', 'FB', 'project'],
    ['Cloudflare', 'CF', 'project'], ['Docker', 'DK', 'know'], ['Razorpay', 'RZ', 'project']] },
  { name: 'Tools', code: 'TOOLS', subtitle: 'Daily drivers', skills: [
    ['Git', 'GIT', 'know'], ['GitHub', 'GH', 'know'], ['VS Code', 'VS', 'know'], ['Linux', 'LX', 'know']] },
];
export const levelLabel = { know: 'Know / Use', project: 'Project Experience', learning: 'Currently Learning' };

export const achievements = [
  {
    slug: 'sih-2026-internal-hackathon-winner', title: 'SIH 2026 Internal Hackathon — Winner',
    org: 'Smart India Hackathon · Pimpri Chinchwad University', category: 'Hackathon', year: '2026',
    result: 'Winner — Space-HAR (offline human activity recognition)',
    description: 'Won the Smart India Hackathon 2026 Internal Hackathon with Space-HAR, an offline human activity recognition system. I led the AI model and agent training and testing work.',
    steps: [
      { title: 'Problem', detail: 'Activity recognition that works without connectivity.' },
      { title: 'Build', detail: 'Trained and tested AI models/agents; validated across scenarios.' },
      { title: 'Win', detail: 'Selected as internal hackathon winner.' },
    ],
    keyPoints: [
      { title: 'My role', detail: 'AI model and agent training and testing, failure-case analysis, accuracy/reliability improvement.' },
      { title: 'Offline-first', detail: 'Recognition with no network dependency.' },
    ],
    skills: ['Computer Vision', 'PyTorch', 'Model Evaluation', 'Teamwork'], photos: [],
  },
  {
    slug: 'campusflow-iste-competition', title: 'CampusFlow — ISTE National Competition',
    org: 'ISTE National Level Tech Project Competition', category: 'Competition', year: '2025',
    result: 'National participant · Department runner-up',
    description: 'CampusFlow, my Android campus facilities platform (Kotlin + FastAPI, 8 roles, 70+ endpoints), participated in the ISTE National Level Tech Project Competition and was department runner-up.',
    steps: [
      { title: 'Build', detail: 'Full campus platform: Android client + FastAPI backend.' },
      { title: 'Present', detail: 'Demonstrated at national-level competition.' },
      { title: 'Recognised', detail: 'Department runner-up.' },
    ],
    keyPoints: [
      { title: 'Scale', detail: '8 roles, 70+ endpoints, JWT/Firebase auth.' },
    ],
    skills: ['Android', 'FastAPI', 'System Design', 'Presentation'], photos: [],
  },
];

// Known certificate records (Dec 2026). Om has 31 course + 4 specialization certificates on
// Coursera in total; remaining records + images + verify URLs are added via Admin CSV import.
export const certificates = [
  { slug: 'microsoft-generative-ai-engineering', title: 'Microsoft Generative AI Engineering', issuer: 'Microsoft', platform: 'Coursera', type: 'Professional Certificate', status: 'Completed', date: '2026', categories: ['AI/ML', 'Generative AI', 'Specializations'], description: 'Professional certificate in generative AI engineering from Microsoft.', verifyUrl: '', credentialId: '', image: '' },
  { slug: 'ibm-rag-and-agentic-ai', title: 'IBM RAG and Agentic AI', issuer: 'IBM', platform: 'Coursera', type: 'Professional Certificate', status: 'Completed', date: '2026', categories: ['AI/ML', 'Generative AI', 'Specializations'], description: 'Professional certificate covering retrieval-augmented generation and agentic AI systems.', verifyUrl: '', credentialId: '', image: '' },
  { slug: 'google-data-analytics', title: 'Google Data Analytics', issuer: 'Google', platform: 'Coursera', type: 'Professional Certificate', status: 'Completed', date: '2026', categories: ['Data Science', 'Specializations'], description: 'Professional certificate in data analytics: cleaning, analysis, visualisation and data-driven decisions.', verifyUrl: '', credentialId: '', image: '' },
  { slug: 'blockchain-specialization', title: 'Blockchain Specialization', issuer: 'University at Buffalo', platform: 'Coursera', type: 'Specialization', status: 'Completed', date: '2026', categories: ['Blockchain', 'Specializations'], description: 'Specialization covering blockchain fundamentals, smart contracts and decentralised applications.', verifyUrl: '', credentialId: '', image: '' },
  { slug: 'ai-agents-vertex-ai', title: 'AI Agents with Vertex AI Reasoning Engine and Agent Builder', issuer: 'Google Cloud', platform: 'Coursera', type: 'Specialization', status: 'In Progress', date: '2026', categories: ['AI/ML', 'Generative AI', 'Specializations'], description: 'Building and deploying AI agents with Vertex AI Reasoning Engine and Agent Builder. Currently in progress.', verifyUrl: '', credentialId: '', image: '' },
  { slug: 'agentic-ai-github-copilot-sdk', title: 'Building Agentic AI Apps with GitHub Copilot SDK', issuer: 'GitHub', platform: 'Coursera', type: 'Specialization', status: 'In Progress', date: '2026', categories: ['AI/ML', 'Generative AI', 'Specializations'], description: 'Building agentic AI applications with the GitHub Copilot SDK. Currently in progress.', verifyUrl: '', credentialId: '', image: '' },
  { slug: 'django-web-framework', title: 'Django Web Framework', issuer: 'Meta', platform: 'Coursera', type: 'Course', status: 'Completed', date: '2026', categories: ['Web Development', 'Programming'], description: 'Building web applications with the Django framework.', verifyUrl: '', credentialId: '', image: '' },
  { slug: 'full-stack-django-migrations', title: 'Full-stack Development with Django: Managing Migrations', issuer: 'Coursera', platform: 'Coursera', type: 'Course', status: 'Completed', date: '2026', categories: ['Web Development', 'Programming'], description: 'Managing Django migrations in full-stack development workflows.', verifyUrl: '', credentialId: '', image: '' },
  { slug: 'python-project-for-data-science', title: 'Python Project for Data Science', issuer: 'IBM', platform: 'Coursera', type: 'Course', status: 'Completed', date: '2026', categories: ['Data Science', 'Programming'], description: 'Applied Python data-science project work.', verifyUrl: '', credentialId: '', image: '' },
];
export const certificateTotals = { course: 31, specialization: 4, note: '31 course certificates + 4 specialization certificates on Coursera (PCU-associated). Records below are the highlighted set; full archive is added via Admin import.' };

export const education = [
  { degree: 'B.Tech — Computer Science & Engineering (AI & ML)', institution: 'Pimpri Chinchwad University', location: 'Pune, Maharashtra', period: 'Aug 2025 — Present', score: 'CGPA 8.64 / 10', notes: 'Focus: machine learning systems, agentic AI, computer vision, full-stack products.' },
  { degree: 'Diploma — Computer Engineering', institution: 'Government Polytechnic, Gondia', location: 'Gondia, Maharashtra', period: '2022 — 2025', score: '81.60%', notes: 'Foundation in programming, databases, networks and software engineering.' },
];
export const semesterSgpa = []; // TODO_OM: [{semester:1,label:'Sem 1',value:0}] — chart appears when 2+ values exist
export const experience = [
  { role: 'Full-Stack Developer Trainee', company: 'Passion Software Solutions', period: 'Jun — Jul 2024', bullets: ['Full-stack development training with production-style workflows.'] },
];
export const codingProfiles = [
  { platform: 'GitHub', handle: 'ompatil0007', url: 'https://github.com/ompatil0007', kind: 'rich', source: 'Live · GitHub REST API' },
  { platform: 'LinkedIn', handle: 'om-patil-okp02', url: 'https://www.linkedin.com/in/om-patil-okp02', kind: 'rich', source: 'Static baseline · updated manually' },
  { platform: 'Coursera', handle: 'PCU-associated', url: 'https://www.coursera.org', kind: 'rich', source: 'Static baseline · 31 + 4 certificates' },
  { platform: 'LeetCode', handle: 'ompatil9090', url: 'https://leetcode.com/u/1rlikxOFuA/', kind: 'link', source: 'Profile link · stats shown when active' },
];
