export type ProjectCategory =
  | "Web App"
  | "Web & Mobile App"
  | "AI / ML"
  | "Quantum / Research"
  | "Business Tool"
  | "PWA"
  | "Game"
  | "Early Work"

export type Project = {
  title: string
  /** One-line headline a non-technical reader instantly understands. */
  tagline: string
  /** Plain-English explanation of the business value. */
  plainDescription: string
  /** Deeper, technical description for developers and engineers. */
  technicalDescription: string
  technologies: string[]
  category: ProjectCategory
  liveUrl?: string
  githubUrl?: string
  playStoreUrl?: string
  /** Optional concrete outcome (e.g., "650+ active users"). */
  impact?: string
  featured?: boolean
}

export type Package = {
  title: string
  description: string
  category: "REST API" | "Python Library"
  githubUrl: string
  liveUrl?: string
  pypiUrl?: string
}

/**
 * Hoisted so other fields (metrics, etc.) can read `projects.length` and
 * `packages.length` without duplicating counts.
 */
const projects: Project[] = [
  {
    title: "6G Quantum Network Optimization Platform",
    tagline:
      "Decoupled React & FastAPI architecture executing quantum algorithms for 6G network optimization.",
    plainDescription:
      "Built in collaboration with Orange Labs (France), this tool allows telecommunications researchers and engineers to solve complex 6G Radio Access Network (RAN) optimization challenges without needing deep quantum physics expertise. It abstracts complicated formulation into an intuitive interface.",
    technicalDescription:
      "A modular, decoupled architecture pairing a React frontend (representing RAN optimization problem spaces) with a FastAPI backend. Problem formulations and quantum algorithms communicate through a Quadratic Unconstrained Binary Optimization (QUBO) mathematical bridge, allowing arbitrary problem frontends and quantum backends (QAOA, VQE, Simulated Annealing via Qiskit) to be attached, swapped, and benchmarked independently.",
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "Qiskit",
      "QUBO",
      "QAOA",
      "VQE",
      "Quantum Computing",
      "Docker",
    ],
    category: "Quantum / Research",
    impact: "Built for Orange Labs (France) for 6G RAN research",
    featured: true,
  },
  {
    title: "Enterprise Odoo ERP & Custom Modules",
    tagline:
      "Custom Odoo addons, automated business workflows, and modern reactive UIs with Odoo OWL.",
    plainDescription:
      "Developed custom ERP modules and automated operational workflows during an engineering internship, helping companies transition their daily operations, inventory, and billing onto streamlined digital systems.",
    technicalDescription:
      "Engineered custom Odoo addons using Python and PostgreSQL with modern reactive frontend components built using Odoo OWL (Open Wood Library). Managed development, staging, and deployment pipelines on Odoo.sh, creating tailored business models, automated reports, and role-based access workflows for live production environments.",
    technologies: [
      "Python",
      "Odoo",
      "Odoo OWL",
      "Odoo.sh",
      "PostgreSQL",
      "ERP Architecture",
      "XML",
      "JavaScript",
    ],
    category: "Business Tool",
    impact: "Streamlined live daily workflows for real companies",
    featured: true,
  },
  {
    title: "Loyalty Program Platform",
    tagline:
      "Turned a car-services chain's paper loyalty cards into a bilingual app used by 650+ customers.",
    plainDescription:
      "A full-stack loyalty app for a multi-branch car-services company in Egypt. Customers earn and redeem points by scanning a QR code on their phone — works in both Arabic and English, and installs like a real app (PWA).",
    technicalDescription:
      "Django REST Framework backend with a React 19 PWA frontend. Short-lived, QR-scoped redemption codes, automated invoice imports into PostgreSQL, JWT-based auth, full i18n (Arabic / English), and Playwright end-to-end test coverage. Containerized with Docker.",
    technologies: [
      "Django REST Framework",
      "React 19",
      "Tailwind CSS",
      "PostgreSQL",
      "Docker",
      "JWT Authentication",
      "PWA",
      "Playwright",
    ],
    category: "Business Tool",
    liveUrl: "https://loyalty.7-cylinders.com/",
    impact: "650+ active users across multiple branches",
    featured: true,
  },
  {
    title: "Imhotep Financial Manager",
    tagline: "A personal-finance app that actually shows you where the money went.",
    plainDescription:
      "A full-stack finance manager with an Android app, iOS-like web UI, smart category suggestions, and automated recurring transactions. Built so that anyone, not just accountants, can understand their money.",
    technicalDescription:
      "A powerful ecosystem featuring a Domain-Driven Design Django backend, React web frontend, and React Native mobile app. Includes PostgreSQL storage, Dockerized deploys, automated scheduled transactions, and native-like routing for Apple users.",
    technologies: ["Django", "React", "React Native", "Tailwind CSS", "PostgreSQL", "Docker"],
    category: "Web & Mobile App",
    liveUrl: "https://finance.imhotep-tech.com/",
    githubUrl: "https://github.com/Imhotep-Tech/imhotep_finance",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.imhoteptech.imhotep_finance",
    featured: true,
  },
  {
    title: "Imhotep FrancoArab",
    tagline:
      "Write real Arabic on macOS without an Arabic keyboard — or laptop stickers.",
    plainDescription:
      "A free, open-source, 100% offline macOS menu bar utility that lets you type Arabic anywhere using a standard English keyboard via Franco-Arab (Arabizi) transliteration. Toggle it with a single shortcut, pick live Arabic suggestions right under your cursor, and automatically preserve English words, URLs, and code.",
    technicalDescription:
      "Native Swift/AppKit macOS 13+ menu bar app statically linked to a sub-2ms Rust transliteration core (imhotep-core) via C ABI. Combines K-best phonetic beam search with macOS's offline NSSpellChecker Arabic dictionary, a listen-only event tap running off the callback thread, Accessibility API cursor-anchored HUD tracking, and local per-user candidate frequency learning.",
    technologies: [
      "Rust",
      "Swift",
      "AppKit",
      "macOS",
      "C ABI",
      "Next.js",
      "Open Source",
    ],
    category: "Web App",
    liveUrl: "https://imhotep-francoarab.vercel.app/",
    githubUrl: "https://github.com/Imhotep-Tech/ImhotepFrancoArab",
    impact: "Sub-2ms 100% offline Rust engine on macOS 13+",
    featured: true,
  },
  {
    title: "ImhotepOpenBoard",
    tagline:
      "An offline-first project and daily planner for Mac, Android, and Web with encrypted GitHub sync.",
    plainDescription:
      "An open-source, local-first project and daily task manager built on OpenBoard and extended for Mac, Android, and Web. Organizes work into dedicated Kanban and List spaces alongside a personal Today ('My Day') list, live Markdown notes, and private end-to-end encrypted sync through your own GitHub repository — with zero accounts or hosted servers.",
    technicalDescription:
      "Shared Rust core and 3-way field-level merge engine powering a SwiftUI macOS app (SQLite), a Kotlin/Jetpack Compose Android app bridged via UniFFI (Android Keystore + WorkManager), and a React/TypeScript/WASM offline-first Web PWA (IndexedDB). Features zero-backend client-side E2EE sync (PBKDF2-HMAC-SHA256 + AES-256-GCM) over a private GitHub repo, plus a built-in CLI and MCP server for AI agents.",
    technologies: [
      "Rust",
      "SwiftUI",
      "Kotlin",
      "Jetpack Compose",
      "React",
      "TypeScript",
      "WASM",
      "MCP",
      "SQLite",
    ],
    category: "Web & Mobile App",
    liveUrl: "https://imhotep-openboard.vercel.app/",
    githubUrl: "https://github.com/Imhotep-Tech/ImhotepOpenBoard",
    impact: "4.4 MB Mac app • E2EE sync across Mac, Android & Web",
    featured: true,
  },
  {
    title: "Internal RPA & Workflow Automation",
    tagline:
      "AI-accelerated Python automations connecting Google Sheets, legacy .NET 4 ERP, and API-less web platforms.",
    plainDescription:
      "Built targeted Python automations using AI-assisted engineering to eliminate repetitive human data entry. Streamlined operational workflows by syncing Google Sheets directly with a legacy .NET 4 ERP system and utilizing Playwright to automate critical tasks across internal platforms that lacked available API endpoints.",
    technicalDescription:
      "Engineered Python RPA (Robotic Process Automation) scripts leveraging Playwright for headless browser automation across API-less web portals. Integrated the Google Sheets API with custom automation routines to feed validated records directly into a legacy .NET 4 ERP system, eliminating data entry discrepancies, duplicate entries, and manual errors.",
    technologies: [
      "Python",
      "Playwright",
      "Google Sheets API",
      ".NET 4 ERP",
      "RPA Automation",
      "AI-Assisted Coding",
      "Headless Browsing",
      "Workflow Automation",
    ],
    category: "Business Tool",
    impact: "Eliminated manual entry errors and automated platforms without native APIs",
  },
  {
    title: "Pharaohfolio",
    tagline: "The fastest way to put an AI-generated portfolio online.",
    plainDescription:
      "Paste code from ChatGPT, Claude, or any AI — get a live, shareable portfolio link in seconds, inside a safe sandboxed environment.",
    technicalDescription:
      "Django + React hosting layer with Monaco Editor, sandboxed rendering, user accounts, and PostgreSQL persistence. Docker-based deployment for isolation.",
    technologies: [
      "Django",
      "React",
      "Tailwind CSS",
      "PostgreSQL",
      "Docker",
      "Monaco Editor",
    ],
    category: "Web App",
    liveUrl: "https://pharaohfolio.vercel.app/",
    githubUrl: "https://github.com/Imhotep-Tech/Pharaohfolio",
  },
  {
    title: "ImhotepChef",
    tagline: "Tell it what's in your fridge — it writes the recipe.",
    plainDescription:
      "An AI culinary companion that turns the ingredients you already have into a step-by-step meal, to cut food waste and save time.",
    technicalDescription:
      "Django + React app integrating Google Gemini for structured recipe generation, PostgreSQL persistence, and Docker-based deployment. Prompts are tuned for reliability and dietary constraints.",
    technologies: ["Django", "React", "Google Gemini AI", "PostgreSQL", "Docker"],
    category: "AI / ML",
    liveUrl: "https://imhotep-chef.vercel.app/",
    githubUrl: "https://github.com/Imhotep-Tech/ImhotepChef",
  },
  {
    title: "Imhotep Smart Clinic",
    tagline: "Moves a clinic from paper to a phone-installable app.",
    plainDescription:
      "A medical practice management system with digital patient records, appointment scheduling, and printable prescriptions — installs like a native app on any device.",
    technicalDescription:
      "Django + Tailwind monolith with PostgreSQL, role-based access, PDF prescription rendering, and full PWA install support.",
    technologies: ["Django", "Tailwind CSS", "PostgreSQL", "PWA"],
    category: "Business Tool",
    liveUrl: "https://imhotepsmartclinic.pythonanywhere.com/",
    githubUrl: "https://github.com/Imhotep-Tech/imhotep_smart_clinic",
  },
  {
    title: "Tic Tac Toe AI",
    tagline: "A Tic-Tac-Toe you cannot beat — and it proves why.",
    plainDescription:
      "A classic game with an unbeatable AI opponent, paired with a short explanation of how it 'thinks' ahead every move.",
    technicalDescription:
      "Flask backend computing optimal moves with the minimax algorithm, served to a lightweight vanilla-JS frontend with smooth animations and fair game-theory analysis.",
    technologies: ["Flask", "JavaScript", "Minimax AI", "Game Theory"],
    category: "Game",
    liveUrl: "https://xo-taupe-two.vercel.app/",
    githubUrl: "https://github.com/Kbassem10/XO",
  },
  {
    title: "Imhotep Currency Converter",
    tagline: "Daily-updated exchange rates, no ads, no limits.",
    plainDescription:
      "A fast currency converter powered by my own rates API — no rate limits, no tracking, no paywalls.",
    technicalDescription:
      "React frontend consuming a custom REST API I wrote and host, with a scheduled job that refreshes rates daily.",
    technologies: ["React", "Custom API", "Real-time Rates"],
    category: "Web App",
    liveUrl: "https://imhotepcc.vercel.app/",
    githubUrl: "https://github.com/Imhotep-Tech/ImhotepCurrency",
  },
  {
    title: "Imhotep Tasks",
    tagline: "The same to-do list on your phone, browser, and desktop.",
    plainDescription:
      "A cross-platform todo app that installs on any device — phone, browser, or desktop — and keeps everything in sync.",
    technicalDescription:
      "Django backend deployed as both a PWA and an Electron desktop shell with a unified responsive UI.",
    technologies: ["Django", "PWA", "Electron"],
    category: "PWA",
    liveUrl: "https://imhotep-tasks.vercel.app/",
    githubUrl: "https://github.com/Imhotep-Tech/imhotep_tasks",
  },
  {
    title: "Imhotep Skills",
    tagline: "An AI coach that builds your study plan.",
    plainDescription:
      "Tell it what you want to learn — it designs a personalized roadmap, tracks progress, and adjusts as you go.",
    technicalDescription:
      "Flask application combining LLM-powered planning with progress tracking and persistence.",
    technologies: ["Flask", "AI", "Learning"],
    category: "AI / ML",
    liveUrl: "https://imhotepskills.pythonanywhere.com/",
  },
  {
    title: "The First Program",
    tagline: "Where it started — a clinic app written to solve a real problem.",
    plainDescription:
      "My first real-world Flask project: a small clinic system to manage patients and doctor operations. Kept live as a reminder of the path.",
    technicalDescription:
      "Early Flask monolith with server-rendered templates and SQL persistence. Retained as a historical artifact.",
    technologies: ["Flask", "Clinic"],
    category: "Early Work",
    liveUrl: "https://kbassem.pythonanywhere.com/login",
  },
]

const packages: Package[] = [
  {
    title: "Imhotep Exchange Rates API",
    description:
      "A free-to-use currency conversion REST API with unlimited requests and daily updates. Powers Imhotep Currency Converter and is open for anyone else to use.",
    category: "REST API",
    githubUrl: "https://github.com/Imhotep-Tech/imhotep_currency_rates_api",
    liveUrl: "https://imhotepexchangeratesapi.pythonanywhere.com/",
  },
  {
    title: "Imhotep Files Flask",
    description:
      "A Python library that makes file upload and deletion in Flask apps a one-liner instead of a chore.",
    category: "Python Library",
    githubUrl: "https://github.com/Imhotep-Tech/imhotep_files_flask",
    pypiUrl: "https://pypi.org/project/imhotep-files-flask/",
  },
  {
    title: "Imhotep Mail",
    description:
      "A tiny Python library for sending configured emails with minimal setup — write three lines, send the email.",
    category: "Python Library",
    githubUrl: "https://github.com/Imhotep-Tech/imhotep_mail",
    pypiUrl: "https://pypi.org/project/imhotep-mail/",
  },
]

export const portfolioData = {
  personalInfo: {
    name: "Karim Bassem Joseph",
    firstName: "Karim",
    shortName: "KB",
    role: "Software Developer",
    title: "Software Developer • Founder of Imhotep Tech",
    tagline: "I build things people actually use.",
    bio: "CS student at Nile University, founder of Imhotep Tech. I design and build full-stack web apps — from database to pixels — and I care about shipping things people actually use.",
    location: "Cairo, Egypt",
    timezone: "Africa/Cairo",
    email: "k.bassem@imhotep-tech.com",
    resumeUrl: undefined as string | undefined,
    availableForWork: true,
  },

  /** Used by the animated hero word rotator. */
  roles: [
    "Software Developer",
    "Full-Stack Engineer",
    "Python Developer",
    "Founder of Imhotep Tech",
    "Computer Science Student",
  ],
  /** Displayed as animated counters in the metrics band. */
  metrics: [
    {
      label: "Shipped projects",
      /** Auto-counts from the projects list — always in sync with the data. */
      value: projects.length,
      suffix: "+",
    },
    {
      label: "Published libraries",
      /** Auto-counts from the packages list below — always in sync. */
      value: packages.length,
      suffix: "",
    },
    {
      label: "Years coding",
      /** Auto-updates every year: counts from 2023 (first line of code). */
      value: Math.max(1, new Date().getFullYear() - 2023),
      suffix: "+",
    },
  ],
  imhotepTech: {
    name: "Imhotep Tech",
    url: "https://www.imhotep-tech.com/",
    tagline: "Custom software, APIs, and open-source tools.",
    description:
      "My software studio — I build custom web apps, APIs, and open-source tools here.",
    highlights: [
      "Web apps & PWAs",
      "APIs & automation",
      "Open-source libraries",
      "End-to-end delivery",
    ],
  },
  socialLinks: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/karimbassem" },
    { name: "GitHub", url: "https://github.com/kbassem10" },
    { name: "Twitter", url: "https://x.com/kbassem10" },
  ],
  /** Grouped by capability — makes the skill set legible to non-developers. */
  skillGroups: [
    {
      id: "frontend",
      title: "Frontend",
      blurb: "What the user sees and touches.",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "HTML / CSS",
        "PWA",
      ],
    },
    {
      id: "backend",
      title: "Backend & APIs",
      blurb: "How the app thinks and remembers.",
      items: [
        "Python",
        "Django",
        "Django REST Framework",
        "FastAPI",
        "Flask",
        "Odoo & ERP",
        "REST APIs",
        "JWT Auth",
      ],
    },
    {
      id: "data",
      title: "Data & Infra",
      blurb: "Where data lives and how it ships.",
      items: ["PostgreSQL", "SQLite3", "Docker", "Vercel", "Git / GitHub"],
    },
    {
      id: "fundamentals",
      title: "Fundamentals",
      blurb: "The engineering bedrock.",
      items: ["Data Structures", "Algorithms", "C / C++", "Testing", "Playwright"],
    },
  ],
  projects,
  packages,
  education: {
    school: "Nile University",
    program: "B.Sc. Computer Science",
    location: "Cairo, Egypt",
  },
}

export type PortfolioData = typeof portfolioData
