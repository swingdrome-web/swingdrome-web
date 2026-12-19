# CLAUDE.md · Swingdrome website

@AGENTS.md

Project decisions, with their context and consequences, are in [`docs/decisions.md`](docs/decisions.md).

## The project

Informational website for **Swingdrome**, the choir project led by Nacho Kerbüs, with three choirs: **Rock, Gospel and Akelarre**, in Madrid, Rivas-Vaciamadrid and Alcalá de Henares.

- **Audience:** people who want to join.
- **Goal:** make it clear what it is, show the choirs with their schedules, and let people message on WhatsApp to join.
- **Tone:** casual and humorous. Nacho's idea is that "Swingdrome" is something contagious that "tiene cura: cantar en coro" ("has a cure: singing in a choir") (doses, pills, a protocol to get into the club).

## Current status

- Project created locally with `create-next-app`, on the `main` branch.
- **No remote yet.** There are already local commits on `main` (initial setup, pnpm, Prettier). The repo will be created empty in the choir's GitHub organization, once I set up the accounts with the director. Then the remote will be added and the first push made (steps in `SETUP-cuentas-y-despliegue.md`, outside the repo).
- Until then, work happens locally on `main`. Per-task branches start once the remote exists.

## Design and content: pending

- The design (colors, typefaces, animations, section order) and the copy **have not been validated with Nacho yet**.
- There is a provisional reference in the Claude Design canvas "Swingdrome · MVP" (page MVP 1, dark background, with a mobile version).
- Do not implement colors, copy or data (schedules, venues, prices) as final without confirming them. If something is missing, leave a `[PENDIENTE: …]` placeholder.

## Deployment

- **Vercel, Hobby plan,** with an account in the choir's name, which signs in with the choir's GitHub account.
- **Public repo** in the choir's GitHub organization; I am an owner of the organization and work with my personal account. It is public because, on the Hobby plan, Vercel only deploys other people's commits if the repo is public.
- Every push to `main` publishes to production; every push to another branch creates a preview with its own URL.
- **Domain:** it belongs to the director and is on Wix. It is connected at the end with an A record and a CNAME in Wix, without touching the email records.
- In the meantime, the site is available at the free `*.vercel.app` address.

## Stack and decisions

| Decision                                                    | Why                                                                                                            |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Next.js with App Router and TypeScript                      | HTML is generated at build time, which is good for SEO; it is the standard with React.                         |
| Tailwind v4 (tokens in `@theme`)                            | It is fast to write and colors stay centralized.                                                               |
| shadcn/ui only for complex interactive components           | For accessibility. I write the presentational components myself.                                               |
| Content in JSON (and MD for long texts), separate from code | Copy changes without touching components. A broken JSON fails the build and the published site stays the same. |
| CSS-only animations                                         | If JavaScript is slow or fails, the content is still visible (progressive enhancement).                        |
| Deployment on Vercel, Hobby plan                            | The repo is public in the choir's GitHub organization.                                                         |
| Vercel Web Analytics                                        | It does not use cookies, so no consent banner is needed.                                                       |

## Routes

- `/`: the home page.
- `/[coro]`: dynamic route for `rock`, `gospel` and `akelarre`.
  - `generateStaticParams` generates the three pages at build time.
  - `dynamicParams = false`.
  - `generateMetadata` gives each page its title and description.
- Routes that do not exist return a 404 with `app/not-found.tsx`. They do not redirect to the home page.

## Mobile-first

Most visits will come from mobile: from Instagram, WhatsApp and the QR codes on posters. That is why we design and code first for about 375 px wide, and then scale up.

- **Tailwind is already mobile-first.** Unprefixed classes apply to mobile, and `md:` or `lg:` apply from that width up. Mobile is not "fixed" afterwards with `max-width`.
- **Touch targets of at least 44 × 44 px,** and base text of 16 px or more.
- **Card grids:** one column on mobile and more columns from `md` or `lg`.
- **Menu:** on mobile, a drop-down menu (shadcn's `Sheet`), with the contact button always visible.
- **There is no hover on mobile.** Nothing important can depend on it: hover animations are an extra.
- **Images with `next/image` and `sizes`,** so mobile does not download desktop-sized photos.
- **On every pull request,** check on a real phone and in DevTools device mode.

## MVP tasks (one branch and one pull request per task)

1. `chore/setup-inicial`: Next, Tailwind, Prettier, this `CLAUDE.md` and the README. (Done locally on `main`, before having a remote.)
2. `chore/pagina-en-construccion`: merged into `main` so the domain shows something from the start.
3. `feat/layout-base`: header, footer, fonts and tokens.
4. `feat/contenido`: the choirs JSON, the requirements and the copy.
5. `feat/portada`: the home page sections and their animations.
6. `chore/seo-analytics`: metadata, `sitemap.ts`, `robots.ts`, JSON-LD (`MusicGroup`) and `<Analytics />`.
7. **Launch:** merge into `main` and check on mobile.

**After the MVP:**

- `feat/pagina-coro`: the `[coro]` route for each choir with its 404.
- concerts from Google Sheets (published CSV and `revalidate`);
- to validate with the director: gallery, FAQ with the price...

## Workflow

- `main` is production: every push to `main` is published to the domain. Work happens on branches with the `feat/`, `fix/` and `chore/` prefixes.
- Tasks: for now, in the "MVP tasks" list in this file. Once the repo exists in the choir's organization, they will move to issues with a GitHub Projects Kanban board created in the organization, and pull requests will include Closes #N.
- Every branch generates a preview on Vercel: check it before merging.
- Small commits in English that explain what was done and why.

## Don't

- Don't commit secrets or `.env` (the repo is public).
- Don't make up copy, data or prices: if something is missing, a `[PENDIENTE: …]` placeholder.
- Don't use emojis in the UI: icons are SVG with `aria-hidden="true"`.
- Don't put text inside images. Every image has a descriptive `alt`.
