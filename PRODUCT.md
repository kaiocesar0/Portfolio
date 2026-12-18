# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and tech leads evaluating Kaio Cabral for a developer role. They arrive from a LinkedIn profile, a CV link or a shared message, usually skimming on desktop between other candidates, sometimes on a phone. Their job: decide in seconds who this person is, what he builds, at what level, and whether to reach out.

## Product Purpose

Personal portfolio of Kaio Cabral, full stack developer and Assessor de Tecnologia at the Defensoria Pública de Santa Catarina (DPESC), living in São José, SC. It exists to turn a skim into a conversation: the visitor leaves knowing his role, his best work and how to contact him. Success means a recruiter or tech lead can name his current role, one project and one reason to call him after the first visit, and can reach him by e-mail or LinkedIn without hunting.

## Positioning

The same portfolio exists in four universes: the visitor can switch the entire site between four aesthetics, each born from something that moves Kaio (coffee, the places he has lived in RJ, MG and SC, craft, and cinema). The content stays the same in all four. The switching shows the claim behind the site: a developer with an artistic eye who sweats the detail. He came from a non-tech path (young apprentice, retail team lead, support, QA) to development, so he tests what he builds and thinks about the people using it.

## Operating Context

- Visitors compare it against other developer portfolios. One reference the user named is conantorres.dev, a colleague's portfolio: a professional finish, key facts visible up front, light motion, recommendations.
- Shared as a link (Open Graph preview per universe) and opened cold.
- Deployed on Vercel; content lives in typed TypeScript files, no CMS.

## Capabilities and Constraints

- Four switchable universes with a persistent choice (cookie read on the server, no flash), shareable as `/?universo=<id>`, working without JavaScript. The user likes the four-universe idea and the artistic side; everything else, including each universe's look, page structure and sections, may be replaced, from scratch if needed.
- Never publish a phone number.
- Stack in place: Next.js 16 App Router, TypeScript strict, Tailwind CSS v4, pnpm, Vitest, Playwright + axe.
- Portuguese (pt-BR) content.

## Evidence on Hand

- Projects with real screenshots in `public/images/`: Confraria do Café (internal coffee stock/rotation app, 15 people using it daily, spec plus 24 ADRs, code on GitHub); new official DPESC website (built from scratch on an institutional Design System he also created); TabNews clone (curso.dev course, 14 integration suites).
- PROEX: an important internal DPESC system that manages the public defenders' extraordinary work. Can be shown; Kaio's role, scope and screenshots are still to be provided. Other internal DPESC projects may follow.
- LinkedIn recommendations exist and can be shown; the text, names and photos are still to be collected.
- Profile photo: `public/images/fotoPerfil.jpg`.
- Career timeline in `src/content/experiencia.ts` (2018 to today).
- Not available: impact metrics per job beyond those already in content, certifications. Do not invent numbers, testimonials or claims.

## Product Principles

1. Who he is, in seconds: role, employer, city, face and contact visible without scrolling.
2. Prove, don't claim: real screens, real usage numbers, real people recommending him.
3. Care shows in the detail: finish, motion and microinteractions are part of the argument, not decoration.
4. The universes are the signature: switching must feel like an event, never a gimmick that hides content.

## Accessibility & Inclusion

Contrast at least 4.5:1 for text (3:1 for large text) in every universe; touch targets at least 44 px; visible focus; respect `prefers-reduced-motion`; artwork never behind text. These are covered by existing tests.
