# Malika Fanyzar Azzahra — Engineering Portfolio

> A bilingual, recruitment-focused portfolio for Malika Fanyzar Azzahra, an Information Systems graduate and web developer based in Ciamis, West Java.

## Project Identity

| Field | Details |
| --- | --- |
| **Name** | Malika Fanyzar Azzahra |
| **NPM** | **227007047** |
| **Academic background** | Information Systems, Universitas Siliwangi |
| **Location** | Ciamis, West Java, Indonesia |
| **Portfolio focus** | System analysis, web development, UI/UX design, Laravel, MySQL, and digital solutions |

## About the Portfolio

This project is a personal, recruitment-oriented engineering portfolio. Its content presents a system-first approach to digital work: translating requirements into flows, system structure, and implementation decisions. The portfolio uses an **Engineering Field Notes** visual system with a dossier-inspired layout, technical metadata, a natural portrait frame, project previews, experience records, and a bilingual ID/EN switcher.

The project is ready to run locally and can be connected to a new deployment after the source is uploaded to the preferred hosting project.

## Key Features

| Area | Implementation |
| --- | --- |
| **Responsive interface** | Optimised layouts for desktop and mobile screen sizes. |
| **Technical dossier design** | Numbered rails, `MA //` stamps, monospace metadata, fine grids, and controlled magenta/cyan signals. |
| **Motion system** | Right-to-left marquee, hero entrance motion, scroll-triggered section reveals, card stagger, and subtle visual movement. |
| **Accessibility** | Keyboard-accessible navigation, skip link, clear labels, and `prefers-reduced-motion` support. |
| **CV access** | A working **Download CV** action connected to the supplied CV file. |
| **Professional positioning** | Information Systems graduate and Web Developer positioning grounded in system analysis, UI/UX, Laravel, MySQL, and project experience. |

## Technology Stack

| Technology | Purpose |
| --- | --- |
| **React 19** | Component-based user interface. |
| **TypeScript** | Typed application source code. |
| **Vite** | Development server and production bundling. |
| **Tailwind CSS 4** | Base styling and utility support. |
| **Wouter** | Client-side route handling. |
| **Lucide React** | Interface icons. |
| **CSS animations** | Accessible motion built with `transform` and `opacity`. |

## Editing the Content

The main content is intentionally kept in one file so it is easy to update. Open `client/src/pages/Home.tsx` and edit the `content.id` and `content.en` objects. Update both language objects together when changing the name, summary, experience, education, projects, workshop list, email, or LinkedIn URL. The `ASSETS` object at the top of the same file contains the portrait, logo, and CV links.

The page is already configured with a language switcher in the header. The default language is English; change `useState<Language>("en")` if another default is preferred.

## Local Development

### Prerequisites

Install a current Node.js runtime and [pnpm](https://pnpm.io/).

### Run the Project

```bash
git clone https://github.com/maleecca/malikafanyzar.git
cd malikafanyzar
pnpm install
pnpm dev
```

The Vite development server will provide a local URL, normally at `http://localhost:3000`.

### Quality Checks and Production Build

```bash
# Run TypeScript checks
pnpm check

# Create a production build
pnpm build

# Run the built application
pnpm start
```

## Deploying to Vercel

This repository includes a `vercel.json` file so Vercel deploys the project as a **static Vite frontend**. The application build generates two outputs: a static client bundle in `dist/public` and a small Express entry point for the existing hosting runtime. Vercel should publish the static client bundle, not run the Express server.

When importing the repository into Vercel, use the following project settings. The committed `vercel.json` applies these values automatically; the table is included as a quick verification reference.

| Vercel setting | Value |
| --- | --- |
| **Framework Preset** | Other |
| **Install Command** | `pnpm install --frozen-lockfile` |
| **Build Command** | `pnpm build` |
| **Output Directory** | `dist/public` |
| **Node.js version** | 20.x or newer |
| **Production Branch** | `main` |

If an old deployment is still failing, redeploy the newest `main` commit after pulling the configuration update. Do not use `dist` as the output directory because the deployable static site is located in `dist/public`.

## Project Structure

```text
malika-portfolio/
├── client/
│   ├── index.html              # Page metadata and font configuration
│   └── src/
│       ├── pages/Home.tsx      # Portfolio content and UI structure
│       ├── index.css           # Visual system, responsiveness, and motion
│       └── components/         # Shared UI components
├── server/                     # Static production server entry point
├── shared/                     # Shared compatibility types and constants
└── README.md                   # Project documentation
```

## Content Integrity

The portfolio is intentionally written around identity details, experience, and projects supplied by Malika. The Gemini Unity Festival entry is presented as a workshop/certificate entry, with the supplied certificate linked from the portfolio. Future case studies, repository links, and live demos should only be added once the corresponding work is available for review.

## Contact

For opportunities or project discussion, contact Malika at [malikafanyzara34@gmail.com](mailto:malikafanyzara34@gmail.com), [WhatsApp](https://wa.me/6285877088810), [Instagram](https://www.instagram.com/maleycca), or [LinkedIn](https://www.linkedin.com/in/malika-fanyzar-azzahra-49873b292).

---

**Malika Fanyzar Azzahra · NPM 227007047**
