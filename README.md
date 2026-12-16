# Tanisha Kumari - Personal Portfolio

A cinematic, responsive single-page portfolio for my work in machine learning, computer vision and AI product engineering.

**Live:** https://tanisha-k-i.github.io/personal-portfolio/

## Features

- Animated particle canvas, cursor glow and scroll-reveal sections
- Dark / light theme toggle (saved in `localStorage`)
- Seven project case studies in an accessible modal (Esc to close, focus returns to the card)
- Skill summary as a donut chart, with a searchable, filterable and collapsible skill grid
- Animated counters, magnetic buttons and 3D card tilt
- Keyboard accessible project cards (`Enter` / `Space`)
- Downloadable resume and contact links

## Stack

Plain HTML, CSS and JavaScript - no build step, no dependencies. Deployed with GitHub Pages from `main`.

## Structure

```text
.
├── index.html          # all sections and the project modal
├── styles.css          # layout, theme variables, responsive rules
├── script.js           # project data, skills, chart, interactions
└── public/assets/      # avatar, workstation visual, resume PDF, favicon
```

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy

Push to `main`. GitHub Pages serves the repository root; no build step is required.

## Contact

- Portfolio: https://tanisha-k-i.github.io/personal-portfolio/
- LinkedIn: https://www.linkedin.com/in/tanisha045
- GitHub: https://github.com/tanisha-k-i
- Email: tanisha_k@ph.iitr.ac.in
