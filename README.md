# Syed Mohammad Rayees — DevOps, Cloud & Infrastructure Portfolio

A recruiter-focused, production-ready developer portfolio built with React, TypeScript, Vite, Tailwind CSS, Motion, and Lucide Icons, ready for Vercel auto-deployment as well as Docker and Nginx hosting.

## Key Features

- **30-Second Recruiter Snapshot**: Bento-grid overview highlighting 6 months of DevOps internship experience, core infrastructure skills, target entry-level roles, academic credentials, and honest learning focus (Python & Django).
- **AI-Agent-Inspired Workflow Visualizer**: Illustrative simulation showing how GitHub webhooks, Gitleaks, Maven, SonarQube, Docker, Trivy, Jenkins, Azure VMs/VNet, and Nginx work together (explicitly marked as conceptual/simulated).
- **Interactive Project Case Studies**: Expandable modals with plain-language summaries, problems addressed, clickable SVG architecture diagrams, technical implementation details, and deployment workflows.
- **Centralized Content Config**: All portfolio data lives in `src/data/portfolio.ts` and `src/data/types.ts` for easy maintenance without editing UI components.
- **Dark & Light Themes + Accessibility**: Respects `prefers-reduced-motion`, keyboard navigable dialogs/tabs, semantic landmarks, and Open Graph metadata.
- **Honest Contact Handling**: Uses `VITE_CONTACT_ENDPOINT` when configured, or falls back transparently to a pre-filled `mailto:` draft without faking delivery.

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── Syed_Mohammad_Rayees_Resume.pdf
├── src/
│   ├── components/            # Modular UI sections & interactive diagrams
│   ├── data/                  # Centralized portfolio content & TypeScript types
│   ├── test/                  # Vitest + React Testing Library suite
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── Dockerfile                 # Multi-stage Node build -> unprivileged Nginx runtime
├── docker-compose.yml         # Local / VM container orchestration with healthcheck
├── nginx.conf                 # Security headers, gzip, asset caching, /healthz & SPA fallback
├── vercel.json                # Vercel build, SPA rewrite & security/cache headers
└── vite.config.ts
```

## Local Development

### Prerequisites

- Node.js 20+ (tested on Node 22 / 26)
- npm 10+

### Setup & Run

```bash
npm install
npm run dev
```

Open the local Vite dev URL (typically `http://localhost:5173`).

### Quality Checks

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript strict check
npm test            # Vitest + Testing Library suite
npm run build       # Production build into dist/
npm run preview     # Preview production bundle locally
```

## Updating Portfolio Content

Edit `src/data/portfolio.ts`:

- Update `PROFILE` for contact links, `photoUrl` (optional portrait in `public/`), or `VITE_CONTACT_ENDPOINT`.
- Add individual `repoUrl` or `liveDemoUrl` fields on entries in `PROJECTS` when specific project repositories are published.
- Update `SKILL_CATEGORIES`, `EXPERIENCE_ITEMS`, `EDUCATION_ITEMS`, and `CERTIFICATION_ITEMS` directly in `src/data/portfolio.ts`.

## Production Deployment

### Option 1: Docker & Docker Compose (Recommended for Cloud VMs)

```bash
docker compose up -d --build
```

The container serves the built SPA on port `8080` with a built-in `/healthz` endpoint:

```bash
curl http://localhost:8080/healthz
```

### Option 2: Vercel (GitHub Auto-Deploy) or Netlify

`vercel.json` is preconfigured for zero-config GitHub → Vercel deployments:

1. Push to `main`: `git push origin main`
2. Import the GitHub repository in [vercel.com/new](https://vercel.com/new) — Vercel reads `vercel.json` (`npm ci`, `npm run build`, output `dist`, SPA rewrites, and security/asset headers).
3. Optional environment variable: `VITE_CONTACT_ENDPOINT` (e.g., a Formspree endpoint).

### Option 3: GitHub Pages

1. Set `base` in `vite.config.ts` to `'/<repo-name>/'` if deploying to a project subpath.
2. Build `dist/` locally (`npm run build`) and publish to GitHub Pages.

### Option 4: Linux VM with Nginx

1. Run `npm ci && npm run build`.
2. Copy `dist/*` to `/var/www/rayees-portfolio`.
3. Configure Nginx with `try_files $uri $uri/ /index.html;` (see `nginx.conf` for security headers and caching rules).
