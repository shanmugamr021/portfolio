# Shanmugam Ramasamy: 3D Portfolio

A static 3D portfolio site for Shanmugam Ramasamy, Full-Stack Developer and Azure Engineer.

Live site: https://shanmugamr021.github.io/portfolio/

## What is on the site

| Section | Content |
| --- | --- |
| Hero | Intro, portrait and floating 3D spheres and rings |
| Services | What I build |
| About | Summary and headline numbers |
| Skills | Icon tiles, one shot per skill group |
| Projects | AI Director Studio (case study coming soon) and this portfolio |
| Experience | One shot per role |
| Credentials | Certifications and education |
| Contact | Email, LinkedIn, GitHub and resume download |

The design is called "Sunlit Studio": warm white `#fdfcf9`, yellow `#f8b82b`, black `#151515` and gold text `#b97f00`.

## How scrolling works

- **Wide screens** (at least 900 x 560) play like a film. Text stays in place and changes shot by shot, while one 3D object moves and evolves with the story: a seed that grows into a tree through the career, with its own detail on every other shot. A counter shows the current shot.
- **Phones, small windows and reduced motion** get a normal stacked page.
- The 3D code is loaded separately. If WebGL is not available, the text is still readable.

## Tech stack

- React 19 and TypeScript
- Vite
- three.js with `@react-three/fiber` and `@react-three/drei`
- Lenis for smooth scrolling
- react-icons
- Plain CSS
- GitHub Actions and GitHub Pages for hosting

## Folder structure

```text
.
├── .github/workflows/deploy.yml   GitHub Pages deployment
├── public/                        Files copied as they are (portrait)
├── resume/                        Source page of the public resume PDF
├── src/
│   ├── main.tsx                   Entry point
│   ├── App.tsx                    Page layout and section order
│   ├── assets/                    Public resume PDF (gets a new address on each change)
│   ├── data/                      All text content (edit here)
│   ├── sections/                  One file per page section
│   ├── components/
│   │   ├── cards/                 Certificate, project, education and contact cards
│   │   ├── cinema/                Shot wrapper and counter for film mode
│   │   ├── nav/                   Top navigation
│   │   ├── skills/                Skill groups, tiles and icons
│   │   └── ui/                    Small shared pieces
│   ├── hooks/                     Scroll, motion and pointer behaviour
│   ├── scene/                     3D scenes (hero, and the evolving object in scene/evolution)
│   └── styles/                    CSS split by area
├── index.html                     Page title and description
├── vite.config.ts
└── tsconfig.json
```

## Run it locally

You need [Node.js](https://nodejs.org/) 24.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build     # type check, then write the static site to dist/
npm run preview   # serve the built site locally
```

## Deploy to GitHub Pages

Hosting is free for a public repository.

1. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions** (needed once).
2. Push to `main`.

The workflow in `.github/workflows/deploy.yml` installs dependencies, runs `npm run build` and publishes `dist/`. Progress is shown in the **Actions** tab, where the workflow can also be run by hand.

`base: './'` in `vite.config.ts` keeps asset paths relative, so the site works under `/portfolio/`.

## Update the content

| To change | Edit |
| --- | --- |
| Name, intro, about text, numbers, links | `src/data/profile.ts` |
| Services | `src/data/services.ts` |
| Skills | `src/data/skills.ts` |
| Projects | `src/data/projects.ts` |
| Work history | `src/data/experience.ts` |
| Certifications and education | `src/data/credentials.ts` |
| Navigation labels | `src/data/index.ts` |
| Portrait | `public/portrait.jpg`, and redraw its cut-out outline in `src/assets/portrait-mask.svg` |
| Link preview image | `resume/og.html`, then screenshot it to `public/og.png` (1200 x 630) |
| Career chapters | `src/components/journey/chapters.ts` |
| Resume | `resume/resume.html`, then print it to `src/assets/Shanmugam_Ramasamy_Resume.pdf` (A4, no headers). The download name stays the same |

Everything in this repository is public, so keep private details, secrets and confidential work out of it.

## Still to do

- Case study for AI Director Studio
- Accessibility and performance audit
- Optional 3D avatar
