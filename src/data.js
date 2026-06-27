export const profile = {
  name: "Samay Balar",
  title: "AI Developer & Full-Stack Engineer",
  tagline: "Building intelligent systems that go beyond query answering — into autonomous, trigger-based AI.",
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
      "Building an autonomous AI layer extending the ERP platform toward independent, trigger-based process execution — beyond query answering",
      "Scaling and maintaining the production AI-ERP system handling live company-wide data; managing secure Node.js/Express.js backend APIs",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "LLMs", "Python", "Power BI", "Git"],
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
  {
    title: "Full-Stack Web Application",
    subtitle: "Sep – Oct 2024",
    description:
      "A multi-page React.js frontend with dynamic component rendering and React Router navigation, integrated with a Node.js/Express.js backend and relational SQL database. Implemented RESTful APIs for secure, structured frontend-backend communication.",
    tags: ["React.js", "React Router", "Node.js", "Express.js", "SQL", "JavaScript"],
    badge: "Completed",
    badgeColor: "#6366f1",
    icon: "🌐",
  },
];

export const skills = [
  {
    category: "AI / ML",
    color: "#E07030",
    items: ["LLMs", "RAG", "SQL Agents", "CatBoost", "Prophet", "Deep Learning", "Computer Vision", "NLP", "Machine Learning"],
  },
  {
    category: "Backend & DB",
    color: "#E8944A",
    items: ["Node.js", "Express.js", "ASP.NET", "REST APIs", "MySQL"],
  },
  {
    category: "Frontend",
    color: "#C8D8E4",
    items: ["React.js", "Material UI", "HTML", "CSS", "JavaScript"],
  },
  {
    category: "Data & Analytics",
    color: "#C47A3A",
    items: ["Power BI", "Python", "ML Pipelines", "Forecasting", "Data Visualization"],
  },
  {
    category: "Languages",
    color: "#a78bfa",
    items: ["Python", "Java", "C", "Dart"],
  },
  {
    category: "Tools",
    color: "#D0584A",
    items: ["VS Code", "Postman", "Git & GitHub", "Flutter", "Android Studio"],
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
  { value: "9.03", label: "CGPA", suffix: "/10" },
  { value: "198", label: "Page Thesis", suffix: "pg" },
  { value: "2+", label: "Yrs Experience", suffix: "" },
  { value: "3", label: "Live Modules", suffix: "" },
];
