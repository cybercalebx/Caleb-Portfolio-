# CLAUDE.md

Guidance for Claude Code (or any AI agent) working in this repository.

## Project

Portfolio for Caleb Andrew Omojowo: automation and cybersecurity, with web development as a supporting skill.
Next.js 16 (App Router) + TypeScript. No CSS framework. GSAP (ScrollTrigger) is the only animation dependency.

Creative direction: "Living Systems / Signal Path". Graphite sections are systems at work, paper sections explain them.
One accent (lime `--lime`) for things that run, one signal (`--alert`) for things that fail. Use both sparingly.

## Architecture

- `lib/content.ts` — every piece of copy, link, project, certificate and the `CV_URL`. Edit content here only.
- `app/globals.css` — the whole design system (tokens at the top, then one block per section, then responsive and reduced-motion rules).
- `app/page.tsx` — composes the sections.
- `components/`
  - `Chrome.tsx` — nav, mobile menu, scroll rail, and the `[data-reveal]` observer. Sections declare `data-tone="dark|light"`; the nav adapts.
  - `Hero.tsx` + `HeroNetwork.tsx` — canvas simulation (FIG.01). Pauses off-screen, static under reduced motion.
  - `Automation.tsx` — pinned GSAP workflow (FIG.02) on desktop; vertical pipeline on mobile.
  - `Security.tsx` — CSS-driven topology (`data-phase` 0–4) pinned on desktop, stepper on mobile (FIG.03), tool matrix, audit excerpt, labs.
  - `Projects.tsx` + `LivePreview.tsx` — each project has its own layout. LivePreview shows screenshots and/or a lazily loaded, scaled live iframe.
  - `About.tsx` — About and Credentials (with the CV slot).
  - `Contact.tsx` — form posting to `app/api/contact/route.ts` (nodemailer; needs SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, optional TO_EMAIL).
  - `Assistant.tsx` — rule-based FAQ assistant + WhatsApp hand-off.
- `lib/gsap.ts` — registers ScrollTrigger once; `PIN_QUERY` decides when pinned scenes run (≥1024px, no reduced motion).

## Rules for content

- Never invent projects, results, clients or live data. Simulations must be labelled as simulations.
- Caleb is a Marketing Team Member at Automation Prime Africa, not founder or CEO.
- APA Shield results are currently simulated client-side; say so wherever results are described.

## Common tasks

- Add the CV: put the PDF in `public/docs/` and set `CV_URL` in `lib/content.ts`.
- Add project screenshots: save a 1440×900 WebP in `public/projects/` and add it to that project's `shots` in `lib/content.ts`.
- New section: add it to `NAV`, give the `<section>` an `id` and `data-tone`.

## Commands

```bash
npm run dev     # local dev server
npm run build   # production build
npm run lint    # eslint
```
