# Personal Portfolio Website

**Live Website:** https://shadan-2026.github.io/personal-portfolio/

A responsive personal portfolio website built with semantic **HTML5**, modular **CSS3**, and vanilla **JavaScript**, inspired by the cosmic dark-purple developer portfolio aesthetic (`#11071F` midnight plum canvas, ambient violet radial glows, frosted glassmorphism overlays, and an orbital tech-stack hub).

## Features

- **Cosmic Hero & Profile**: Memoji-style developer portrait (`src/assets/avatar.svg`) inside a violet radial spotlight, hand-drawn arrow & oval annotations, animated role cursor (`|`), bio, and career metrics.
- **Work Experience & Education**: 2×2 violet-gradient card grid with bespoke 3D-style SVG icons, interactive `Work Experience` / `Education` switcher, and `"Learn More"` detail modals.
- **Skills & Orbital Tech Hub**: Interactive 13-badge orbital diagram with converging vector threads and concentric orbit rings, paired with category filters (`All`, `Frontend`, `Backend`, `Tools & Cloud`) and proficiency bars.
- **Featured Projects Showcase**: Alternating glassmorphism description cards overlapping crisp white app UI mockups on dark pedestals, with category filtering, keyword search, and case-study modals.
- **Contact & Form Validation**: Copyable email card, developer profile links, and a contact form with real-time `blur`/`input` validation, character counter (`0 / 500`), and accessible `aria-invalid` error messages.
- **Responsive Navigation**: Sticky glassmorphic header with scrollspy active state, mobile drawer menu, and floating back-to-top button.

## Project Structure

```text
personal-portfolio/
├── index.html
├── README.md
└── src/
    ├── assets/
    │   └── avatar.svg
    ├── styles/
    │   ├── tokens.css
    │   ├── base.css
    │   ├── layout.css
    │   └── components.css
    └── js/
        ├── data/
        │   └── portfolioData.js
        ├── components/
        │   ├── renderers.js
        │   ├── modal.js
        │   └── toast.js
        ├── utils/
        │   └── validation.js
        └── main.js
```

## Run Locally & Customize

1. Open `index.html` directly in a browser, or run a local static server from the project root:
   ```powershell
   npx serve .
   ```
2. Edit `src/js/data/portfolioData.js` to update your name, bio, experience, education, orbital badges, skills, projects, and contact details.

## Deployment

Hosted with **GitHub Pages** from the `main` branch (`/` root). Any commits pushed to `main` automatically redeploy the live site at https://shadan-2026.github.io/personal-portfolio/.
