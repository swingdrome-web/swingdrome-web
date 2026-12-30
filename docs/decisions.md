# Decision log

Technical and project decisions for the Swingdrome website, in lightweight ADR format: context, decision and consequences.

- Decisions are never deleted. If one changes, it is marked as **Superseded by ADR-XXX** and a new one is added.
- Decisions 001 to 015 were made when the project started and were all recorded on 2026-12-13.
- Possible statuses: **Proposed**, **Accepted**, **Superseded**, **Rejected**.

## Index

| No. | Decision                                                  | Status                |
| --- | --------------------------------------------------------- | --------------------- |
| 001 | Next.js with App Router and TypeScript                    | Accepted              |
| 002 | pnpm as the package manager                               | Accepted              |
| 003 | Prettier with the Tailwind plugin                         | Accepted              |
| 004 | Tailwind v4 with tokens in `@theme`                       | Accepted              |
| 005 | shadcn/ui only for complex interactive components         | Accepted              |
| 006 | Content in JSON and Markdown, separate from code          | Accepted              |
| 007 | CSS-only animations                                       | Accepted              |
| 008 | Mobile-first design                                       | Accepted              |
| 009 | Static routes per choir and 404 for everything else       | Accepted              |
| 010 | Vercel Hobby with a public repo in the choir organization | Accepted              |
| 011 | Domain on Wix, connected at the end                       | Superseded by ADR-016 |
| 012 | Vercel Web Analytics                                      | Accepted              |
| 013 | Git workflow: `main` is production                        | Accepted              |
| 014 | "Under construction" page, not indexed until launch       | Superseded by ADR-017 |
| 015 | `CLAUDE.md` versioned in the repo                         | Accepted              |
| 016 | Domain connected from the start                           | Accepted              |
| 017 | "Under construction" page with WhatsApp, not indexed      | Accepted              |
| 018 | Public WhatsApp number                                    | Accepted              |
| 019 | Language by audience                                      | Accepted              |

---

## ADR-001 · Next.js with App Router and TypeScript

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** It is an informational website that needs to rank well in search engines and grow later (pages per choir, concerts).

**Decision.** Next.js with App Router and TypeScript.

**Consequences.**

- HTML is generated at build time, which is good for SEO and speed.
- It is the standard in the React ecosystem, with plenty of documentation.
- The installed version (16.x) brings changes from previous versions: check the documentation in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## ADR-002 · pnpm as the package manager

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** `create-next-app` generated the project with npm (`package-lock.json`).

**Decision.** Use pnpm. `package-lock.json` is deleted and `pnpm-lock.yaml` is versioned.

**Consequences.**

- Faster installs that take up less disk space.
- Vercel detects pnpm from the lockfile, with no configuration.
- Package managers must not be mixed: no `npm install` in this repo.

## ADR-003 · Prettier with the Tailwind plugin

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** We want consistent formatting and Tailwind classes in a predictable order.

**Decision.**

- Prettier with `prettier-plugin-tailwindcss`.
- The configuration lives in `.prettierrc`, at the repo root, with `tailwindStylesheet: "./app/globals.css"`.
- `pnpm-lock.yaml` is in `.prettierignore`.
- A `pnpm format` script.

**Consequences.**

- `.prettierrc` has to be at the repo root, because the `tailwindStylesheet` path is relative to it. At first it was in the parent folder and Prettier failed.
- ESLint (with `eslint-config-next`) does not need `eslint-config-prettier`, because its rules do not touch formatting.

## ADR-004 · Tailwind v4 with tokens in `@theme`

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** We need to write styles quickly and keep colors and fonts in one place.

**Decision.** Tailwind v4 with the design tokens defined in `@theme`, in `app/globals.css`.

**Consequences.**

- Changing a color or a font is done in a single place.
- The final values depend on validating the design with the director. Until then they are provisional.

## ADR-005 · shadcn/ui only for complex interactive components

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** Interactive components (drop-down menu, dialogs) are hard to make accessible by hand.

**Decision.** Use shadcn/ui only for complex interactive components, such as the `Sheet` for the mobile menu. Presentational components are written by hand.

**Consequences.**

- Accessibility of interactive parts is taken care of.
- Dependencies are only added when needed.

## ADR-006 · Content in JSON and Markdown, separate from code

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** Copy, schedules and venues will change more often than the code.

**Decision.** Content goes in JSON, and long texts in Markdown, outside the components.

**Consequences.**

- Changing copy does not require touching components.
- A broken JSON fails the build, so the published site stays the same and a broken version is never published.
- While a piece of data is missing, a `[PENDIENTE: …]` placeholder is left instead of making it up.

## ADR-007 · CSS-only animations

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** The tone of the site calls for some movement, but the content must always be visible.

**Decision.** Animations are done with CSS only (progressive enhancement).

**Consequences.** If JavaScript is slow or fails, the content is still visible.

## ADR-008 · Mobile-first design

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** Most visits will come from mobile: Instagram, WhatsApp and the QR codes on posters.

**Decision.**

- We design and code first for about 375 px wide, and then scale up with `md:` and `lg:`.
- Touch targets of at least 44 × 44 px and base text of 16 px or more.
- Nothing important depends on hover.
- Images use `next/image` and `sizes`.

**Consequences.**

- Mobile is not "fixed" afterwards with `max-width`.
- On every pull request, the site is checked on a real phone and in DevTools device mode.

## ADR-009 · Static routes per choir and 404 for everything else

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** There are three choirs (Rock, Gospel and Akelarre) and each one deserves its own page.

**Decision.**

- The home page is at `/` and each choir at `/[coro]`, with `generateStaticParams`, `dynamicParams = false` and `generateMetadata` per choir.
- Routes that do not exist return a 404 with `app/not-found.tsx`. They do not redirect to the home page.

**Consequences.**

- The three pages are generated at build time.
- URLs that do not exist are real 404s, which search engines interpret correctly.

## ADR-010 · Vercel Hobby with a public repo in the choir organization

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** We need free hosting with previews per branch. On the Hobby plan, Vercel only deploys other people's commits if the repo is public.

**Decision.**

- The Vercel account is in the choir's name and signs in with the choir's GitHub account.
- The repo is public, in the choir's organization.
- Every push to `main` publishes to production, and every branch has its preview.

**Consequences.**

- Secrets and `.env` files are never committed.
- Personal notes are in `.gitignore`.

## ADR-011 · Domain on Wix, connected at the end

- **Date:** 2026-12-13
- **Status:** Superseded by [ADR-016](#adr-016--domain-connected-from-the-start)

**Context.** The domain belongs to the director and is registered on Wix.

**Decision.** In the meantime the `*.vercel.app` address is used. The domain is connected at the end with an A record and a CNAME in Wix, without touching the email records.

**Consequences.** The domain's email keeps working as before.

## ADR-012 · Vercel Web Analytics

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** We want to know how many visits there are and where they come from, without a cookie banner.

**Decision.** Vercel Web Analytics (`<Analytics />`), which does not use cookies.

**Consequences.** No consent banner is needed. It is added in the `chore/seo-analytics` task.

## ADR-013 · Git workflow: `main` is production

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.** Every push to `main` is published to the domain.

**Decision.**

- Work happens on branches with the `feat/`, `fix/` and `chore/` prefixes, one per task, with its pull request.
- Commits are small, in English and follow Conventional Commits.
- Until the remote exists, work happens locally on `main`.

**Consequences.**

- Every branch has a preview on Vercel that is checked before merging.
- Once the repo exists, tasks will move to issues with a GitHub Projects board.

## ADR-014 · "Under construction" page, not indexed until launch

- **Date:** 2026-12-13
- **Status:** Superseded by [ADR-017](#adr-017--under-construction-page-with-whatsapp-not-indexed)

**Context.**

- The first deploy on Vercel cannot show the Next template.
- The site will first be on `*.vercel.app`, and the final domain is connected later.
- If Google indexes now, searching for "Swingdrome" could show the provisional text or the vercel.app address for weeks.

**Decision.**

- A "Próximamente" (coming soon) page with already confirmed data: the name, the three choirs and the venues.
- Instagram links per choir, hidden while the account is missing.
- `robots: { index: false, follow: false }` metadata in the layout.
- `robots.ts` with disallow is not used, because it would stop Google from reading the noindex and it could still index the URL.

**Consequences.** The noindex has to be removed at launch, in the `chore/seo-analytics` task.

## ADR-015 · `CLAUDE.md` versioned in the repo

- **Date:** 2026-12-13
- **Status:** Accepted

**Context.**

- `CLAUDE.md` gives Claude Code context about the project, its rules and its tasks.
- It was in the parent folder, outside git.

**Decision.**

- Move `CLAUDE.md` to the repo root.
- Import `AGENTS.md` (instructions generated by Next) with `@AGENTS.md`.
- Personal notes (`APRENDIZAJE.md`, `CLAUDE-personal.md`, `SETUP-cuentas-y-despliegue.md`) stay outside, in `.gitignore`.

**Consequences.**

- Anyone who collaborates has the same context.
- Since the repo is public, `CLAUDE.md` cannot contain secrets or private data.

## ADR-016 · Domain connected from the start

- **Date:** 2026-12-20
- **Status:** Accepted
- **Supersedes:** [ADR-011](#adr-011--domain-on-wix-connected-at-the-end)

**Context.**

- ADR-011 planned to connect the domain at launch and use `*.vercel.app` in the meantime.
- In the end, the domain was connected while setting up Vercel, at the start of the project.

**Decision.**

- The director's domain, registered on Wix, points to Vercel from the start, with an A record and a CNAME.

**Consequences.**

- Every merge into `main` is visible on the final domain, so `main` must always show something presentable: first the "under construction" page (ADR-017), then the MVP.
- The noindex from ADR-017 matters even more: the provisional page is on the real domain.

## ADR-017 · "Under construction" page with WhatsApp, not indexed

- **Date:** 2026-12-20
- **Status:** Accepted
- **Supersedes:** [ADR-014](#adr-014--under-construction-page-not-indexed-until-launch)

**Context.**

- ADR-014 defined a "Próximamente" (coming soon) page with no way of contacting the choir.
- The domain is already connected (ADR-016), so people arriving from posters and Instagram land on this page and need a way to join now.

**Decision.**

- An "under construction" page with already confirmed data: the name, the three choirs and the venues.
- A WhatsApp call to action to join, once the number can be published (ADR-018).
- Instagram links per choir, hidden while the account is missing.
- `robots: { index: false, follow: false }` metadata in the layout.
- `robots.ts` with disallow is not used, because it would stop Google from reading the noindex and it could still index the URL.

**Consequences.**

- The page is useful on its own: visitors can get in touch before the full site exists.
- The noindex has to be removed at launch, in the `chore/seo-analytics` task.

## ADR-018 · Public WhatsApp number

- **Date:** 2026-12-20
- **Status:** Accepted (2026-12-24)

**Context.**

- The WhatsApp call to action (ADR-017) needs a `wa.me/` link, which contains the phone number in plain text.
- Bots collect phone numbers from public websites, which leads to spam.
- The repo is public: a number committed once stays in the git history, even if it is deleted later.
- Hiding the number with JavaScript does not help: it still ends up in the HTML and in the repo.
- The director already publishes this number in the choir's Instagram posts, so it is public anyway.

**Decision.**

- Publish the number the director already uses on Instagram, in `content/contact.json`.
- It is stored as digits only, with the country code and without `+`, as `wa.me/` requires. The link is built in code.

**Consequences.**

- The real number is in the repo and its history. Making the site public adds little exposure, because the number was already public.
- If the number changes, only the JSON changes.

## ADR-019 · Language by audience

- **Date:** 2026-12-20
- **Status:** Accepted

**Context.**

- The site's visitors, the choir and the director speak Spanish, and the choir is in Spain.
- The technical side of the repo is read by developers, including potential employers reviewing the project as a portfolio.

**Decision.**

- **Spanish:** the site's copy, the files in `content/` and the `[PENDIENTE: …]` placeholders.
- **English:** code, commits, branch names, `CLAUDE.md`, `docs/decisions.md` and the `README.md`.
- The `README.md` includes a short paragraph in Spanish for visitors who come from the choir.

**Consequences.**

- Each part is written for the people who read it.
- Branch names in the MVP task list are renamed to English.
- Quotes and site copy mentioned in the docs stay in Spanish, with a translation in brackets when needed.

## ADR-020 · Mobile menu with the native Popover API

- **Date:** 2026-12-29
- **Status:** Proposed

**Context.** ADR-005 gave shadcn's `Sheet` as the example for the mobile menu. The menu has three links, and `Sheet` would bring in shadcn/ui and its dependencies just for that.

**Decision.** Build the mobile menu with the browser's native `popover` attribute. ADR-005 still applies to components the browser does not solve.

**Consequences.**

- No new dependencies. The browser handles opening, `Escape`, tapping outside and the expanded state for screen readers.
- It opens even before JavaScript loads. JavaScript only closes it after choosing a link.
- The page behind the menu is not blocked, unlike with a modal dialog. For three links that is acceptable.
