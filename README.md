# Caleb Andrew Omojowo — Portfolio

Living Systems: automation × cybersecurity. Built with Next.js (App Router), TypeScript and GSAP.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

Set these environment variables (locally in `.env.local`, or in Vercel → Project → Settings → Environment Variables):

```
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
TO_EMAIL=andrewcaleb608@gmail.com
```

Without them the form shows a friendly "email me directly" message.

## Editing content

All copy, links, projects and certificates live in `lib/content.ts`. To publish the CV, add the PDF to `public/docs/` and set `CV_URL`.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new).
