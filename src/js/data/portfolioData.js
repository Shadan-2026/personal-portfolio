(function (global) {
  "use strict";

  /**
   * Centralized portfolio content data.
   * Update this file to personalize profile details, skills, projects,
   * experience, education, and contact information.
   */
  const portfolioData = {
    profile: {
      name: "Alex Mercer",
      brandMark: "AM.",
      role: "Full-Stack Web Developer",
      location: "Bengaluru, India",
      availability: "Open to Software Engineering Roles",
      headline: "Building fast, accessible, and maintainable web applications.",
      intro:
        "I design and engineer responsive user interfaces and reliable backend APIs. Focused on clean architecture, web standards, and measurable product performance.",
      aboutParagraphs: [
        "I am a software developer with 3+ years of experience crafting responsive web applications from initial wireframe to production deployment. My work bridges thoughtful frontend craft with solid backend engineering.",
        "I care deeply about semantic HTML, accessible keyboard navigation, modular CSS systems, and predictable JavaScript state management. Outside of feature work, I enjoy mentoring junior developers and refining developer tooling."
      ],
      stats: [
        { value: "3+", label: "Years Experience" },
        { value: "18+", label: "Projects Delivered" },
        { value: "98%", label: "Lighthouse Score" }
      ],
      resumeHighlights: [
        "Architected reusable UI component libraries across 4 production apps",
        "Reduced initial page load times by 42% through asset & bundle optimization",
        "Led accessibility audits achieving WCAG 2.1 AA compliance"
      ]
    },

    skills: [
      {
        id: "frontend",
        category: "Frontend",
        summary: "Semantic markup, responsive layouts, and interactive UI engineering.",
        items: [
          { name: "HTML5 & Accessibility", level: 95 },
          { name: "CSS3 / Flexbox / Grid", level: 92 },
          { name: "JavaScript (ES6+)", level: 90 },
          { name: "React & TypeScript", level: 86 }
        ]
      },
      {
        id: "backend",
        category: "Backend",
        summary: "RESTful APIs, authentication, data modeling, and server logic.",
        items: [
          { name: "Node.js & Express", level: 85 },
          { name: "Python & FastAPI", level: 80 },
          { name: "PostgreSQL & SQL", level: 82 },
          { name: "REST & GraphQL APIs", level: 84 }
        ]
      },
      {
        id: "tools",
        category: "Tools & Cloud",
        summary: "Version control, testing workflows, CI/CD, and deployment.",
        items: [
          { name: "Git & GitHub Actions", level: 90 },
          { name: "Docker & Linux CLI", level: 78 },
          { name: "Playwright & Jest", level: 82 },
          { name: "Figma & Design Systems", level: 85 }
        ]
      }
    ],

    projects: [
      {
        id: "pulseboard-analytics",
        title: "PulseBoard Analytics",
        category: "Full-Stack",
        year: "2026",
        role: "Lead Frontend & API Developer",
        summary:
          "Real-time SaaS metrics dashboard featuring customizable KPI widgets, role-based workspaces, and CSV/PDF reporting.",
        description:
          "PulseBoard enables product teams to monitor user retention, funnel conversion, and error budgets in one unified workspace. Built with modular chart components and optimistic UI updates.",
        highlights: [
          "Designed a responsive 12-column CSS Grid dashboard layout adapting seamlessly to tablet and mobile screens.",
          "Implemented debounced query filtering and client-side caching to cut redundant API calls by 55%.",
          "Added keyboard-navigable data tables and screen-reader-friendly chart summaries."
        ],
        tech: ["JavaScript", "HTML/CSS", "Node.js", "PostgreSQL"],
        liveUrl: "https://example.com/pulseboard",
        repoUrl: "https://github.com/example/pulseboard",
        accent: "blue"
      },
      {
        id: "kitui-design-system",
        title: "KitUI Component System",
        category: "Frontend",
        year: "2025",
        role: "Creator & Maintainer",
        summary:
          "Zero-dependency accessible UI component kit built with semantic HTML, CSS custom properties, and vanilla JavaScript.",
        description:
          "Created a lightweight design system covering modals, accordions, tabs, toasts, and form validation primitives for teams wanting zero framework lock-in.",
        highlights: [
          "Standardized design tokens for spacing, typography, and light/dark theming via CSS variables.",
          "Built automated accessibility and keyboard focus-trap utilities for overlays.",
          "Documented interactive component previews with copyable snippets."
        ],
        tech: ["HTML5", "CSS Variables", "Vanilla JS", "WCAG 2.1"],
        liveUrl: "https://example.com/kitui",
        repoUrl: "https://github.com/example/kitui",
        accent: "teal"
      },
      {
        id: "sprintflow-tracker",
        title: "SprintFlow Issue Tracker",
        category: "Full-Stack",
        year: "2025",
        role: "Full-Stack Engineer",
        summary:
          "Kanban and backlog management web app with drag-and-drop columns, sprint velocity charts, and webhook notifications.",
        description:
          "A lightweight project management tool tailored for small engineering squads. Supports keyboard shortcuts, instant search, and markdown issue templates.",
        highlights: [
          "Engineered accessible drag-and-drop and keyboard move controls across task columns.",
          "Built REST endpoints with input validation, pagination, and rate limiting.",
          "Reduced bundle size under 45 KB gzipped for fast mobile load times."
        ],
        tech: ["TypeScript", "React", "Express", "SQLite"],
        liveUrl: "https://example.com/sprintflow",
        repoUrl: "https://github.com/example/sprintflow",
        accent: "indigo"
      },
      {
        id: "apidoc-inspector",
        title: "SchemaLens API Inspector",
        category: "API & Tools",
        year: "2024",
        role: "Sole Developer",
        summary:
          "Browser-based OpenAPI spec explorer and request tester with environment variable presets and JSON diffing.",
        description:
          "Helps backend and frontend engineers inspect OpenAPI 3.1 contracts, validate sample payloads locally, and generate typed fetch clients.",
        highlights: [
          "Parsed OpenAPI schemas directly in the browser with clear validation error pointers.",
          "Added localStorage workspace persistence so developers keep request collections across sessions.",
          "Implemented dark mode syntax highlighting and one-click cURL export."
        ],
        tech: ["JavaScript", "OpenAPI", "CSS Grid", "Web Storage"],
        liveUrl: "https://example.com/schemalens",
        repoUrl: "https://github.com/example/schemalens",
        accent: "amber"
      }
    ],

    experience: [
      {
        id: "exp-1",
        type: "experience",
        title: "Software Engineer — Frontend Platform",
        organization: "Northstar Cloud Systems",
        location: "Bengaluru, India",
        period: "2024 — Present",
        summary:
          "Building customer-facing web consoles and reusable UI components used by 40,000+ monthly active users.",
        highlights: [
          "Developed a modular form validation and table component suite shared across 6 product squads.",
          "Improved Core Web Vitals (LCP from 3.1s to 1.6s) through CSS optimization and lazy loading.",
          "Collaborated with UX designers to ensure responsive parity across desktop, tablet, and mobile breakpoints."
        ]
      },
      {
        id: "exp-2",
        type: "experience",
        title: "Junior Web Developer",
        organization: "PixelForge Digital Studio",
        location: "Remote",
        period: "2022 — 2024",
        summary:
          "Delivered responsive client websites, interactive landing pages, and custom REST integrations.",
        highlights: [
          "Converted Figma design systems into semantic HTML, modular CSS, and vanilla JavaScript components.",
          "Implemented client-side and server-side contact form validation, spam throttling, and email webhooks.",
          "Maintained cross-browser compatibility and automated smoke tests for 12 client deployments."
        ]
      }
    ],

    education: [
      {
        id: "edu-1",
        type: "education",
        title: "B.Tech in Computer Science & Engineering",
        organization: "National Institute of Technology",
        location: "India",
        period: "2018 — 2022",
        summary:
          "Graduated with First Class Honors (CGPA: 8.8/10). Focused on Web Technologies, Algorithms, and Human-Computer Interaction.",
        highlights: [
          "Capstone Project: Accessible Campus Resource Portal built with semantic web standards.",
          "Web Lead for the university Developer Student Club, organizing frontend workshops for 200+ peers."
        ]
      },
      {
        id: "edu-2",
        type: "education",
        title: "Meta Front-End & Web Accessibility Certification",
        organization: "Coursera / W3Cx",
        location: "Online",
        period: "2023",
        summary:
          "Completed intensive specialization covering responsive UI architecture, JavaScript testing, and WCAG 2.1 accessibility.",
        highlights: [
          "Built 5 graded capstone interfaces verified for keyboard navigation and screen-reader support."
        ]
      }
    ],

    contact: {
      email: "alex.mercer.dev@example.com",
      phone: "+91 98765 43210",
      location: "Bengaluru, India (IST / UTC+5:30)",
      responseTime: "Usually responds within 24 hours",
      socials: [
        { label: "GitHub", url: "https://github.com/example", handle: "github.com/alexmercer" },
        { label: "LinkedIn", url: "https://linkedin.com/in/example", handle: "linkedin.com/in/alexmercer" },
        { label: "CodePen", url: "https://codepen.io/example", handle: "codepen.io/alexmercer" }
      ]
    }
  };

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.data = portfolioData;
})(window);
