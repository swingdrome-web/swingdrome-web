# Swingdrome website

Website for **Swingdrome**, a choir project in the Madrid area with three choirs: Rock, Gospel and Akelarre. Its goal is simple: help people understand what Swingdrome is, find a choir and get in touch to join.

**Live site:** (https://www.swingdrome.com/)

> **En español:** esta es la web de Swingdrome, el proyecto de coros que dirige Nacho Kerbüs, con tres coros (Rock, Gospel y Akelarre) en Madrid, Rivas-Vaciamadrid y Alcalá de Henares. La web está en construcción.

## Status

Under construction. The domain shows an "under construction" page with a WhatsApp button and each choir's Instagram while the MVP is being built.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- [pnpm](https://pnpm.io)
- Prettier and ESLint
- Deployed on [Vercel](https://vercel.com)

## Key decisions

Every technical and project decision is recorded as a lightweight ADR (context, decision and consequences) in [`docs/decisions.md`](docs/decisions.md). Some highlights:

- **Mobile-first** ([ADR-008](docs/decisions.md#adr-008--mobile-first-design)): most visitors arrive on their phones from Instagram, WhatsApp and QR codes on posters.
- **Content separate from code** ([ADR-006](docs/decisions.md#adr-006--content-in-json-and-markdown-separate-from-code)): copy and schedules live in JSON, so a broken file fails the build instead of breaking the published site.
- **CSS-only animations** ([ADR-007](docs/decisions.md#adr-007--css-only-animations)): the content stays visible even if JavaScript is slow or fails.
- **Language by audience** ([ADR-019](docs/decisions.md#adr-019--language-by-audience)): the site is in Spanish for its visitors; code and docs are in English for developers.

## Getting started

Requirements: Node.js 20.9 or later and pnpm.

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command       | What it does                   |
| ------------- | ------------------------------ |
| `pnpm dev`    | Starts the development server  |
| `pnpm build`  | Builds the site for production |
| `pnpm start`  | Serves the production build    |
| `pnpm lint`   | Runs ESLint                    |
| `pnpm format` | Formats the code with Prettier |

## Project structure

```text
app/        Routes, layout and global styles
components/ Reusable components
content/    Site copy and data in JSON (in Spanish)
docs/       Decision log (ADRs)
public/     Static files, such as logos
```

## Workflow

- `main` is production: every merge into `main` is published to the domain.
- Work happens on `feat/`, `fix/` and `chore/` branches, one per task, each with a pull request and its own Vercel preview ([ADR-013](docs/decisions.md#adr-013--git-workflow-main-is-production)).
- Commits follow [Conventional Commits](https://www.conventionalcommits.org).
