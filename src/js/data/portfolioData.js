(function (global) {
  "use strict";

  /**
   * Portfolio content for Abdullah Shadan, synced with Abdullah_Shadan_Resume.
   */
  const portfolioData = {
    profile: {
      name: "Abdullah Shadan",
      shortName: "Abdullah Shadan",
      brandMark: "AS",
      greetingLead: "Hello! I Am",
      hookEyebrow: "A Developer who",
      hookLine1: "Builds software",
      hookLine2Prefix: "with",
      hookHighlight: "clarity",
      hookSubcaption: "From full-stack Django stores and React apps to tested Python CLI systems.",
      roleHeadline: "I'm a CSE Undergraduate.",
      currentPrefix: "Currently pursuing B.Tech CSE at",
      currentHighlight: "B.S. Abdur Rahman Crescent University",
      bio: "Computer Science and Engineering undergraduate (2025–2029) at BSARU, Chennai with hands-on experience building full-stack Django e-commerce platforms, React and Vite web applications, modular Python OOP CLI billing systems, and GitHub Actions CI/CD deployments.",
      aboutParagraphs: [
        "I have a strong foundation in Python, C, Java, Data Structures & Algorithms, Operating Systems, Computer Networking, and automated unit testing.",
        "I enjoy shipping practical software—combining clean UI craft with reliable backend logic, persistent storage, and automated test coverage."
      ],
      stats: [
        { value: "2025–29", label: "B.Tech CSE (BSARU)" },
        { value: "9+", label: "GitHub Repositories" },
        { value: "6", label: "Verified Certificates" }
      ]
    },

    education: [
      {
        id: "edu-1",
        iconType: "bookmark",
        title: "B.Tech in Computer Science and Engineering",
        organization: "B.S. Abdur Rahman Crescent Institute of Science and Technology (BSARU) • Chennai, Tamil Nadu",
        period: "2025 — 2029",
        summary: "Undergraduate program focused on core systems engineering, full-stack web development, and software testing.",
        highlights: [
          "Relevant Coursework: Data Structures & Algorithms, Operating Systems, Computer Networking, Web Engineering, Database Management Systems.",
          "Built full-stack Django & React applications, Python OOP CLI systems, and GitHub Actions CI/CD workflows."
        ]
      },
      {
        id: "edu-2",
        iconType: "cup",
        title: "Higher Secondary (Class XII) & Secondary (Class X)",
        organization: "Tithonus International School • Badaun, Uttar Pradesh",
        period: "2022 — 2025",
        summary: "Completed secondary and senior secondary schooling with a focus on science, mathematics, and computing.",
        highlights: [
          "Built foundational programming and mathematical problem-solving skills before starting B.Tech CSE in Chennai."
        ]
      }
    ],

    certifications: [
      {
        id: "cert-1",
        iconType: "pin",
        title: "Algorithms on Graphs",
        organization: "University of California San Diego (Coursera)",
        period: "Verified Credential",
        summary: "Graph traversal, shortest paths, minimum spanning trees, and network flow algorithms.",
        highlights: [
          "Credential ID: MG6X310OIVM6",
          "Applied BFS, DFS, Dijkstra, Bellman-Ford, and Kruskal's algorithms in coding assignments."
        ],
        liveUrl: "https://www.coursera.org/account/accomplishments/records/MG6X310OIVM6"
      },
      {
        id: "cert-2",
        iconType: "bookmark",
        title: "Data Structures",
        organization: "University of California San Diego (Coursera)",
        period: "Verified Credential",
        summary: "Core linear and non-linear data structures, hashing, priority queues, and balanced trees.",
        highlights: [
          "Credential ID: X2QOKJWDA4WI",
          "Implemented arrays, linked lists, stacks, queues, heaps, hash tables, and binary search trees."
        ],
        liveUrl: "https://www.coursera.org/account/accomplishments/records/X2QOKJWDA4WI"
      },
      {
        id: "cert-3",
        iconType: "bulb",
        title: "Operating Systems",
        organization: "Birla Institute of Technology & Science, Pilani (Coursera)",
        period: "Verified Credential",
        summary: "Process scheduling, concurrency, memory management, deadlocks, and file systems.",
        highlights: [
          "Credential ID: XV9XLEULLX58"
        ],
        liveUrl: "https://www.coursera.org/account/accomplishments/records/XV9XLEULLX58"
      },
      {
        id: "cert-4",
        iconType: "cup",
        title: "The Bits and Bytes of Computer Networking",
        organization: "Google (Coursera)",
        period: "Verified Credential",
        summary: "TCP/IP stack, DNS, DHCP, routing protocols, cloud networking, and network troubleshooting.",
        highlights: [
          "Credential ID: 5KLD5ELZ2VBB"
        ],
        liveUrl: "https://www.coursera.org/account/accomplishments/records/5KLD5ELZ2VBB"
      },
      {
        id: "cert-5",
        iconType: "pin",
        title: "Python Programming Fundamentals",
        organization: "Microsoft (Coursera)",
        period: "Verified Credential",
        summary: "Python syntax, control flow, modular functions, file handling, and object-oriented design.",
        highlights: [
          "Credential ID: M74XN5QRTCFC"
        ],
        liveUrl: "https://www.coursera.org/account/accomplishments/records/M74XN5QRTCFC"
      },
      {
        id: "cert-6",
        iconType: "bulb",
        title: "Data Science Foundations",
        organization: "IBM (Coursera)",
        period: "Verified Credential",
        summary: "Tools, careers, and real-world applications in modern data science workflows.",
        highlights: [
          "Credential ID: T15SLFGSP3Y6"
        ],
        liveUrl: "https://www.coursera.org/account/accomplishments/records/T15SLFGSP3Y6"
      }
    ],

    skillsHeadlinePrefix: "I'm building skills to join a",
    skillsHeadlineHighlight: "cross-functional",
    skillsHeadlineSuffix: "engineering team",
    skillsSubheadline: "that values strong DSA fundamentals, clean UI craft, and well-tested software.",

    orbitBadges: [
      { name: "HTML5", short: "H5", category: "Frontend & UI", color: "#E34F26" },
      { name: "CSS3", short: "CSS", category: "Frontend & UI", color: "#38BDF8" },
      { name: "JavaScript", short: "JS", category: "Frontend & UI", color: "#F7DF1E" },
      { name: "React 19", short: "Re", category: "Frontend & UI", color: "#61DAFB" },
      { name: "Tailwind CSS", short: "TW", category: "Frontend & UI", color: "#38BDF8" },
      { name: "Bootstrap 5", short: "BS", category: "Frontend & UI", color: "#A855F7" },
      { name: "Vite 8", short: "Vt", category: "Frontend & UI", color: "#A78BFA" },
      { name: "Python", short: "Py", category: "Backend & Core", color: "#FFD43B" },
      { name: "Django", short: "Dj", category: "Backend & Core", color: "#34D399" },
      { name: "Java", short: "Jv", category: "Backend & Core", color: "#FB923C" },
      { name: "C", short: "C", category: "Backend & Core", color: "#60A5FA" },
      { name: "SQL / SQLite", short: "SQL", category: "Tools & Testing", color: "#93C5FD" },
      { name: "Git & Actions", short: "Git", category: "Tools & Testing", color: "#F05032" }
    ],

    skills: [
      {
        id: "frontend",
        category: "Frontend & UI",
        summary: "Responsive web interfaces using modern React, Vite, Tailwind, and vanilla JS.",
        items: [
          { name: "HTML5 & CSS3", level: 92 },
          { name: "JavaScript (ES6+)", level: 88 },
          { name: "React 19 & Vite 8", level: 85 },
          { name: "Tailwind CSS & Bootstrap 5", level: 88 }
        ]
      },
      {
        id: "backend",
        category: "Backend & Core",
        summary: "Full-stack Django, object-oriented Python/Java, C, and CS fundamentals.",
        items: [
          { name: "Python 3 & Django", level: 90 },
          { name: "Data Structures & Algorithms", level: 86 },
          { name: "Java & C Programming", level: 82 },
          { name: "OS & Computer Networking", level: 84 }
        ]
      },
      {
        id: "tools",
        category: "Tools & Testing",
        summary: "Database persistence, payment integrations, CI/CD pipelines, and unit testing.",
        items: [
          { name: "Git, GitHub & Actions CI/CD", level: 90 },
          { name: "SQLite, SQL & CSV Persistence", level: 86 },
          { name: "unittest, pytest & Oxlint", level: 84 },
          { name: "Stripe API & Google Stitch", level: 80 }
        ]
      }
    ],

    projects: [
      {
        id: "mechforge-ecommerce",
        title: "MechForge — PC Hardware E-Commerce",
        eyebrow: "Featured Project",
        category: "Full-Stack",
        year: "Dec 2026",
        role: "Full-Stack Developer",
        summary:
          "A full-stack custom PC hardware storefront built with Django and SQLite featuring session cart management, JSON-backed specs & QVL compatibility tabs, Tile Grid / Spec Matrix views, a 3-item comparison drawer, and a Dark/Light Mode toggle.",
        description:
          "Integrated Stripe Checkout alongside a sandbox Payment Gateway supporting Test Card and UPI authorization, FORGE10 promo codes, SQLite Order persistence, automated database seeding, and Django unit tests.",
        highlights: [
          "Session-backed cart management, 3-item hardware comparison drawer, and QVL compatibility tabs.",
          "Stripe Checkout & sandbox Payment Gateway supporting Test Card, UPI, and FORGE10 promo codes.",
          "Automated SQLite seeding, Django unit tests, and static showcase deployment."
        ],
        tech: ["Python", "Django", "SQLite", "Tailwind CSS", "JavaScript", "Stripe API"],
        liveUrl: "https://github.com/Shadan-2026/mechforge-ecommerce",
        repoUrl: "https://github.com/Shadan-2026/mechforge-ecommerce",
        mockupVariant: "analytics",
        mockupMeta: {
          kpis: [
            { label: "Catalog", val: "QVL Specs" },
            { label: "Compare", val: "3 Items" },
            { label: "Promo", val: "FORGE10" }
          ]
        }
      },
      {
        id: "coding-ninjas-clone",
        title: "Coding Ninjas Clone — AI Career Platform",
        eyebrow: "Featured Project",
        category: "Frontend",
        year: "Dec 2026",
        role: "Frontend Developer",
        summary:
          "A responsive dark-mode EdTech web app built with React 19, Vite 8, and Tailwind CSS v4 featuring a course-recommender hero form, AI tools marquee, and a domain-filterable catalog covering 17 programs across Working Professional and College tracks.",
        description:
          "Includes interactive course syllabus, webinar, job quick-apply, and video modals alongside a floating Ninja Assistant widget, Oxlint static checks, and automated GitHub Actions deployment to GitHub Pages.",
        highlights: [
          "17 filterable courses across Working Professional and College Student tracks.",
          "Interactive Ninja AI practice widget, course recommender, and modal workflows.",
          "Verified with Oxlint (0 warnings/errors) and deployed automatically via GitHub Actions."
        ],
        tech: ["React 19", "Vite 8", "Tailwind CSS v4", "Lucide React", "Oxlint", "GitHub Actions"],
        liveUrl: "https://shadan-2026.github.io/coding-ninjas-clone/",
        repoUrl: "https://github.com/Shadan-2026/coding-ninjas-clone",
        mockupVariant: "workspace",
        mockupMeta: {
          lane1Title: "Programs",
          lane1Items: ["17 AI-Infused Courses", "Ninja AI Code Hints"],
          lane2Title: "CI/CD",
          lane2Items: ["Oxlint Verified", "GitHub Pages Live"]
        }
      },
      {
        id: "booknest-cli",
        title: "BookNest — Bookstore & Bulk-Discount CLI",
        eyebrow: "Featured Project",
        category: "Python & CLI",
        year: "Nov 2026",
        role: "Python Developer",
        summary:
          "A modular Python 3 object-oriented bookstore ordering and inventory system featuring password-gated staff management, catalog search, CopiesUnavailableError stock validation, and automated 10% bulk discounting on orders of 5+ items.",
        description:
          "Backed by persistent books.csv storage, defensive input validation, and 10 automated unit tests covering line totals, discount thresholds, currency rounding, and stock updates.",
        highlights: [
          "Password-gated staff inventory controls with custom CopiesUnavailableError validation.",
          "Automated 10% bulk discount logic for orders of 5 or more books.",
          "10 automated unit tests validating totals, discounts, rounding, and CSV stock updates."
        ],
        tech: ["Python 3", "OOP", "CSV Persistence", "unittest / pytest"],
        repoUrl: "https://github.com/Shadan-2026/BookNest-book-ordering-and-billing-system",
        mockupVariant: "analytics",
        mockupMeta: {
          kpis: [
            { label: "Storage", val: "books.csv" },
            { label: "Bulk Rule", val: "10% Off 5+" },
            { label: "Tests", val: "10 Passed" }
          ]
        }
      },
      {
        id: "mediquick-cli",
        title: "MediQuick — Pharmacy Billing & Rx CLI",
        eyebrow: "Featured Project",
        category: "Python & CLI",
        year: "Nov 2026",
        role: "Python Developer",
        summary:
          "A console pharmacy counter and billing system enforcing mandatory buyer confirmation on prescription-only items (rx = Y), InsufficientStockError overflow guards, automated 12% GST billing, and itemized receipt printing.",
        description:
          "Stores medicine inventory in medicines.csv and includes 10 automated unit tests verifying GST calculation, rounding precision, item removal, and stock boundaries.",
        highlights: [
          "Mandatory prescription confirmation flow for rx = Y medicines.",
          "InsufficientStockError guards, 12% GST calculation, and itemized receipt output.",
          "10 automated unittest cases covering GST, rounding, removal, and stock limits."
        ],
        tech: ["Python 3", "OOP", "CSV Persistence", "unittest"],
        repoUrl: "https://github.com/Shadan-2026/mediquick-pharmacy-billing",
        mockupVariant: "workspace",
        mockupMeta: {
          lane1Title: "Compliance",
          lane1Items: ["Rx = Y Confirmation", "Stock Overflow Guard"],
          lane2Title: "Billing",
          lane2Items: ["Automated 12% GST", "10 Unit Tests Passed"]
        }
      },
      {
        id: "web-utility-suite",
        title: "Web & Productivity Utility Suite",
        eyebrow: "Featured Project",
        category: "Frontend",
        year: "Dec 2026",
        role: "Frontend Developer",
        summary:
          "A collection of standalone browser apps built with semantic HTML5, CSS3, and vanilla JavaScript: To-Do List (with Dark Mode, categories, due dates, search, sort & inline edit), Student Attendance Tracker, Simple Calculator, and Weekly Timetable.",
        description:
          "Focused on clean DOM manipulation, responsive mobile layouts, and reliable localStorage persistence with zero external dependencies.",
        highlights: [
          "To-Do List App: dark mode toggle, due dates, categories, pin, search, sort, and inline edit.",
          "Student Attendance Tracker, Simple Calculator, and Weekly Timetable pages on GitHub."
        ],
        tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "localStorage"],
        repoUrl: "https://github.com/Shadan-2026/todo-list-app",
        mockupVariant: "workspace",
        mockupMeta: {
          lane1Title: "Productivity",
          lane1Items: ["To-Do List + Dark Mode", "Attendance Tracker"],
          lane2Title: "Utilities",
          lane2Items: ["Simple Calculator", "Weekly Timetable"]
        }
      }
    ],

    contact: {
      invite:
        "I'm a Computer Science & Engineering undergraduate at BSARU open to internships, collaborative builds, and full-stack software projects. Feel free to reach out!",
      email: "shadan.2805@gmail.com",
      phone: "+91 9149223342",
      location: "Chennai, Tamil Nadu (BSARU) · Badaun, UP",
      responseTime: "Usually responds within 24 hours",
      socials: [
        { label: "GitHub", url: "https://github.com/Shadan-2026", icon: "github" },
        { label: "MechForge", url: "https://github.com/Shadan-2026/mechforge-ecommerce", icon: "code" },
        { label: "Coding Ninjas Clone", url: "https://shadan-2026.github.io/coding-ninjas-clone/", icon: "globe" }
      ]
    }
  };

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.data = portfolioData;
})(window);
