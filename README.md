# Personal Portfolio Website

A responsive personal portfolio website built with semantic **HTML5**, modular **CSS3**, and vanilla **JavaScript** — organized with reusable UI components and zero external build dependencies.

## Features

- **Developer Profile & About**: Hero introduction, availability status, key stats, biography, and engineering impact highlights.
- **Interactive Skills Section**: Category filter tabs (`All`, `Frontend`, `Backend`, `Tools & Cloud`) with accessible progress indicators.
- **Interactive Projects Showcase**: Category filtering, live keyword/tech search, empty-state reset, and an accessible **Project Detail Modal** (`Esc` and backdrop close).
- **Experience & Education Timeline**: Switchable view (`All (Side by Side)`, `Experience Only`, `Education Only`).
- **Contact Information & Form Validation**:
  - One-click copy for email and phone with toast feedback.
  - Real-time & submit-time validation (`name`, `email` format, `subject`, `message` min/max length with live character counter and accessible `aria-invalid` / `aria-live` messages).
- **Responsive Navigation & Theme**: Sticky header with scrollspy active state, mobile navigation drawer, light/dark theme toggle persisted in `localStorage`, and back-to-top button.

## Project Structure

```text
personal-portfolio/
├── index.html
├── README.md
└── src/
    ├── assets/
    │   └── avatar.svg
    ├── styles/
    │   ├── tokens.css       # Color theme variables, spacing, typography, shadows
    │   ├── base.css         # Resets, accessibility helpers, container, motion prefs
    │   ├── layout.css       # Header, responsive grids, sections, breakpoints
    │   └── components.css   # Buttons, cards, badges, timeline, form controls, modal, toast
    └── js/
        ├── data/
        │   └── portfolioData.js  # Centralized developer data (easy to customize)
        ├── components/
        │   ├── renderers.js      # Reusable DOM component factories
        │   ├── modal.js          # Accessible project modal controller
        │   └── toast.js          # Toast notification helper
        ├── utils/
        │   ├── theme.js          # Light/dark theme manager
        │   └── validation.js     # Form validation rules & live feedback
        └── main.js               # App initialization, filters, scrollspy, mobile nav
```

## How to Run & Customize

1. Open `index.html` directly in any browser, or serve locally:
   ```powershell
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.
2. Edit `src/js/data/portfolioData.js` to replace the sample developer profile, skills, projects, experience, education, and contact links with your own details.
