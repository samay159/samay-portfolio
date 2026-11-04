export const profile = {
  name: "Samay Balar",
  title: "AI Developer & Full-Stack Engineer",
  tagline: "I design, build and ship production systems end to end — from the database to the AI layer to the people who use them every day.",
  email: "samaybalar159@gmail.com",
  phone: "+91 9054640528",
  location: "Vadodara, India",
  linkedin: "https://linkedin.com/in/balar-samay-5718262b3",
  github: "https://github.com/samaybalar",
  initials: "SB",
};

export const experience = [
  {
    role: "Junior AI Developer",
    company: "SolutionOne ERP Private Limited",
    location: "Vadodara",
    period: "May 2026 – Present",
    current: true,
    bullets: [
      "Sole developer of SolutionOne Workspace, an in-house Jira-style work platform that now runs the company's daily support, development, QC and accounts work. Live on DigitalOcean, with 15 production releases so far",
      "Built AI Reporting: staff ask a 400+ table SQL Server ERP questions in plain English and get verified answers. Claude writes the SQL, and three read-only safety layers check it. The first client install is on-premises",
      "Built a native Kotlin + Jetpack Compose Android client for the platform, using the same API and server-side rules as the web app",
      "Work AI-native: I plan each system in small chunks that each end in an acceptance test, build with Claude Code, and verify every chunk before it ships",
    ],
    stack: ["React", "TypeScript", "NestJS", "Node.js", "Python", "FastAPI", "SQL Server", "Claude API", "Docker", "Kotlin"],
  },
  {
    role: "AI Developer Intern",
    company: "SolutionOne ERP Private Limited",
    location: "Vadodara",
    period: "Dec 2025 – Apr 2026",
    current: false,
    bullets: [
      "Built AI-Powered ERP Intelligence System (B.Tech thesis, 198 pages) — three modules: LLM + SQL Agent conversational chatbot replacing the entire manual support workflow, RAG-based FAQ chatbot, Power BI dashboard integration with interactive data visualization",
      "System went live in production — not a prototype. Full lifecycle: architecture → implementation → testing → deployment",
    ],
    stack: ["LLMs", "RAG", "SQL Agents", "Power BI", "Python", "Node.js"],
  },
];

export const projects = [
  {
    title: "SolutionOne Workspace — Work Management Platform",
    subtitle: "Sole developer · Aug 2026 – Present",
    description:
      "An in-house, Jira-style work platform I designed and built end to end. The company runs its daily support, development, QC and accounts work on it: tickets, configurable workflows, worklogs, dashboards and AI-written reports. It holds the team's full history, imported from Atlassian Jira.",
    arch: ["React + MUI", "NestJS API", "Python FastAPI (AI)", "SQL Server"],
    highlights: [
      "Config-driven workflow engine: stages, transitions and versioned workflows are edited on a visual canvas, with no code changes",
      "Role × scope access control (tenant / branch / team / own). Roles are data, not code, and every state or field change writes an audit row",
      "Grounded AI weekly reports: the AI writes the prose, every number comes from the database, and the report is blocked if any figure has moved",
      "Outlook meeting invites, PDF proforma invoices, rule-based process mails and browser push \"knock\" alerts",
      "Runs on DigitalOcean with Docker, nginx and HTTPS. Every release ships with a database backup, a rollback copy and a browser check",
    ],
    metrics: ["150K+ lines TypeScript", "121 SQL migrations", "38 API controllers", "103 test suites"],
    tags: ["React", "TypeScript", "MUI", "NestJS", "FastAPI", "SQL Server", "Docker", "nginx", "Turborepo"],
    badge: "Live in Production",
    badgeColor: "#10b981",
    icon: "🗂️",
    featured: true,
  },
  {
    title: "AI Reporting — ERP Intelligence Platform",
    subtitle: "Claude-powered · First client install on-premises",
    description:
      "Ask an ERP a question in plain English and get a verified answer, with no SQL and no report builder. It turns questions into SQL over a 400+ table SQL Server ERP (sales, purchase, store, finance), runs it read-only, and returns a table with a plain-English summary.",
    arch: ["React", "Node / Express", "FastAPI + Claude", "SQL Server (read-only)"],
    highlights: [
      "AI pipeline: normalise the question → map business terms to tables → route by module workflow graph → inject only the needed schema → Claude writes SQL → validate and retry",
      "Three safety layers: a SELECT-only guard, table allow-list validation, and a database login that cannot write",
      "Zero-AI dashboards: deterministic SQL built from verified metadata, so they are instant, cost nothing and cannot hallucinate",
      "Learns from failures: a failed query is logged and diagnosed by an agent, and once a developer approves, the fix goes into a shared \"brain\" every client uses",
      "Packaged for Windows Server + IIS on-prem installs, with auto-restarting services, after a security review",
    ],
    metrics: ["400+ ERP tables", "3 module workflow graphs", "Read-only by design"],
    tags: ["React", "Node.js", "Express", "Python", "FastAPI", "Claude API", "SQL Server", "IIS"],
    badge: "Client Pilot",
    badgeColor: "#06b6d4",
    icon: "📊",
    featured: true,
  },
  {
    title: "Workspace for Android — Native App",
    subtitle: "Kotlin · Jetpack Compose",
    description:
      "A native Android client for the Workspace platform. Every web feature that makes sense on a phone is ported: work items, create, search, board moves, sub-tasks, links and watchers. It uses the same NestJS API and the same server-side rules.",
    metrics: ["42K+ lines Kotlin", "126 source files"],
    tags: ["Kotlin", "Jetpack Compose", "Android", "REST APIs"],
    badge: "In Testing",
    badgeColor: "#f59e0b",
    icon: "📱",
  },
  {
    title: "AI-Powered ERP Intelligence System",
    subtitle: "B.Tech Thesis · Production System",
    description:
      "A 198-page thesis that became a live production system. Three integrated modules: an LLM + SQL Agent chatbot that replaced the entire manual ERP support workflow, a RAG-based FAQ chatbot, and a Power BI dashboard integration — all deployed at company scale.",
    tags: ["LLMs", "RAG", "SQL Agents", "Power BI", "Python", "Node.js"],
    badge: "Production",
    badgeColor: "#10b981",
    icon: "🤖",
  },
  {
    title: "SplitRide — Android Ride-Sharing App",
    subtitle: "Ongoing · Flutter",
    description:
      "A Flutter-based Android app that connects users heading the same direction for shared, affordable daily commutes — targeting students and working professionals in mid-sized Indian cities. Features ride-posting, smart route-based matching, user profiles, booking flow, and real-time trip coordination.",
    tags: ["Flutter", "Dart", "Android Studio", "REST APIs"],
    badge: "In Progress",
    badgeColor: "#f59e0b",
    icon: "🚗",
  },
];

export const approach = [
  {
    step: "01",
    title: "Understand the real work",
    text: "I study the actual workflow and data before writing code. For Workspace I profiled the company's full Jira export first, then split the build into small chunks.",
  },
  {
    step: "02",
    title: "Every chunk ends in a test",
    text: "Each chunk has an acceptance suite I run myself. A chunk isn't done until it passes, and I never mark one done that I couldn't actually run.",
  },
  {
    step: "03",
    title: "Build with AI, own the design",
    text: "I pair with Claude Code for implementation and stay the architect. The data model, security boundaries and 180+ design decisions are mine, and each one is written down.",
  },
  {
    step: "04",
    title: "Ship safely, then check",
    text: "Back up, release, check it in a real browser, keep a rollback ready. That is how Workspace went through 15 live releases without losing data.",
  },
];

export const skills = [
  {
    category: "AI / ML",
    color: "#E07030",
    items: ["LLMs", "Claude API", "Context Engineering", "NL → SQL", "AI Agents", "RAG", "SQL Agents", "NLP", "Machine Learning", "CatBoost", "Prophet", "Deep Learning", "Computer Vision"],
  },
  {
    category: "Backend & DB",
    color: "#E8944A",
    items: ["Node.js", "NestJS", "Express.js", "Python", "FastAPI", "REST APIs", "WebSockets", "SQL Server", "MySQL", "ASP.NET"],
  },
  {
    category: "Frontend & Mobile",
    color: "#C8D8E4",
    items: ["React.js", "TypeScript", "Material UI", "Vite", "JavaScript", "HTML", "CSS", "Kotlin", "Jetpack Compose", "Flutter"],
  },
  {
    category: "DevOps & Security",
    color: "#a78bfa",
    items: ["Docker", "nginx", "DigitalOcean", "Linux", "IIS", "PM2", "JWT Auth", "RBAC", "Audit Logging"],
  },
  {
    category: "Data & Analytics",
    color: "#C47A3A",
    items: ["Power BI", "Dashboards", "ML Pipelines", "Forecasting", "Data Visualization"],
  },
  {
    category: "Languages & Tools",
    color: "#D0584A",
    items: ["Python", "TypeScript", "JavaScript", "Kotlin", "Java", "C", "Dart", "Claude Code", "Git & GitHub", "VS Code", "Postman", "Android Studio"],
  },
];

export const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    specialization: "Specialization: Information Technology",
    institution: "ITM SLS Baroda University",
    location: "Vadodara (UGC Recognized)",
    period: "2022 – 2026",
    grade: "CGPA: 9.03 / 10",
    note: "Zero backlogs, all 8 semesters",
    icon: "🎓",
  },
  {
    degree: "Class XII & X — CBSE",
    specialization: "",
    institution: "Jawahar Navodaya Vidyalaya",
    location: "Borkhadi, Tapi",
    period: "2018 – 2022",
    grade: "XII: 75% · X: 75%",
    note: "",
    icon: "🏫",
  },
];

export const certifications = [
  {
    title: "Foundations: Data, Data, Everywhere",
    issuer: "Google · Coursera",
    date: "Feb 2025",
    icon: "📊",
  },
  {
    title: "ChatGPT + Excel: AI-Enhanced Data Analysis & Insight",
    issuer: "Vanderbilt University · Coursera",
    date: "Feb 2025",
    icon: "🤖",
  },
];

export const leadership = [
  {
    title: "Main Coordinator",
    description: "HP Omen Arcade On-Campus Event",
    date: "Sep 2024",
    icon: "🎮",
  },
  {
    title: "Regional Level Representative",
    description: "Volleyball & Chess — JNV Borkhadi",
    date: "2019–2020",
    icon: "🏆",
  },
];

export const stats = [
  { value: "190", label: "Lines of Code", suffix: "K+" },
  { value: "15", label: "Live Releases", suffix: "" },
  { value: "103", label: "Test Suites", suffix: "" },
  { value: "9.03", label: "CGPA", suffix: "/10" },
];
