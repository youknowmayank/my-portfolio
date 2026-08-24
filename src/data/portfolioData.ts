import {
  Project,
  SkillDomain,
  PhilosophyPillar,
  SocialLink,
  AIExperiment,
  CurrentlyBuildingItem,
  RoadmapTier,
  CodingProfile,
  TechConnectionGroup,
  ArchitectureDiagram,
  StudentNote,
  OpportunityItem
} from '../types/portfolio';

export const personalInfo = {
  name: "Mayank Sagar",
  brandName: "YOU KNOW MAYANK",
  role: "CSE Student • AI & Software Builder",
  heroRole: "Computer Science & Engineering Student",
  tagline: "Exploring computer science fundamentals, building AI experiments, and crafting responsive web applications.",
  email: "mayanksagar2005@gmail.com",
  location: "Agra, India",
  status: "B.Tech CSE • Actively Learning & Building",
  year: "2026",
  github: "https://github.com/youknowmayank",
  linkedin: "https://www.linkedin.com/in/youknowmayank/",
  instagram: "https://www.instagram.com/YOUKNOWMAYANK/",
  fullBio: "B.Tech CSE student at Sharda University, Agra exploring core computer science fundamentals, building AI experiments, and crafting responsive software systems."
};

export const philosophyPillars: PhilosophyPillar[] = [
  {
    number: "01",
    title: "Algorithmic Foundations",
    description: "Deepening theoretical foundations in Data Structures, Java OOP, and computational complexity to write robust, efficient code.",
    tech: ["C", "Java", "DSA", "OOP", "DBMS"]
  },
  {
    number: "02",
    title: "AI & Neural Exploration",
    description: "Experimenting with Generative AI, Retrieval-Augmented Generation (RAG), and multi-agent workflows using Python, LangChain, and modern LLM APIs.",
    tech: ["Python", "LangChain", "RAG Pipelines", "ChromaDB", "Gemini API"]
  },
  {
    number: "03",
    title: "Practical Software Craft",
    description: "Building responsive, modern full-stack web applications with React, Next.js, TypeScript, and clean API architectures.",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "FastAPI"]
  }
];

export const projects: Project[] = [
  {
    id: "synapseflow",
    title: "SynapseFlow",
    subtitle: "Autonomous Multi-Agent AI Workflow Engine",
    description: "An experimental multi-agent workflow system that coordinates specialized LLM sub-agents to solve multi-step research and code tasks.",
    longDescription: "SynapseFlow explores autonomous task orchestration by breaking user objectives into targeted sub-tasks, routing each to domain-specific agent personas with live streaming feedback.",
    category: "AI/ML",
    tags: ["Python", "LangChain", "FastAPI", "RAG", "ChromaDB", "Tailwind CSS"],
    link: "https://github.com/youknowmayank",
    github: "https://github.com/youknowmayank",
    featured: true,
    color: "#38bdf8",
    status: "BUILDING",
    hasLiveDemo: false,
    overview: "SynapseFlow is an experimental multi-agent orchestration prototype designed to break complex user goals into granular tasks executed by autonomous AI agent personas.",
    problem: "Single-turn LLM prompts struggle with multi-step workflows like deep research, multi-file code refactoring, and deterministic validation.",
    solution: "A supervisor-agent architecture in Python & FastAPI that splits prompts, dispatches sub-agents in parallel, synthesizes responses, and verifies outputs.",
    features: [
      "Supervisor agent task decomposition & dynamic routing",
      "Vector store memory retrieval with ChromaDB",
      "Streaming SSE execution console for live step inspection",
      "Modular Python FastAPI backend with LangChain integration"
    ],
    howItWorks: [
      "USER OBJECTIVE",
      "SUPERVISOR AGENT",
      "TASK DECOMPOSITION",
      "DOMAIN SUB-AGENTS",
      "VECTOR MEMORY (ChromaDB)",
      "LLM SYNTHESIS",
      "STRUCTURED RESULT"
    ],
    challenges: [
      "Managing token context limits across multi-agent loops",
      "Handling graceful fallbacks when a sub-agent returns invalid JSON schema"
    ],
    learnings: [
      "Deep understanding of Agentic loops, tool-calling schemas, and stateful memory persistence"
    ],
    stats: [
      { label: "Architecture", value: "Multi-Agent" },
      { label: "Status", value: "Building" }
    ]
  },
  {
    id: "veloce-ui",
    title: "Veloce UI",
    subtitle: "Real-Time Collaborative Canvas Workspace",
    description: "A high-performance interactive 2D canvas workspace supporting multi-user shape manipulation and instant vector rendering.",
    longDescription: "Veloce UI is an experimental collaborative whiteboard built with Next.js, HTML5 Canvas API, and WebSockets for real-time spatial creativity.",
    category: "Full-Stack",
    tags: ["Next.js", "TypeScript", "HTML5 Canvas", "WebSockets", "Tailwind CSS"],
    link: "https://github.com/youknowmayank",
    github: "https://github.com/youknowmayank",
    featured: true,
    color: "#a855f7",
    status: "COMPLETED",
    hasLiveDemo: false,
    overview: "A browser-based infinite canvas allowing users to draw, arrange shapes, and collaborate with low-latency rendering.",
    problem: "Standard DOM elements struggle with hundreds of simultaneous vector shapes on screen during collaborative sessions.",
    solution: "Utilized an optimized 60fps HTML5 Canvas rendering loop paired with WebSocket broadcast events for spatial state synchronization.",
    features: [
      "Infinite 2D coordinate system with smooth pan and zoom",
      "Custom vector shape primitives (rectangles, ellipses, connectors)",
      "WebSocket real-time pointer broadcast",
      "Export canvas state to SVG and PNG"
    ],
    howItWorks: [
      "USER INPUT / DRAG",
      "CANVAS RENDER LOOP (60fps)",
      "SPATIAL STATE TREE",
      "WEBSOCKET DISPATCH",
      "COLLABORATOR SYNC"
    ],
    challenges: [
      "Mathematical coordinate translation between viewport screen space and world space",
      "Debouncing high-frequency mouse move updates over WebSockets"
    ],
    learnings: [
      "Canvas 2D context optimization, spatial hashing for hit-testing, and WebSocket event payloads"
    ],
    stats: [
      { label: "Target FPS", value: "60 FPS" },
      { label: "Latency", value: "< 25ms" }
    ]
  },
  {
    id: "codemorph-ai",
    title: "CodeMorph AI",
    subtitle: "Multi-Language AST Code Analysis & Refactoring",
    description: "A developer tool that parses source code syntax trees to detect anti-patterns and suggest automated AST-based refactorings.",
    longDescription: "CodeMorph AI explores Abstract Syntax Tree (AST) manipulation combined with LLM semantic explanations to assist developers in upgrading legacy patterns.",
    category: "Tools & Utilities",
    tags: ["TypeScript", "Babel AST", "Python", "Node.js", "Gemini API"],
    link: "https://github.com/youknowmayank",
    github: "https://github.com/youknowmayank",
    featured: true,
    color: "#34d399",
    status: "BUILDING",
    hasLiveDemo: false,
    overview: "CodeMorph AI parses source code into structured Abstract Syntax Trees (ASTs) to spot bugs, anti-patterns, and generate clean migrations.",
    problem: "Regex-based search and replace frequently breaks syntax and misses nested scope issues in source code refactoring.",
    solution: "Combined deterministic AST tree-walking with LLM reasoning to explain the exact rationale behind code optimizations.",
    features: [
      "AST visualizer for JavaScript/TypeScript code trees",
      "Anti-pattern detector for common bugs (e.g. unhandled promises, memory leaks)",
      "Side-by-side diff preview with instant code patch generator"
    ],
    howItWorks: [
      "SOURCE CODE",
      "AST PARSER (Babel/Esprima)",
      "STATIC LINT INSPECTOR",
      "AI CONTEXT ENGINE",
      "REFACTORED DIFF OUTPUT"
    ],
    challenges: [
      "Accurately preserving original comments and formatting while transforming AST nodes"
    ],
    learnings: [
      "Compiler design concepts, AST visitor patterns, and lexical tokenization"
    ],
    stats: [
      { label: "Analysis", value: "AST-Based" },
      { label: "Engine", value: "TypeScript" }
    ]
  },
  {
    id: "ghostmail",
    title: "GhostMail",
    subtitle: "Privacy-First Ephemeral Email Gateway",
    description: "A lightweight disposable email gateway for testing incoming transactional webhooks and keeping primary inboxes spam-free.",
    longDescription: "GhostMail creates temporary disposable mailboxes with Server-Sent Events (SSE) to push incoming messages instantly to the client without long polling.",
    category: "Tools & Utilities",
    tags: ["Node.js", "Express", "Server-Sent Events", "Redis", "Tailwind CSS"],
    link: "https://github.com/youknowmayank",
    github: "https://github.com/youknowmayank",
    featured: false,
    color: "#fbbf24",
    status: "COMPLETED",
    hasLiveDemo: false,
    overview: "GhostMail provides disposable inboxes with a 15-minute lifespan for verifying signups, testing webhooks, and preventing spam.",
    problem: "Developers testing transactional email flows often clutter real inboxes and deal with verification delays.",
    solution: "Engineered an in-memory ephemeral routing server with Redis TTL expiration and real-time SSE push notifications.",
    features: [
      "Instant 1-click random inbox generator",
      "Real-time SSE push when a new email arrives",
      "Auto-expiring mailboxes with 15-minute TTL",
      "Clean HTML email body sanitizer"
    ],
    howItWorks: [
      "USER CREATES INBOX",
      "SMTP / API ROUTER",
      "REDIS TTL STORE",
      "SSE STREAM TO CLIENT",
      "AUTO EXPIRATION (15 min)"
    ],
    challenges: [
      "Sanitizing untrusted HTML and tracking scripts from incoming emails"
    ],
    learnings: [
      "Server-Sent Events vs WebSockets, Redis TTL keyspace notifications, and MIME decoding"
    ],
    stats: [
      { label: "Mailbox TTL", value: "15 Mins" },
      { label: "Protocol", value: "SSE Push" }
    ]
  },
  {
    id: "pulsemetrics",
    title: "PulseMetrics",
    subtitle: "Distributed API Uptime & Latency Telemetry Monitor",
    description: "A lightweight telemetry dashboard for monitoring API endpoints, latency percentiles, and server health status in real time.",
    category: "Tools & Utilities",
    tags: ["Go", "TypeScript", "React", "PostgreSQL", "Tailwind CSS"],
    link: "https://github.com/youknowmayank",
    github: "https://github.com/youknowmayank",
    featured: false,
    color: "#f43f5e",
    status: "EXPERIMENT",
    hasLiveDemo: false,
    overview: "PulseMetrics performs periodic synthetic health checks against HTTP/REST APIs and visualizes latency histograms.",
    problem: "Small projects need lightweight uptime monitoring without the high cost and complexity of enterprise tools.",
    solution: "Built a background ping worker that collects response codes, SSL expiry, and latency percentiles into a minimal dashboard.",
    features: [
      "Periodic configurable ping intervals (30s, 60s, 300s)",
      "Latency percentiles (p50, p95, p99) visualization",
      "Instant status change alerts via Webhook / Email"
    ],
    howItWorks: [
      "PING SCHEDULER",
      "HTTP CLIENT PROBE",
      "METRICS COLLECTOR",
      "TIMESERIES STORE",
      "REACT DASHBOARD"
    ],
    challenges: [
      "Accurately measuring TCP handshake vs TLS handshake vs TTFB breakdown"
    ],
    learnings: [
      "HTTP connection lifecycle, timeseries data aggregation, and background worker queues"
    ]
  },
  {
    id: "nexuspdf",
    title: "NexusPDF",
    subtitle: "Local RAG Vector Search for Technical Documents",
    description: "An AI-powered document analyzer that parses PDF textbooks, chunks content, and answers contextual questions using local embeddings.",
    category: "AI/ML",
    tags: ["Python", "PyTorch", "HuggingFace", "ChromaDB", "Streamlit"],
    link: "https://github.com/youknowmayank",
    github: "https://github.com/youknowmayank",
    featured: false,
    color: "#38bdf8",
    status: "EXPERIMENT",
    hasLiveDemo: false,
    overview: "NexusPDF is an offline-capable document question-answering tool that extracts text from academic PDFs and indexes chunks into a local vector store.",
    problem: "Manually searching through 500+ page technical textbooks for specific concept definitions is tedious and slow.",
    solution: "Implemented semantic chunking, Sentence-Transformers embeddings, and Cosine similarity lookup to pass precise context to an LLM.",
    features: [
      "PDF text & table extraction with PyMuPDF",
      "Semantic overlap chunking with sentence tokenizers",
      "Local vector similarity search with ChromaDB",
      "Source citation highlighting matching page numbers"
    ],
    howItWorks: [
      "PDF UPLOAD",
      "TEXT PARSER",
      "SEMANTIC CHUNKER",
      "VECTOR EMBEDDING (HuggingFace)",
      "CHROMADB QUERY",
      "CONTEXTUAL ANSWER"
    ],
    challenges: [
      "Preserving formatting in multi-column PDF layouts and extracting code blocks cleanly"
    ],
    learnings: [
      "Vector embeddings mathematics, chunk size trade-offs, and prompt context framing"
    ]
  },
  {
    id: "echosynth",
    title: "EchoSynth",
    subtitle: "Procedural Web Audio Synthesizer & Visualizer",
    description: "An interactive spatial audio engine that creates ambient frequencies and real-time audio wave visuals using the browser Web Audio API.",
    category: "Tools & Utilities",
    tags: ["TypeScript", "Web Audio API", "Canvas API", "React"],
    link: "https://github.com/youknowmayank",
    github: "https://github.com/youknowmayank",
    featured: false,
    color: "#a855f7",
    status: "COMPLETED",
    hasLiveDemo: false,
    overview: "A zero-bandwidth procedural synthesizer generating continuous ambient background chords and interactive frequency waves.",
    problem: "Traditional web audio players require loading heavy MP3/WAV assets that consume bandwidth and slow down page loads.",
    solution: "Synthesized pure sine and triangle waveforms directly in JavaScript with dynamic gain envelopes and an FFT frequency visualizer.",
    features: [
      "Procedural oscillator waveform generation",
      "Real-time Fast Fourier Transform (FFT) frequency visualizer",
      "Custom ambient presets (Deep Focus, Matrix Cyber, Neural Flow)"
    ],
    howItWorks: [
      "AUDIO CONTEXT",
      "OSCILLATOR NODES",
      "GAIN ENVELOPE",
      "ANALYSER NODE (FFT)",
      "CANVAS VISUALIZER"
    ],
    challenges: [
      "Managing browser autoplay security policies gracefully across user gestures"
    ],
    learnings: [
      "Digital signal processing basics, audio nodes graph routing, and frequency spectrum arrays"
    ]
  },
  {
    id: "devmatrix",
    title: "DevMatrix",
    subtitle: "Interactive Student Developer Learning Roadmap",
    description: "A structured curriculum tracking app for CS students covering language fundamentals, DSA patterns, and modern web frameworks.",
    category: "Full-Stack",
    tags: ["React", "TypeScript", "Tailwind CSS", "LocalStorage"],
    link: "https://github.com/youknowmayank",
    github: "https://github.com/youknowmayank",
    featured: false,
    color: "#34d399",
    status: "BUILDING",
    hasLiveDemo: false,
    overview: "A lightweight checklist and progress visualizer for tracking core Computer Science subjects, coding problems, and development milestones.",
    problem: "Self-studying computer science across diverse online resources often leads to scattered notes and lost momentum.",
    solution: "Organized a multi-tier learning roadmap with clear milestones, practice links, and local persistence.",
    features: [
      "Categorized tiers from Programming Basics to System Design",
      "Checklist tracking with local storage persistence",
      "Curated topic notes and curated learning links"
    ],
    howItWorks: [
      "CURRICULUM TREE",
      "USER CHECKPOINTS",
      "LOCALSTORAGE STATE",
      "PROGRESS METRICS"
    ],
    challenges: [
      "Structuring topics in an optimal prerequisite sequence for CSE students"
    ],
    learnings: [
      "Curriculum design, state tree management, and accessible UI checklists"
    ]
  }
];

export const aiExperiments: AIExperiment[] = [
  {
    id: "exp-1",
    number: "01",
    title: "RAG Chatbot",
    description: "Exploring retrieval-augmented generation to answer questions strictly grounded in custom course notes and Markdown documentation.",
    status: "EXPERIMENT",
    tags: ["Python", "LangChain", "ChromaDB", "Gemini API"],
    icon: "bot",
    githubUrl: "https://github.com/youknowmayank"
  },
  {
    id: "exp-2",
    number: "02",
    title: "AI PDF Analyzer",
    description: "Local document processor extracting text chunks from technical books and running similarity searches using HuggingFace embeddings.",
    status: "EXPERIMENT",
    tags: ["Python", "PyMuPDF", "Sentence-Transformers", "FastAPI"],
    icon: "file-text",
    githubUrl: "https://github.com/youknowmayank"
  },
  {
    id: "exp-3",
    number: "03",
    title: "AI Study Assistant",
    description: "Interactive learning companion that generates flashcards, explains DSA algorithmic concepts, and generates practice quizzes.",
    status: "BUILDING",
    tags: ["Python", "FastAPI", "React", "OpenAI / Gemini"],
    icon: "brain",
    githubUrl: "https://github.com/youknowmayank"
  },
  {
    id: "exp-4",
    number: "04",
    title: "AI Agent with Tool-Calling",
    description: "Prototype agent capable of deciding between web search, calculator, and code execution tools using structured function schemas.",
    status: "EXPERIMENT",
    tags: ["Python", "LangChain", "Tool Calling", "Pydantic"],
    icon: "cpu",
    githubUrl: "https://github.com/youknowmayank"
  },
  {
    id: "exp-5",
    number: "05",
    title: "Vision AI Classifier",
    description: "Convolutional neural network exploration for image classification and visual pattern detection using PyTorch.",
    status: "PLANNED",
    tags: ["PyTorch", "Torchvision", "CNNs", "OpenCV"],
    icon: "eye",
    githubUrl: "https://github.com/youknowmayank"
  },
  {
    id: "exp-6",
    number: "06",
    title: "Voice AI Synthesizer",
    description: "Real-time speech-to-text and voice narration interface combining Web Speech API with streaming LLM token generation.",
    status: "PLANNED",
    tags: ["Web Speech API", "Whisper", "TypeScript", "FastAPI"],
    icon: "mic",
    githubUrl: "https://github.com/youknowmayank"
  },
  {
    id: "exp-7",
    number: "07",
    title: "AI Automation Workflow",
    description: "Automating repetitive data extraction pipelines by orchestrating LLM prompt chains with validation guards.",
    status: "EXPERIMENT",
    tags: ["Python", "FastAPI", "JSON Schema", "LangChain"],
    icon: "sparkles",
    githubUrl: "https://github.com/youknowmayank"
  },
  {
    id: "exp-8",
    number: "08",
    title: "Multi-Agent Collaboration",
    description: "Multi-agent consensus prototype where planner, coder, and reviewer agents collaborate to refine small code snippets.",
    status: "PLANNED",
    tags: ["Multi-Agent", "LangGraph", "Python", "State Machines"],
    icon: "git-branch",
    githubUrl: "https://github.com/youknowmayank"
  }
];

export const currentlyBuilding: CurrentlyBuildingItem[] = [
  {
    id: "build-1",
    number: "01",
    title: "AI Study Assistant",
    description: "Building an intelligent revision workspace that creates interactive concept maps and quizzes from Computer Science lecture notes.",
    status: "BUILDING",
    technologies: ["Python", "FastAPI", "RAG", "LLM APIs", "React"],
    focus: "Prompt engineering, retrieval precision, and clean UI components"
  },
  {
    id: "build-2",
    number: "02",
    title: "Developer Tools in Java",
    description: "Exploring backend systems, CLI utilities, and robust REST APIs in Java to master Object-Oriented patterns and concurrency.",
    status: "EXPLORING",
    technologies: ["Java", "OOP", "REST APIs", "Maven", "PostgreSQL"],
    focus: "Class hierarchies, clean architecture, and database connections"
  },
  {
    id: "build-3",
    number: "03",
    title: "DSA Problem-Solving Journey",
    description: "Actively solving algorithmic problems in C and Java covering arrays, linked lists, trees, dynamic programming, and recursion.",
    status: "LEARNING",
    technologies: ["C", "Java", "Data Structures", "Algorithms", "Complexity Analysis"],
    focus: "Optimizing time and space complexity and problem intuition"
  }
];

export const techRoadmapTiers: RoadmapTier[] = [
  {
    id: "tier-1",
    number: "01",
    title: "FOUNDATIONS",
    subtitle: "Syntax, logic, memory management, and structured programming",
    status: "CURRENTLY LEARNING",
    skills: ["C Programming", "Java Fundamentals", "Python Basics", "Memory Allocation", "Pointers", "Basic IO"],
    highlight: "Core foundation that enables deep understanding of all higher-level frameworks"
  },
  {
    id: "tier-2",
    number: "02",
    title: "CORE COMPUTER SCIENCE",
    subtitle: "The academic bedrock of scalable software engineering",
    status: "CURRENTLY LEARNING",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming (OOP)", "Database Management Systems (DBMS)", "Operating Systems (OS)", "Computer Networks (CN)", "Computer Architecture", "Discrete Mathematics"],
    highlight: "Essential theoretical concepts studied at Sharda University & Eshan College"
  },
  {
    id: "tier-3",
    number: "03",
    title: "SOFTWARE DEVELOPMENT",
    subtitle: "Practical engineering, version control, and web architectures",
    status: "CURRENTLY LEARNING",
    skills: ["Git & GitHub", "REST APIs", "React.js & Next.js", "Node.js & FastAPI", "PostgreSQL & SQL Queries", "Linux Environment", "Tailwind CSS"],
    highlight: "Building responsive, modern applications with clean developer workflows"
  },
  {
    id: "tier-4",
    number: "04",
    title: "ARTIFICIAL INTELLIGENCE",
    subtitle: "Machine learning, modern LLMs, and intelligent interfaces",
    status: "EXPLORING",
    skills: ["Python AI Stack", "Generative AI & LLMs", "Retrieval-Augmented Generation (RAG)", "Vector Databases (ChromaDB)", "Prompt Engineering", "OpenAI & Gemini APIs"],
    highlight: "Bridging software development with intelligent autonomous capabilities"
  },
  {
    id: "tier-5",
    number: "05",
    title: "ADVANCED AI & AGENTS",
    subtitle: "Multi-agent systems, multimodal models, and autonomous tools",
    status: "FUTURE",
    skills: ["AI Agent Swarms", "LangGraph State Machines", "Vector Index Tuning", "Multimodal Vision AI", "Model Evaluation & Benchmarking"],
    highlight: "Next-frontier explorations in agentic orchestration and tool-calling"
  },
  {
    id: "tier-6",
    number: "06",
    title: "PRODUCTION ENGINEERING",
    subtitle: "Deploying resilient, scalable systems into real-world environments",
    status: "FUTURE",
    skills: ["Docker & Containers", "Cloud Infrastructure (GCP / AWS)", "CI/CD Pipelines", "System Design & Caching", "Application Monitoring & Logging"],
    highlight: "Long-term trajectory toward professional software & AI engineering"
  }
];

export const codingProfiles: CodingProfile[] = [
  {
    id: "leetcode",
    platform: "LeetCode",
    subtitle: "DSA & Problem Solving",
    handle: "YOUKNOWMAYANK",
    url: "https://leetcode.com/u/YOUKNOWMAYANK/",
    status: "ACTIVE",
    description: "Data Structures & Algorithms problem-solving practicing Arrays, Two Pointers, Trees, and Dynamic Programming.",
    icon: "code",
    color: "#fbbf24",
    metricsPlaceholder: "DSA Problem-Solving Track"
  },
  {
    id: "codechef",
    platform: "CodeChef",
    subtitle: "Competitive Programming",
    handle: "youknowmayank",
    url: "https://www.codechef.com/users/youknowmayank",
    status: "ACTIVE",
    description: "Competitive programming, rated contests, and division-level algorithmic challenges.",
    icon: "award",
    color: "#a855f7",
    metricsPlaceholder: "Rated Contests & Star Track"
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    subtitle: "Programming Practice & Skills",
    handle: "youknowmayank_in",
    url: "https://www.hackerrank.com/profile/youknowmayank_in",
    status: "ACTIVE",
    description: "Language proficiency badges and problem-solving challenges in C, Java, and SQL.",
    icon: "terminal",
    color: "#10b981",
    metricsPlaceholder: "Language Proficiency Badges"
  },
  {
    id: "geeksforgeeks",
    platform: "GeeksforGeeks",
    subtitle: "DSA & Computer Science Practice",
    handle: "youknowmayank",
    url: "https://www.geeksforgeeks.org/profile/youknowmayank",
    status: "ACTIVE",
    description: "Computer Science fundamentals, core subject practice, and Problem of the Day (POTD).",
    icon: "book",
    color: "#34d399",
    metricsPlaceholder: "POTD & Practice Problems"
  },
  {
    id: "kaggle",
    platform: "Kaggle",
    subtitle: "AI, Machine Learning & Data Science",
    handle: "youknowmayank",
    url: "https://www.kaggle.com/youknowmayank",
    status: "ACTIVE",
    description: "Data science datasets, exploratory ML notebooks, and machine learning experiments.",
    icon: "database",
    color: "#22d3ee",
    metricsPlaceholder: "Notebooks & ML Datasets"
  },
  {
    id: "huggingface",
    platform: "Hugging Face",
    subtitle: "AI Models & Experiments",
    handle: "youknowmayank",
    url: "https://huggingface.co/youknowmayank",
    status: "ACTIVE",
    description: "Open-source AI models, embeddings, spaces, and transformer pipeline explorations.",
    icon: "bot",
    color: "#ffb703",
    metricsPlaceholder: "AI Models & Spaces"
  },
  {
    id: "github",
    platform: "GitHub",
    subtitle: "Open Source & Repositories",
    handle: "youknowmayank",
    url: "https://github.com/youknowmayank",
    status: "ACTIVE",
    description: "Public repositories, full-stack web applications, AI experiments, and active daily commits.",
    icon: "github",
    color: "#38bdf8",
    metricsPlaceholder: "Active Repositories • Commits"
  }
];

export const techConnectionGroups: TechConnectionGroup[] = [
  {
    id: "ai-pipeline",
    title: "AI & Intelligent Applications Pipeline",
    flow: ["AI Fundamentals", "LLMs", "RAG Pipelines", "AI Agents", "Python", "FastAPI", "PostgreSQL", "Git / GitHub", "Cloud Deployment"],
    description: "How modern Generative AI models connect down through Python APIs, databases, and deployment pipelines to deliver real-world software products."
  },
  {
    id: "cs-core",
    title: "Core Computer Science & Software Engineering",
    flow: ["C / Java", "DSA", "Problem Solving", "Object-Oriented Design", "DBMS & OS", "System Architecture", "Scalable Software"],
    description: "How low-level programming concepts in C and Java form the essential foundation for structured software design and algorithmic optimization."
  }
];

export const systemArchitectures: ArchitectureDiagram[] = [
  {
    id: "rag-arch",
    title: "Retrieval-Augmented Generation (RAG) Flow",
    subtitle: "Semantic Document Search & LLM Context Augmentation",
    project: "NexusPDF / SynapseFlow",
    description: "How documents are chunked, vectorized, and retrieved to ground LLM responses with zero hallucination.",
    flow: [
      { step: "User Query", detail: "Visitor asks a question via UI" },
      { step: "Embedding Model", detail: "Query converted to dense vector" },
      { step: "Vector Database (Chroma)", detail: "Cosine similarity top-k search" },
      { step: "Context Assembly", detail: "Relevant chunks injected into prompt" },
      { step: "LLM (Gemini/Claude)", detail: "Synthesizes grounded answer" },
      { step: "Client Streaming", detail: "Real-time token response to user" }
    ]
  },
  {
    id: "web-arch",
    title: "Modern Client-Server Application Architecture",
    subtitle: "Fast, Resilient Full-Stack Web Pipeline",
    project: "Veloce UI / GhostMail",
    description: "Clean separation of concerns from responsive UI components down to database transactions.",
    flow: [
      { step: "React / Next.js UI", detail: "Interactive client state & canvas" },
      { step: "API Gateway", detail: "Routing, CORS, and schema validation" },
      { step: "Backend Service (FastAPI / Node)", detail: "Business logic and async tasks" },
      { step: "Database / Cache (Postgres / Redis)", detail: "Persistent storage and ephemeral TTL" }
    ]
  }
];

export const studentNotes: StudentNote[] = [
  {
    id: "note-1",
    title: "What I Learned From Starting My DSA Journey",
    category: "DSA & Problem Solving",
    readTime: "4 min read",
    summary: "Reflections on building problem intuition in C and Java, understanding Big-O notation, and why consistent daily practice beats cramming.",
    status: "PUBLISHED",
    date: "August 2026",
    content: [
      {
        heading: "01 / Moving Beyond Brute Force",
        body: "When I started solving problems on LeetCode, my initial instinct was always nested loops (O(N²)). The real turning point came when I forced myself to write down time and space complexity before typing a single line of code. Understanding Hash Maps, Two-Pointers, and Sliding Windows completely transformed how I analyze constraints."
      },
      {
        heading: "02 / The Power of Dry Running on Paper",
        body: "Typing code too quickly often leads to endless debugging. Spending 10 minutes tracing edge cases (empty arrays, single elements, duplicates, negative numbers) on a physical notebook with pointer arrows saves hours in runtime errors."
      },
      {
        heading: "03 / Core Mental Models",
        body: "DSA is not about memorizing solutions; it's about pattern recognition. Once you recognize that a problem reduces to finding intervals, monotonic stacks, or prefix sums, the implementation becomes second nature."
      }
    ],
    takeaways: [
      "Always calculate Big-O constraints before writing code",
      "Dry run edge cases on paper first",
      "Consistency of 2 problems daily beats 20 problems on weekends"
    ]
  },
  {
    id: "note-2",
    title: "Understanding Object-Oriented Programming in Java",
    category: "Java & OOP",
    readTime: "5 min read",
    summary: "A practical breakdown of Encapsulation, Inheritance, Polymorphism, and Abstraction through real-world software architecture.",
    status: "PUBLISHED",
    date: "August 2026",
    content: [
      {
        heading: "01 / Why OOP Matters for Large Codebases",
        body: "In procedural code, state is scattered and functions mutate globals unpredictably. Java's strict object-oriented design enforces boundary controls that prevent unintended side effects as systems scale."
      },
      {
        heading: "02 / The Four Pillars in Practice",
        body: "Encapsulation hides internal representation; Abstraction exposes only essential interfaces; Inheritance enables code reuse (though Composition is often preferred); and Polymorphism allows dynamic dispatch at runtime."
      },
      {
        heading: "03 / Stack vs Heap Memory in Java",
        body: "Primitive variables and method call frames live on the Stack (LIFO), whereas all Objects and Class instances are allocated on the Heap and managed by the JVM Garbage Collector. Understanding this distinction is crucial for memory optimization."
      }
    ],
    takeaways: [
      "Favor Composition over deep Inheritance hierarchies",
      "Design against Interfaces rather than concrete implementations",
      "Be mindful of Object lifecycle and JVM garbage collection"
    ]
  },
  {
    id: "note-3",
    title: "Building My First RAG Application with Python",
    category: "AI & Generative AI",
    readTime: "6 min read",
    summary: "Step-by-step walkthrough of parsing PDF documents, generating vector embeddings, and hooking up ChromaDB with an LLM API.",
    status: "PUBLISHED",
    date: "August 2026",
    content: [
      {
        heading: "01 / Why Standard LLMs Need RAG",
        body: "Pretrained LLMs suffer from knowledge cutoffs and hallucinations when asked about private university notes or specialized textbooks. Retrieval-Augmented Generation solves this by searching a curated vector database and injecting verified text directly into the prompt context."
      },
      {
        heading: "02 / The Chunking and Embedding Pipeline",
        body: "Raw PDF text is split into semantic chunks of ~500 tokens with a 50-token overlap to prevent lost context at chunk boundaries. Each chunk is passed to an embedding model (like all-MiniLM-L6-v2) to generate a 384-dimensional dense vector."
      },
      {
        heading: "03 / Cosine Similarity and Context Injection",
        body: "When a user asks a question, the query vector is compared against stored chunks using Cosine Similarity in ChromaDB. The top 3 most relevant passages are concatenated into a strict system prompt: 'Answer ONLY using the provided excerpts'."
      }
    ],
    takeaways: [
      "Chunk size and overlap parameters determine retrieval quality",
      "Vector embeddings convert semantic meaning into geometry",
      "Zero hallucinations when prompts are strictly grounded in retrieved context"
    ]
  },
  {
    id: "note-4",
    title: "How Modern LLM & Agent Applications Actually Work",
    category: "AI Architecture",
    readTime: "5 min read",
    summary: "Demystifying tokenization, temperature parameters, context windows, and structured tool-calling in modern AI agents.",
    status: "PUBLISHED",
    date: "August 2026",
    content: [
      {
        heading: "01 / Tokens and Autoregressive Prediction",
        body: "LLMs don't read words—they predict the next token ID from a vocabulary distribution based on attention weights. Understanding token boundaries helps explain why models struggle with character counts or reverse spelling."
      },
      {
        heading: "02 / The ReAct Framework (Reason ➔ Act ➔ Observe)",
        body: "AI Agents aren't magic; they run in deterministic loops. The LLM decides which tool to call, outputs structured JSON arguments, the Python runtime executes the function (e.g. web search or calculator), and feeds the result back into the prompt."
      },
      {
        heading: "03 / Deterministic Tool Calling with Pydantic",
        body: "By passing JSON Schema definitions into LLM APIs (like Gemini or OpenAI Function Calling), we force the model to respond with typed, validatable structures rather than free-form text."
      }
    ],
    takeaways: [
      "Agents are state machines driven by LLM decision loops",
      "Use JSON Schema/Pydantic for reliable function calling",
      "Keep system prompts modular and test against edge cases"
    ]
  },
  {
    id: "note-5",
    title: "Building Practical AI Projects as a Computer Science Student",
    category: "Student Perspective",
    readTime: "4 min read",
    summary: "Balancing university coursework with self-directed project building, Git version control, and open-source explorations.",
    status: "PUBLISHED",
    date: "August 2026",
    content: [
      {
        heading: "01 / Beyond API Wrappers",
        body: "It's easy to build a 10-line ChatGPT wrapper, but the real engineering learning happens when you add caching (Redis), rate-limiting, vector search, streaming responses (SSE), and clean error boundaries."
      },
      {
        heading: "02 / Time Management Strategy",
        body: "University syllabus gives theoretical rigor (OS, DBMS, CN), while personal projects provide practical intuition. Committing small code improvements daily builds compounding velocity over semesters."
      },
      {
        heading: "03 / Documenting in Public",
        body: "Writing clear READMEs, architecture diagrams, and commit messages forces you to articulate design choices clearly—a skill just as vital as writing the code itself."
      }
    ],
    takeaways: [
      "Focus on architectures that teach systems concepts",
      "Integrate what you learn in class into your personal projects",
      "A great README is the signature of a thoughtful engineer"
    ]
  },
  {
    id: "note-6",
    title: "The Journey from Diploma in CSE to B.Tech at Sharda University",
    category: "Academic Milestones",
    readTime: "5 min read",
    summary: "Transitioning from hands-on diploma foundations at Eshan College of Engineering to advanced engineering curriculum at Sharda University.",
    status: "PUBLISHED",
    date: "August 2026",
    content: [
      {
        heading: "01 / The Diploma Foundation (2021 — 2024)",
        body: "At Eshan College of Engineering, the focus was heavily on foundational coding in C, digital logic, and operating system basics. Building working programs from scratch gave me immense confidence in low-level concepts."
      },
      {
        heading: "02 / Stepping Up to B.Tech (2026 — 2029)",
        body: "Entering Sharda University through Lateral Entry allows me to dive deeper into theoretical computer science—algorithmic complexity, distributed databases, modern software engineering, and AI/ML research."
      },
      {
        heading: "03 / Future Goals and Hackathons",
        body: "My roadmap for the upcoming years is clear: master DSA in Java/C, build autonomous AI prototypes, collaborate in national hackathons, and contribute meaningfully to the developer community."
      }
    ],
    takeaways: [
      "Practical diploma roots provide great debugging intuition",
      "University CSE degree builds mathematical and architectural depth",
      "Long-term dedication turns curiosity into engineering competence"
    ]
  }
];

export const openOpportunities: OpportunityItem[] = [
  {
    title: "Internships & Traineeships",
    description: "Seeking summer/semester internships in Software Development, Full-Stack Web, or AI/ML engineering.",
    icon: "briefcase",
    badge: "OPEN TO"
  },
  {
    title: "Hackathons & Competitions",
    description: "Eager to team up with passionate builders for collegiate, national, and open online hackathons.",
    icon: "award",
    badge: "PARTICIPATING"
  },
  {
    title: "Open Source Collaboration",
    description: "Interested in contributing code, fixing documentation, and building developer tools with the community.",
    icon: "git-pull-request",
    badge: "CONTRIBUTING"
  },
  {
    title: "Student Developer Opportunities",
    description: "Open to student developer programs, technical clubs, study groups, and coding initiatives.",
    icon: "users",
    badge: "AVAILABLE"
  },
  {
    title: "Selected Freelance Work",
    description: "Available for building responsive web prototypes, landing pages, and AI API integrations.",
    icon: "code",
    badge: "SELECTIVE"
  }
];

export const skillDomains: SkillDomain[] = [
  {
    id: "genai",
    title: "Frontier AI Models & Agents",
    icon: "bot",
    description: "Orchestrating state-of-the-art LLMs, multi-agent swarms, RAG memory pipelines, and autonomous reasoning agents.",
    tags: ["Claude 3.5 Sonnet", "ChatGPT (GPT-4o)", "Google Gemini 1.5 Pro", "Antigravity Coding Agents", "DeepSeek", "Llama-3", "LangChain", "RAG & Vector DBs", "Prompt Engineering"]
  },
  {
    id: "google",
    title: "Google AI & Cloud Ecosystem",
    icon: "sparkles",
    description: "Leveraging Google's cutting-edge AI stack, serverless cloud functions, and enterprise APIs.",
    tags: ["Google Gemini API", "Google Vertex AI", "Google Cloud (GCP)", "Google Workspace APIs", "TensorFlow & Keras", "Firebase Realtime DB", "Google Colab Pro"]
  },
  {
    id: "languages",
    title: "Programming Languages",
    icon: "laptop",
    description: "Proficient in multiple languages with deep understanding of paradigms and best practices.",
    tags: ["C", "C++", "Python", "Java", "JavaScript", "TypeScript", "SQL"]
  },
  {
    id: "web",
    title: "Web Development",
    icon: "globe",
    description: "Building responsive, accessible, and performant web applications from front to back.",
    tags: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Node.js", "Tailwind CSS", "FastAPI"]
  },
  {
    id: "aiml",
    title: "AI/ML & Deep Learning",
    icon: "sparkles",
    description: "Engineering neural architectures, multi-agent LLM swarms, and high-speed RAG pipelines.",
    tags: ["PyTorch", "TensorFlow", "LangChain", "FastAPI", "OpenAI", "NLP", "Computer Vision"]
  },
  {
    id: "dsa",
    title: "DSA & Algorithms",
    icon: "binary",
    description: "Strong grasp of data structures, algorithm design, and computational complexity.",
    tags: ["Arrays", "Trees", "Graphs", "DP", "Sorting", "Recursion", "Backtracking"]
  },
  {
    id: "databases",
    title: "Databases & Caching",
    icon: "database",
    description: "Designing and querying relational and non-relational databases efficiently.",
    tags: ["MySQL", "MongoDB", "PostgreSQL", "Firebase", "Redis", "Supabase", "Prisma ORM"]
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    icon: "cloud",
    description: "Architecting scalable cloud-native microservices and continuous deployment pipelines.",
    tags: ["AWS", "GCP", "Vercel", "Docker", "Kubernetes", "CI/CD", "Nginx"]
  },
  {
    id: "devops",
    title: "Tools & DevOps",
    icon: "tools",
    description: "Working with modern development tools and version control for collaborative engineering.",
    tags: ["Git", "GitHub", "Linux", "VS Code", "Postman", "Bash Scripting", "Vite"]
  },
  {
    id: "uiux",
    title: "Creative Computing & UI/UX",
    icon: "palette",
    description: "Interactive 3D shaders, fluid layout design systems, and 60fps kinetic animations.",
    tags: ["Three.js", "WebGL", "Framer Motion", "GSAP", "Figma", "Canvas API", "Shadcn UI"]
  },
  {
    id: "cs",
    title: "CS Fundamentals",
    icon: "brain",
    description: "Solid theoretical foundation that powers better engineering decisions every day.",
    tags: ["Operating Systems", "Computer Networks", "DBMS", "OOP", "System Design", "Distributed Systems"]
  }
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/youknowmayank",
    label: "Explore Repositories",
    handle: "youknowmayank",
    icon: "github",
    description: "Open-source projects, experiments, and source code repositories."
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/youknowmayank/",
    label: "Professional Network",
    handle: "youknowmayank",
    icon: "linkedin",
    description: "Academic updates, technical milestones, and engineering networking."
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/YOUKNOWMAYANK/",
    label: "Visual & Personal",
    handle: "@YOUKNOWMAYANK",
    icon: "instagram",
    description: "Behind the scenes, developer lifestyle, and visual stories."
  }
];
