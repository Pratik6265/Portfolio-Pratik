export const THEMES = {
  dark: {
    bg:          "#0f0f1a",
    bgSection:   "#13132a",
    bgInput:     "#0f0f1a",
    bgTag:       "#1e1040",
    border:      "#1e1e3a",
    borderTag:   "#2e2060",
    text:        "#f1f5f9",
    textMuted:   "#94a3b8",
    textFaint:   "#64748b",
    textDim:     "#334155",
    tagColor:    "#c4b5fd",
    heroRadial:  "radial-gradient(ellipse at 50% 40%, #1e1040 0%, #0f0f1a 70%)",
    navBg:       "rgba(15,15,26,0.92)",
  },
  light: {
    bg:          "#f8f9ff",
    bgSection:   "#ffffff",
    bgInput:     "#f1f5f9",
    bgTag:       "#ede9fe",
    border:      "#e2e8f0",
    borderTag:   "#c4b5fd",
    text:        "#0f172a",
    textMuted:   "#475569",
    textFaint:   "#64748b",
    textDim:     "#94a3b8",
    tagColor:    "#6d28d9",
    heroRadial:  "radial-gradient(ellipse at 50% 40%, #ede9fe 0%, #f8f9ff 70%)",
    navBg:       "rgba(248,249,255,0.92)",
  },
};

export const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Education", "Contact"];

export const SKILLS = {
  Backend:  ["Ruby on Rails", "Python", "Node js", "Express js", "REST APIs"],
  Frontend: ["React", "JavaScript (ES6+)", "Tailwind CSS", "jQuery", "AJAX", "HTML & CSS"],
  Database: ["PostgreSQL", "MySQL","AWS RDS", "Redis"],
  "Gen AI": ["Langchain", "LangGraph", "OpenAI", "LLM Fundamentals", ],
  "AI Tools / Chatbots": ["Cursor", "Antigravity","GitHub Copilot","Claude", "Gemini","Chatgpt"],
  "Tools & Platforms": ["Git", "GitHub", "Postman", "Linux (Ubuntu)", "Jira", "AWS (EC2, S3, CloudFront)", "Docker", "VS Code"],
};

export const PROJECTS = [
  {
    name:  "Philip Guston – Art Archive Platform",
    live:  true,
    link:  "https://philipguston.org/",
    stack: ["Ruby on Rails", "MySQL", "Sidekiq", "CloudFront", "AWS S3", "jQuery"],
    color: "#6366f1",
    points: [
      "Architected a custom Rails platform managing 10,000+ artworks, exhibitions, and historical records.",
      "Configured tiered user roles (admin, superadmin, visitor) for secure and controlled data access.",
      "Integrated advanced search, complex filtering, PDF export, and dynamic image upload features.",
      "Optimised background processing with Sidekiq, reducing task execution time and server load.",
    ],
  },
  {
    name:  "Proposal GPT",
    live:  false,
    link:  null,
    stack: ["Ruby on Rails", "PostgreSQL", "JavaScript", "jQuery", "Tailwind CSS", "Sidekiq", "Redis"],
    color: "#8b5cf6",
    points: [
      "Engineered backend APIs and modules for dynamic proposal creation, editing, and management.",
      "Integrated advanced AI APIs for automated content enhancement and improved proposal quality.",
      "Boosted query performance by 30% through indexing strategies and Sidekiq async job offloading.",
      "Set up CI/CD pipelines for automated testing and deployment across staging and production.",
    ],
  },
  {
    name:  "Memoralive – Online Memorial & Ritual Platform",
    live:  false,
    link:  null,
    stack: ["Ruby on Rails", "PostgreSQL", "Stripe", "Zoom SDK", "AWS"],
    color: "#a855f7",
    points: [
      "Built a reliable platform facilitating online memorial ceremonies with 99% uptime.",
      "Integrated Zoom SDK for seamless live virtual events and Stripe API for secure payments.",
      "Contributed to both backend business logic and responsive frontend UI.",
    ],
  },
];

export const EXPERIENCE = {
  role:     "Ruby on Rails Developer",
  company:  "Yuvasoft Solution Pvt. Ltd.",
  duration: "November 2024 – Present",
  points: [
    "Developed and maintained production Rails applications with a focus on performance and reliability.",
    "Built feature-rich admin dashboards using ActiveAdmin for 50+ internal user accounts.",
    "Implemented RBAC authentication protocols to protect sensitive user data across access levels.",
    "Integrated frontend APIs with cross-functional teams, reducing feature delivery time significantly.",
  ],
};
