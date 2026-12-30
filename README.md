# Dehemi Wijesuriya — Portfolio

My personal developer portfolio, built with Next.js, React, TypeScript and Tailwind CSS.

## Local development

### Prerequisites

- Node.js 24 (the version used by the CI workflow)
- npm
- Git

### Getting started

```bash
git clone https://github.com/dehemi21nova/dehemi-portfolio.git
cd dehemi-portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

| Directory | Purpose |
| --- | --- |
| `app/` | Next.js routes, pages, styles and API handlers |
| `components/` | Reusable interface components |
| `data/` | Profile, project, skill, education and article content |
| `public/images/` | Location for public portfolio images, when supplied |

## Validation and production

```bash
npm run lint
npm run build
npx tsc --noEmit
npm start
```

GitHub Actions validates dependency installation, linting and the production build on pull requests and pushes to `main`. The workflow does not deploy the site.

## Environment and deployment

Copy `.env.example` to `.env.local` if you need to configure the contact form. Keep actual service credentials in local environment files or the hosting provider's secret settings. Never commit API keys or passwords.

See [DEPLOYMENT.md](DEPLOYMENT.md) for the required public assets, environment setup, contact-form safeguards and launch checklist.
