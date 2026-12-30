# ✦ Dehemi Wijesuriya — Developer Portfolio

> A personal developer portfolio where technology meets creativity.

A Next.js portfolio that brings together my profile, education, volunteering, technical skills, project work, articles and contact information. The architecture separates content, reusable UI and server-side functionality so the site can evolve without a complete redesign.

**Status:** Source available for review · Development in progress · Website publication on hold

[Profile](https://github.com/dehemi21nova) · [Deployment preparation](DEPLOYMENT.md)

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [How it works](#how-it-works)
- [System architecture](#system-architecture)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Installation](#installation)
- [Environment configuration](#environment-configuration)
- [Validation](#validation)
- [Deployment readiness](#deployment-readiness)
- [Troubleshooting](#troubleshooting)

## Overview

The portfolio is intended to showcase work and experience through a coherent, responsive web interface rather than a static résumé alone. Content is maintained independently from the page components to simplify ongoing updates.

## Features

| Section | Purpose |
| --- | --- |
| Home | Introduction, animated hero and CV link |
| About | Profile and developer background |
| Education | Academic history |
| Volunteering | Activities and volunteering experience |
| Portfolio | Featured projects and dedicated design/development listings |
| Skills | Technical and professional skill presentation |
| Articles | Blog overview and dedicated article listing |
| Contact | Form interface and server-side email handler |

## How it works

### Page composition and content

`app/page.tsx` assembles the home page from individual sections in `components/sections/`. Shared navigation and footer components define the surrounding layout. Content modules in `data/` hold profile, education, projects, skills, volunteering and articles.

### Project and article navigation

- The home page includes featured project and blog sections.
- Dedicated project routes provide separate design and development listings.
- The articles route provides a focused list of article content.
- Reusable cards and filters keep the presentation consistent across project listings.

### Contact form

1. The visitor completes the contact form.
2. The browser sends form fields to `POST /api/contact`.
3. The server checks field types, presence, lengths and email format.
4. Nodemailer sends the message through Gmail SMTP when server credentials are configured.
5. The API returns a success or error response, which the interface uses for feedback.

The current implementation requires anti-abuse protection before enabling public email delivery. No working email integration is claimed until configuration and delivery are tested.

## System architecture

```mermaid
flowchart TD
    A[Visitor browser] --> B[Next.js App Router]
    B --> C[Page and section components]
    D[Typed content modules] --> C
    C --> E[Rendered portfolio]
    A -->|Contact submission| F[POST api contact]
    F --> G[Input validation]
    G --> H[Nodemailer]
    H --> I[Gmail SMTP]
```

## Technology stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Framework | Next.js 16 | App Router, page rendering and server routes |
| UI | React 19 | Component-based interfaces |
| Language | TypeScript | Typed application source |
| Styling | Tailwind CSS 4, CSS | Layout and visual design |
| Motion libraries | Motion, GSAP, Lenis | Animation and scrolling tools included in the project |
| Icons | Lucide React, React Icons | Interface icons |
| Contact service | Nodemailer | Server-side email delivery |
| Quality | ESLint, TypeScript, GitHub Actions | Linting, validation and dependency review |

See [package.json](package.json) for the exact installed version ranges.

## Project structure

```text
dehemi-portfolio/
├── app/
│   ├── api/contact/route.ts
│   ├── articles/
│   ├── projects/
│   │   ├── design/
│   │   └── development/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── animations/
│   ├── blog/
│   ├── layout/
│   ├── projects/
│   ├── sections/
│   └── ui/
├── data/
├── public/images/
├── .github/workflows/
├── .env.example
├── DEPLOYMENT.md
├── package.json
└── README.md
```

## Installation

### Requirements

- Node.js 24, matching the repository CI workflow
- npm
- Git

```bash
git clone https://github.com/dehemi21nova/dehemi-portfolio.git
cd dehemi-portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment configuration

Copy [`.env.example`](.env.example) to `.env.local` when configuring email delivery.

| Variable | Purpose |
| --- | --- |
| `GMAIL_USER` | Server-side Gmail account |
| `GMAIL_APP_PASSWORD` | Dedicated Gmail SMTP app password |

Never commit actual credentials or use a `NEXT_PUBLIC_` prefix for these variables. The portfolio can be explored locally without sending a contact message.

## Validation

```bash
npm run lint
npm run build
npx tsc --noEmit
npm audit --audit-level=high
npm start
```

The GitHub Actions workflow runs linting, building and a separate dependency audit. Review [Actions](https://github.com/dehemi21nova/dehemi-portfolio/actions) for current results. No test result is asserted by this document.

## Deployment readiness

The site is not being deployed at this stage. Review the [deployment guide](DEPLOYMENT.md) when publication is authorized.

| Asset or requirement | Status |
| --- | --- |
| Profile photo | Supplied |
| Hero artwork | Additional asset required |
| Individual project screenshots | Additional assets required |
| CV PDF | Pending; existing CV button retained |
| Contact abuse protection and SMTP verification | Pending |
| Production publication | On hold |

Actual interface screenshots can be added to the README after capturing the running application. The existing portrait is not presented as an application screenshot.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Dependency installation fails | Use the recommended Node.js version and the committed lockfile. |
| Missing image | Match the configured source path to an actual file under `public/`. |
| CV link does not download | Add the approved CV at `public/documents/cv.pdf` when it is ready. |
| Contact form does not send | Check server-only SMTP variables and review the server error safely. |
| Build fails | Review the local build output and the newest CI check. |

## Developer

**Dehemi Wijesuriya** · [GitHub](https://github.com/dehemi21nova)
