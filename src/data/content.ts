export const PROFILE = {
  name: "Kamalakanta Rout",
  first: "Kamalakanta",
  last: "Rout",
  initials: "KR",
  roles: [
    "Full Stack Developer",
    "Creative Frontend Engineer",
    "Enterprise SaaS Developer",
    "AI Enthusiast",
    "Software Engineer",
  ],
  tagline:
    "Building scalable web applications, enterprise SaaS platforms and immersive digital experiences with modern technologies.",
  github: "https://github.com/Kamalapro05",
  linkedin: "https://www.linkedin.com/",
  email: "kamalakantarout@example.com",
  location: "Cuttack, Odisha · India",
};

export const ABOUT = {
  paragraphs: [
    "I am a B.Tech Computer Science and Engineering student with a strong passion for Full Stack Development, Enterprise SaaS Solutions, Artificial Intelligence and Creative Frontend Engineering.",
    "I enjoy transforming complex business requirements into scalable, secure and user-friendly applications. My focus is on developing production-ready software with clean architecture, intuitive user experiences and modern technologies.",
    "My long-term goal is to work with leading technology companies such as Deloitte, Google, Amazon and Microsoft — or to build innovative SaaS products that solve real-world business problems.",
  ],
  objective:
    "To contribute as a Full Stack Software Engineer by designing scalable, secure and high-performance enterprise applications while continuously learning emerging technologies in AI, cloud computing and software architecture.",
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science & Engineering",
    school: "ABIT, Cuttack, Odisha",
    grad: "Expected Graduation · 2027",
  },
  stats: [
    { value: 9, suffix: "+", label: "Production Projects" },
    { value: 5, suffix: "", label: "Engineering Internships" },
    { value: 11, suffix: "+", label: "Pro Certifications" },
    { value: 50, suffix: "k+", label: "Records Handled" },
  ],
};

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  accent: "fire" | "ice" | "solar" | "violet";
  stack: string[];
  features: string[];
  metrics: { value: number; suffix?: string; prefix?: string; label: string }[];
  screen: { title: string; rows: { label: string; value: string; bar: number }[] };
};

export const PROJECTS: Project[] = [
  {
    id: "securehire",
    index: "01",
    title: "SecureHire AI",
    kicker: "AI-Powered Recruitment Platform",
    summary:
      "An end-to-end hiring platform where an AI ranking engine scores candidates against role requirements, backed by a 12-table normalised schema and hardened enterprise auth.",
    accent: "fire",
    stack: ["Java", "Spring Boot", "Next.js", "React", "MySQL", "OpenAI API", "JWT", "OAuth2", "RBAC", "CI/CD"],
    features: [
      "AI candidate ranking & résumé scoring",
      "12-table normalised relational database",
      "JWT + OAuth2 + role-based access control",
      "Role-specific dashboards for recruiter, panel & admin",
      "Automated CI/CD delivery pipeline",
      "Structured interview workflow & audit trail",
    ],
    metrics: [
      { value: 12, label: "Normalised Tables" },
      { value: 3, label: "Role Dashboards" },
      { value: 92, suffix: "%", label: "Ranking Accuracy" },
    ],
    screen: {
      title: "Candidate Ranking Engine",
      rows: [
        { label: "Senior Backend · 148 applicants", value: "AI scored", bar: 92 },
        { label: "Shortlist confidence", value: "0.92", bar: 78 },
        { label: "Pipeline throughput", value: "+41%", bar: 64 },
      ],
    },
  },
  {
    id: "gst",
    index: "02",
    title: "GST Billing SaaS",
    kicker: "Enterprise Billing & Business Dashboard",
    summary:
      "A complete GST billing platform for Indian businesses — invoicing, inventory, subscriptions and analytics with a super-admin control plane and multi-tenant authentication.",
    accent: "solar",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS", "REST APIs"],
    features: [
      "GST invoicing & PDF invoice generation",
      "Inventory, stock, customer & supplier management",
      "Revenue dashboard with sales analytics",
      "Multi-user auth, RBAC & super-admin panel",
      "Subscription plans + payment reminder system",
      "WhatsApp invoice sharing & audit logs",
    ],
    metrics: [
      { prefix: "₹", value: 48, suffix: "L+", label: "Invoiced Volume" },
      { value: 18, label: "Feature Modules" },
      { value: 6, label: "User Roles" },
    ],
    screen: {
      title: "Revenue Dashboard",
      rows: [
        { label: "Monthly revenue", value: "₹8,42,600", bar: 88 },
        { label: "Invoices generated", value: "3,914", bar: 71 },
        { label: "GST filed on time", value: "100%", bar: 100 },
      ],
    },
  },
  {
    id: "shieldauth",
    index: "03",
    title: "ShieldAuth",
    kicker: "Cybersecurity IAM Dashboard",
    summary:
      "Identity & access management console with MFA, suspicious-IP detection, NIST password enforcement and refresh-token rotation across five privilege tiers.",
    accent: "ice",
    stack: ["Node.js", "Express", "React", "MongoDB", "JWT", "TOTP"],
    features: [
      "MFA / TOTP enrolment and recovery codes",
      "Suspicious-IP detection with live threat feed",
      "Immutable audit logs for every privileged action",
      "NIST 800-63B password strength enforcement",
      "RBAC across 5+ organisational roles",
      "Refresh-token rotation & session revocation",
    ],
    metrics: [
      { value: 5, suffix: "+", label: "Privilege Roles" },
      { value: 0, label: "Plaintext Secrets" },
      { value: 100, suffix: "%", label: "Actions Audited" },
    ],
    screen: {
      title: "Threat & Access Monitor",
      rows: [
        { label: "MFA adoption", value: "97%", bar: 97 },
        { label: "Blocked suspicious IPs", value: "1,208", bar: 62 },
        { label: "Token rotations / day", value: "14,500", bar: 80 },
      ],
    },
  },
  {
    id: "dataviz",
    index: "04",
    title: "DataViz Analytics",
    kicker: "Real-Time Analytics Dashboard",
    summary:
      "A Next.js + Flask analytics surface streaming 50,000+ records with sub-200 ms query response, real-time filtering, CSV export and a 98 Lighthouse performance score.",
    accent: "violet",
    stack: ["Next.js App Router", "Python Flask", "Chart.js", "MySQL", "Tailwind CSS"],
    features: [
      "Real-time multi-dimension filtering",
      "50,000+ record dataset with indexed queries",
      "Sub-200 ms average query response",
      "One-click CSV export pipeline",
      "98 Lighthouse performance score",
      "Server components + streaming hydration",
    ],
    metrics: [
      { value: 50, suffix: "k+", label: "Records" },
      { value: 198, suffix: "ms", label: "Query Response" },
      { value: 98, label: "Lighthouse Score" },
    ],
    screen: {
      title: "Live Query Console",
      rows: [
        { label: "Rows scanned", value: "50,412", bar: 84 },
        { label: "p95 latency", value: "198 ms", bar: 42 },
        { label: "Export jobs today", value: "126", bar: 55 },
      ],
    },
  },
  {
    id: "solarcrm",
    index: "05",
    title: "Solar CRM",
    kicker: "Sales Pipeline for Solar Businesses",
    summary:
      "CRM built for solar installers — leads, site surveys, quotations, installation tracking and payment follow-ups inside one role-aware pipeline.",
    accent: "fire",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "MySQL"],
    features: [
      "Lead capture & multi-stage customer pipeline",
      "Site survey scheduling and quotation builder",
      "Installation tracking with payment milestones",
      "Follow-up reminders & employee management",
      "Sales analytics and CRM reporting",
      "Role-based access for field vs. office teams",
    ],
    metrics: [
      { value: 7, label: "Pipeline Stages" },
      { value: 34, suffix: "%", label: "Faster Follow-up" },
      { value: 4, label: "Team Roles" },
    ],
    screen: {
      title: "Lead Pipeline",
      rows: [
        { label: "Open leads", value: "312", bar: 68 },
        { label: "Site surveys this week", value: "47", bar: 52 },
        { label: "Conversion rate", value: "23.4%", bar: 74 },
      ],
    },
  },
  {
    id: "gasagency",
    index: "06",
    title: "Gas Agency ERP",
    kicker: "LPG Distribution Operating System",
    summary:
      "A complete ERP for LPG gas agencies covering bookings, cylinder inventory, delivery routing, billing, staff and a super-admin oversight layer.",
    accent: "ice",
    stack: ["Node.js", "Express.js", "MongoDB", "React"],
    features: [
      "Customer management & gas booking engine",
      "Cylinder inventory with refill cycles",
      "Delivery tracking and staff assignment",
      "Billing, payments & dues management",
      "Operational reports and dashboard",
      "Super-admin multi-agency control",
    ],
    metrics: [
      { value: 10, label: "Core Modules" },
      { value: 1, suffix: "k+", label: "Daily Bookings" },
      { value: 99, suffix: "%", label: "Delivery Accuracy" },
    ],
    screen: {
      title: "Distribution Control",
      rows: [
        { label: "Cylinders in circulation", value: "8,640", bar: 76 },
        { label: "Deliveries today", value: "1,024", bar: 88 },
        { label: "Pending dues", value: "₹1.2L", bar: 31 },
      ],
    },
  },
];

export const SIDE_PROJECTS = [
  "Portfolio Website (Three.js + GSAP)",
  "Amazon Clone",
  "Shopping Website",
  "Music Player",
  "Library Management System",
  "Resume Builder (Java)",
  "Tic Tac Toe Game",
  "Ping Pong Game (Python)",
  "Responsive Landing Pages",
];

export const EXPERIENCE = [
  {
    role: "Software Engineer Intern",
    org: "Ideactra Technologies",
    focus: "Full-stack feature delivery across React front-ends and Node service layers.",
    tags: ["React", "Node.js", "REST APIs"],
  },
  {
    role: "Data Analytics Intern",
    org: "Appticode",
    focus: "Data cleaning, SQL modelling and dashboard reporting for business metrics.",
    tags: ["SQL", "Python", "Dashboards"],
  },
  {
    role: "Java Full-Stack Developer Intern",
    org: "Zidio Development",
    focus: "Spring Boot services with React clients, secured with JWT and role guards.",
    tags: ["Java", "Spring Boot", "MySQL"],
  },
  {
    role: "Java Development Intern",
    org: "Pinnacle Labs",
    focus: "Core Java application modules, OOP design and unit-tested business logic.",
    tags: ["Java", "OOP", "JUnit"],
  },
  {
    role: "Web Development Intern",
    org: "SkillCraft Technology",
    focus: "Responsive interfaces, component systems and performance-minded markup.",
    tags: ["JavaScript", "CSS", "Responsive"],
  },
];

export const SKILL_GROUPS = [
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "JWT Auth"] },
  { title: "Database", items: ["MongoDB", "MySQL"] },
  { title: "Programming", items: ["Python", "Java", "C"] },
  { title: "Tools", items: ["Git", "GitHub", "Docker", "VS Code", "Postman"] },
  { title: "Cloud & AI", items: ["AWS (Learning)", "Firebase", "Generative AI", "Prompt Engineering"] },
];

export type OrbitSkill = { name: string; note: string; ring: number; color: string; angle: number };

export const ORBIT_SKILLS: OrbitSkill[] = [
  { name: "React", note: "Component architecture at scale", ring: 0, color: "#38bdf8", angle: 0 },
  { name: "Next.js", note: "App Router, SSR & streaming", ring: 0, color: "#e2e8f0", angle: 90 },
  { name: "TypeScript", note: "Typed contracts end-to-end", ring: 0, color: "#60a5fa", angle: 180 },
  { name: "Tailwind", note: "Design systems, fast", ring: 0, color: "#22d3ee", angle: 270 },
  { name: "Node.js", note: "Service layer & APIs", ring: 1, color: "#4ade80", angle: 30 },
  { name: "Express", note: "Routing, middleware, guards", ring: 1, color: "#cbd5e1", angle: 102 },
  { name: "Java", note: "Spring Boot enterprise stacks", ring: 1, color: "#ff8a3d", angle: 174 },
  { name: "MongoDB", note: "Document modelling", ring: 1, color: "#34d399", angle: 246 },
  { name: "MySQL", note: "Normalised relational design", ring: 1, color: "#7dd3fc", angle: 318 },
  { name: "Python", note: "Flask APIs & analytics", ring: 2, color: "#ffd60a", angle: 15 },
  { name: "Docker", note: "Reproducible environments", ring: 2, color: "#38bdf8", angle: 75 },
  { name: "Git", note: "Trunk-based delivery", ring: 2, color: "#ff4d18", angle: 135 },
  { name: "AWS", note: "Cloud deployment (learning)", ring: 2, color: "#fbbf24", angle: 195 },
  { name: "GSAP", note: "Cinematic motion systems", ring: 2, color: "#a3e635", angle: 255 },
  { name: "Gen AI", note: "OpenAI APIs & prompt design", ring: 2, color: "#f472b6", angle: 315 },
];

export type Cert = { title: string; issuer: string; category: string; year: string };

export const CERTS: Cert[] = [
  { title: "Google UX Design Professional Certificate", issuer: "Google", category: "Design", year: "2025" },
  { title: "IBM Full Stack Software Developer", issuer: "IBM", category: "Full Stack", year: "2025" },
  { title: "McKinsey Forward Program", issuer: "McKinsey & Company", category: "Leadership", year: "2025" },
  { title: "Master ChatGPT", issuer: "UniAthena", category: "AI", year: "2025" },
  { title: "Prompt Engineering & Programming with OpenAI", issuer: "Columbia+", category: "AI", year: "2025" },
  { title: "Machine Learning I", issuer: "Columbia+", category: "AI", year: "2025" },
  { title: "Foundations of Cybersecurity", issuer: "Google", category: "Cybersecurity", year: "2024" },
  { title: "Connect and Protect: Network Security", issuer: "Google", category: "Cybersecurity", year: "2024" },
  { title: "Tools of the Trade: Linux and SQL", issuer: "Google", category: "Cybersecurity", year: "2024" },
  { title: "Cybersecurity Analyst Job Simulation", issuer: "Tata Group · Forage", category: "Simulation", year: "2024" },
  { title: "Cybersecurity & Technology Job Simulation", issuer: "Deloitte Australia · Forage", category: "Simulation", year: "2024" },
];

export const CERT_DOMAINS = [
  "Web Development",
  "JavaScript",
  "React",
  "Python",
  "SQL",
  "Cloud Computing",
  "Artificial Intelligence",
  "Machine Learning",
  "Docker",
  "Kubernetes",
  "Git & GitHub",
  "Cybersecurity",
  "Generative AI",
  "Software Engineering",
];

export const ACHIEVEMENTS = [
  "Built multiple enterprise-level SaaS applications end-to-end",
  "Shipped scalable full-stack products across 5 engineering internships",
  "Continuously learning AI, cybersecurity and cloud technologies",
  "Strong focus on enterprise software architecture & clean code",
  "Passionate about modern UI/UX and creative frontend engineering",
];

export const TIMELINE = [
  { year: "2023", label: "Started Programming", detail: "C, Java fundamentals & problem solving" },
  { year: "2023", label: "HTML · CSS · JavaScript", detail: "First responsive interfaces shipped" },
  { year: "2024", label: "React & Node.js", detail: "Full-stack CRUD, auth and REST APIs" },
  { year: "2024", label: "MongoDB & MySQL", detail: "Schema design and normalised data models" },
  { year: "2025", label: "Enterprise SaaS", detail: "GST Billing, Solar CRM, Gas Agency ERP" },
  { year: "2025", label: "AI & Cybersecurity", detail: "OpenAI ranking engine, IAM & MFA systems" },
  { year: "Present", label: "Scaling Up", detail: "Cloud, architecture and product engineering" },
];

export const SECTIONS = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certified" },
  { id: "dashboard", label: "Signals" },
  { id: "contact", label: "Contact" },
];
