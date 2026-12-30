# Deployment readiness

This portfolio is a Next.js application with a server-side contact form. It needs a Node.js-compatible deployment, not a static-only export, to support the contact API.

## 1. Validate the code

Use Node.js 24, matching the CI workflow.

```bash
npm ci
npm run lint
npm run build
npx tsc --noEmit
npm start
```

Check the CI run on the pull request. Do not deploy until the production build succeeds.

## 2. Supply missing public assets

The supplied profile portrait is now included in the review branch. The other active source references still need real, approved files before launch:

| Expected location | Purpose |
| --- | --- |
| `public/images/profile.jpeg` | Profile portrait — supplied |
| `public/images/neon-cyber-woman.webp` | Hero artwork |
| `public/images/projects/bubly-mockup.png` | Project card artwork |
| `public/documents/cv.pdf` | CV download |

Use assets you have permission to publish. Check the CV for contact details or other personal information you do not intend to share publicly. Update the source references if the final filenames differ. The project cards currently reference the same mockup; review each card for its correct original screenshot.

## 3. Configure the contact form

Copy `.env.example` to `.env.local` for local use. Configure the following **server-side** environment variables in the hosting provider's secret settings when deploying:

| Variable | Purpose |
| --- | --- |
| `GMAIL_USER` | Gmail account that sends and receives portfolio messages |
| `GMAIL_APP_PASSWORD` | Dedicated Gmail app password for SMTP |

Do not paste credentials into commits, documentation, or public messages. Do not prefix these values with `NEXT_PUBLIC_`. Regenerate an app password if it is ever exposed.

The existing contact endpoint validates field types and lengths but does not implement a durable rate limiter or anti-bot checks. Before enabling email delivery on a public site, add abuse protection and verify the endpoint does not send unsolicited or duplicate mail. Until configured, the form cannot deliver messages successfully. Do not enter production secrets in the pull request's CI workflow.

## 4. Choose a host

Choose a platform that can build and run the existing Next.js version with a Node.js runtime. Keep the source repository private unless you deliberately approve making it public. A public deployment exposes the site's rendered content and public assets even when the source repository is private.

Use the repository's build command (`npm run build`) and configure its server environment. Do not use production credentials in a public preview deployment.

## Launch checklist

- [ ] CI passes; review the pull request before merging.
- [x] Add the supplied profile portrait.
- [ ] Upload approved hero artwork, project images and public CV.
- [ ] Review profile, education, project, article and contact information for accuracy and consent.
- [ ] Verify navigation, responsive layout, image loading and CV download.
- [ ] Add contact form abuse protection and configure server credentials only in provider settings.
- [ ] Test the form with an authorized test message and confirm receipt.
- [ ] Review dependencies and security findings before release.
- [ ] Verify the deployed site over HTTPS on mobile and desktop.

This file documents deployment preparation; it does not claim the site has been deployed or that its CI, security checks, or contact form have passed.
