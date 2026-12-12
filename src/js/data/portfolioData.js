(function (global) {
  "use strict";

  /**
   * Centralized portfolio content data.
   * Update this file to customize profile, experience, education, skills, projects, and contact info.
   */
  const portfolioData = {
    profile: {
      name: "Abdullah Shadan",
      shortName: "Abdullah Shadan",
      brandMark: "AS",
      greetingLead: "Hello! I Am",
      hookEyebrow: "A Developer who",
      hookLine1: "Judges a product",
      hookLine2Prefix: "by its",
      hookHighlight: "craft",
      hookSubcaption: "Because if the first impression doesn't spark clarity, what else can?",
      roleHeadline: "I'm a Software Engineer.",
      currentPrefix: "Currently, I'm a Full-Stack Developer building",
      currentHighlight: "Web Apps & Design Systems",
      bio: "A self-taught UI/UX engineer & web developer, crafting responsive digital products for 3+ years. I build fast, accessible interfaces that create an equilibrium between user delight and engineering reliability.",
      aboutParagraphs: [
        "I specialize in turning complex product requirements into clean, intuitive web applications—from interactive component systems to scalable REST APIs.",
        "Every interface I ship prioritizes semantic HTML, responsive layout fidelity across desktop, tablet, and mobile, and thoughtful micro-interactions."
      ],
      stats: [
        { value: "3+", label: "Years Experience" },
        { value: "18+", label: "Shipped Products" },
        { value: "99%", label: "Lighthouse Perf" }
      ]
    },

    experience: [
      {
        id: "exp-1",
        iconType: "bookmark",
        title: "Frontend Platform Engineer",
        organization: "Northstar Cloud",
        period: "2024 — Present",
        summary: "Architected reusable design system primitives and high-throughput SaaS dashboards for 40K+ users.",
        highlights: [
          "Built 24+ accessible UI components with zero-layout-shift responsive CSS Grid systems.",
          "Cut Largest Contentful Paint from 3.1s to 1.5s via asset optimization and critical CSS.",
          "Partnered with design teams to enforce WCAG 2.1 AA contrast and keyboard standards."
        ]
      },
      {
        id: "exp-2",
        iconType: "bulb",
        title: "Full-Stack Web Developer",
        organization: "PixelForge Studio",
        period: "2023 — 2024",
        summary: "Delivered responsive client portals, RESTful Node.js APIs, and interactive data visualizations.",
        highlights: [
          "Engineered end-to-end client onboarding flows with real-time JavaScript validation.",
          "Integrated PostgreSQL query caching to reduce dashboard load latency by 48%.",
          "Maintained cross-browser parity across desktop, iPad, and mobile viewports."
        ]
      },
      {
        id: "exp-3",
        iconType: "cup",
        title: "UI/UX & Frontend Intern",
        organization: "Crescent Digital Lab",
        period: "2022 — 2023",
        summary: "Translated Figma prototypes into semantic HTML5, modern CSS, and modular vanilla JavaScript.",
        highlights: [
          "Converted multi-screen Figma design files into responsive landing pages and web apps.",
          "Built reusable modal, toast, and filterable card components without heavy frameworks."
        ]
      },
      {
        id: "exp-4",
        iconType: "pin",
        title: "Open-Source Contributor",
        organization: "Web & UI Tooling",
        period: "2021 — Present",
        summary: "Contributed accessibility patches, documentation, and lightweight UI helpers to community repos.",
        highlights: [
          "Authored form-validation utilities and keyboard focus-trap helpers for vanilla JS apps.",
          "Published starter templates focused on clean frontend folder organization."
        ]
      }
    ],

    education: [
      {
        id: "edu-1",
        iconType: "bookmark",
        title: "B.Tech in Computer Science",
        organization: "B.S. Abdur Rahman Crescent Institute",
        period: "2021 — 2025",
        summary: "Focused on Web Engineering, Data Structures, Algorithms, and Human-Computer Interaction.",
        highlights: [
          "Built accessible full-stack capstone projects using semantic HTML, CSS Grid, and Node.js.",
          "Led student web workshops covering responsive layouts and Git workflows."
        ]
      },
      {
        id: "edu-2",
        iconType: "bulb",
        title: "Frontend & Accessibility Specialist",
        organization: "Meta / W3Cx Certifications",
        period: "2024",
        summary: "Completed applied coursework in responsive architecture, JavaScript testing, and WCAG 2.1.",
        highlights: [
          "Verified multi-device projects for keyboard navigation and screen-reader semantics."
        ]
      }
    ],

    skillsHeadlinePrefix: "I'm currently looking to join a",
    skillsHeadlineHighlight: "cross-functional",
    skillsHeadlineSuffix: "team",
    skillsSubheadline: "that values improving people's lives through accessible, high-craft web engineering.",

    orbitBadges: [
      { name: "HTML5", short: "H5", category: "Frontend", color: "#E34F26" },
      { name: "CSS3", short: "CSS", category: "Frontend", color: "#38BDF8" },
      { name: "JavaScript", short: "JS", category: "Frontend", color: "#F7DF1E" },
      { name: "React", short: "Re", category: "Frontend", color: "#61DAFB" },
      { name: "TypeScript", short: "TS", category: "Frontend", color: "#3178C6" },
      { name: "Figma", short: "Fg", category: "Frontend", color: "#A259FF" },
      { name: "Next.js", short: "Nx", category: "Frontend", color: "#FFFFFF" },
      { name: "Node.js", short: "Nd", category: "Backend", color: "#68A063" },
      { name: "Express", short: "Ex", category: "Backend", color: "#CBD5E1" },
      { name: "Python", short: "Py", category: "Backend", color: "#FFD43B" },
      { name: "PostgreSQL", short: "PG", category: "Backend", color: "#60A5FA" },
      { name: "Git", short: "Git", category: "Tools & Cloud", color: "#F05032" },
      { name: "Docker", short: "Dk", category: "Tools & Cloud", color: "#2496ED" }
    ],

    skills: [
      {
        id: "frontend",
        category: "Frontend",
        summary: "Semantic HTML5, responsive CSS Grid/Flexbox, and modular JavaScript.",
        items: [
          { name: "HTML5 & Accessibility", level: 96 },
          { name: "CSS3 / Grid / Glassmorphism", level: 94 },
          { name: "JavaScript (ES6+) & DOM", level: 92 },
          { name: "React & TypeScript", level: 88 }
        ]
      },
      {
        id: "backend",
        category: "Backend",
        summary: "REST APIs, authentication, relational schemas, and validation.",
        items: [
          { name: "Node.js & Express", level: 86 },
          { name: "Python & FastAPI", level: 82 },
          { name: "PostgreSQL & SQLite", level: 84 },
          { name: "REST API Architecture", level: 88 }
        ]
      },
      {
        id: "tools",
        category: "Tools & Cloud",
        summary: "Version control, Figma handoff, testing, and container workflows.",
        items: [
          { name: "Git & GitHub Actions", level: 91 },
          { name: "Figma Design Systems", level: 88 },
          { name: "Playwright & Jest", level: 82 },
          { name: "Docker & Linux CLI", level: 79 }
        ]
      }
    ],

    projects: [
      {
        id: "pulseboard-analytics",
        title: "PulseBoard Analytics",
        eyebrow: "Featured Project",
        category: "Full-Stack",
        year: "2026",
        role: "Lead Frontend & API Engineer",
        summary:
          "A web app for visualizing real-time product telemetry. View active user funnels, top performing routes, latency percentiles, and export weekly insight snapshots with zero-lag filtering.",
        description:
          "PulseBoard empowers engineering and product teams to track retention cohorts, API error budgets, and conversion metrics in one unified workspace.",
        highlights: [
          "Responsive 12-column CSS Grid dashboard adapting cleanly to tablet and mobile.",
          "Debounced search & client-side caching cut redundant API requests by 55%.",
          "Accessible keyboard navigation and high-contrast data visualization cards."
        ],
        tech: ["JavaScript", "CSS Grid", "Node.js", "PostgreSQL"],
        liveUrl: "https://github.com/Shadan-2026",
        repoUrl: "https://github.com/Shadan-2026/personal-portfolio",
        mockupVariant: "analytics"
      },
      {
        id: "sprintflow-workspace",
        title: "SprintFlow Workspace",
        eyebrow: "Featured Project",
        category: "Frontend",
        year: "2025",
        role: "Creator & UI Architect",
        summary:
          "A collaborative sprint board & API contract workspace. Organize engineering tasks, inspect endpoint payloads, track release milestones, and switch seamlessly between light and cosmic dark modes.",
        description:
          "Designed for fast-moving engineering squads who want clean keyboard shortcuts, modular UI primitives, and instant browser persistence.",
        highlights: [
          "Built zero-dependency modal, toast, and inline validation components in vanilla JS.",
          "Implemented filterable task lanes with responsive mobile drawer navigation.",
          "Kept total frontend bundle ultra-lean for sub-second first contentful paint."
        ],
        tech: ["HTML5", "Vanilla JS", "CSS Tokens", "REST API"],
        liveUrl: "https://github.com/Shadan-2026",
        repoUrl: "https://github.com/Shadan-2026/personal-portfolio",
        mockupVariant: "workspace"
      },
      {
        id: "schemalens-inspector",
        title: "SchemaLens API Tester",
        eyebrow: "Featured Project",
        category: "API & Tools",
        year: "2025",
        role: "Sole Developer",
        summary:
          "A browser-based OpenAPI explorer and request workbench. Validate JSON schemas locally, save environment presets, and inspect response timings in a distraction-free dark interface.",
        description:
          "Helps frontend and backend engineers test endpoints and verify JSON schema compliance without leaving the browser.",
        highlights: [
          "LocalStorage collection persistence across browser reloads.",
          "Instant payload validation with clear field-level error reporting.",
          "One-click cURL snippet copy with accessible toast notifications."
        ],
        tech: ["JavaScript", "OpenAPI", "Web Storage", "Fetch API"],
        liveUrl: "https://github.com/Shadan-2026",
        repoUrl: "https://github.com/Shadan-2026/personal-portfolio",
        mockupVariant: "analytics"
      }
    ],

    contact: {
      invite:
        "I'm currently looking to join a cross-functional team that values improving people's lives through accessible design, or have a project in mind? Let's connect.",
      email: "contact@abdullahshadan.dev",
      location: "Chennai / Bengaluru, India (IST)",
      responseTime: "Usually responds within 24 hours",
      socials: [
        { label: "GitHub", url: "https://github.com/Shadan-2026", icon: "github" },
        { label: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
        { label: "Portfolio", url: "https://shadan-2026.github.io/personal-portfolio", icon: "globe" }
      ]
    }
  };

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.data = portfolioData;
})(window);
