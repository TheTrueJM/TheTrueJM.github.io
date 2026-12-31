# Joshua Malinao — Portfolio

> Crafting intuitive user-centric solutions with technical precision.

## Overview

This is my personal portfolio website, a single-page site showcasing my projects, skills, work experience, education, and academic achievements. I'm **Joshua Malinao**, a **Junior Software Engineer** and **Information Technology Graduate (Computer Science)** from **Queensland University of Technology (QUT)**, where I graduated with Distinction as a University Medallist (GPA 7.0). These experiences have allowed me to specialise full-stack web application development and system architecture design.

### Live Site

View the deployed portfolio: **https://thetruejm.github.io/**

### Contacts

- **Email:** [joshua.malinao@proton.me](mailto:joshua.malinao@proton.me)
- **LinkedIn:** [linkedin.com/in/joshua-malinao](https://linkedin.com/in/joshua-malinao/)
- **GitHub:** [github.com/TheTrueJM](https://github.com/TheTrueJM)
- **Resume:** [resume.pdf](https://thetruejm.github.io/resume.pdf)

## Tech Stack

| Layer          | Technologies                                   |
| -------------- | ---------------------------------------------- |
| Framework      | Next.js (App Router, Static Export)            |
| Library        | React                                          |
| Language       | TypeScript                                     |
| Styling        | Tailwind CSS                                   |
| Theming        | Light/Dark Toggle (Persists in `localStorage`) |
| Deployment     | GitHub Pages (via GitHub Actions)              |

## Project Structure

```
project/
├── public/                # Static assets (images, icons, media, resume)
├── src/
│   ├── app/               # App Router: layout, page, not-found (404), globals.css
│   ├── components/        # Reusable React components (page sections, elements, navigation)
│   ├── data/              # Content & Type definitions
│   └── hooks/             # Custom React hooks
├── .github/workflows/     # CI/CD deployment workflow
├── next.config.ts         # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies & scripts
```

## Getting Started

```bash
npm install
npm run dev      # development server
npm run build    # static export written to out/
```

`npm run build` produces the static `out/` directory that the GitHub Actions workflow publishes to GitHub Pages, including `404.html` for unmatched routes.

## Editing Content

- All copy lives in `src/data/content.ts`, with the shape of each block is defined in `src/data/types.ts`.
- Project screenshots go in `public/images/projects/<project-slug>/`, where documents and standalone photos go in `public/media/` (kebab-case filenames).
- Each achievement sets `kind` to `award` or `certification`, which selects its icon and badge, and may include an optional `link` to a certificate PDF, photo, or verification page.
- Icon assets are stored as `<name>-dark.svg` (used in light theme) and `<name>-light.svg` (used in dark theme) pairs inside `public/icons/<category>/`.
