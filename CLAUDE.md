# Rajendra Process website

@AGENTS.md

## Overview

Marketing website for Rajendra Process, a self-adhesive label and sticker supplier in Bengaluru (founded 1996). It replaces a Wix site. It follows the section layout of mahaveerpapers.com with Rajendra's own palette, copy and products. It has an enquiry form and a retrieval-only chatbot (placeholder name: Chipku).

**Current phase (2026-12-01): documentation first.** The user will send requirements before any more building. Do not start features until they arrive.

## Stack

- **Frontend (`frontend/`)**: Vite 6, React 19, TypeScript 5 (strict), Tailwind CSS v4 (`@tailwindcss/vite`, theme in `frontend/src/index.css`), React Router 7, Vitest 3.
- **Backend (`backend/`)**: Node.js, Express 5, TypeScript 5 (strict), Zod 4, Prisma 6 + PostgreSQL, Vitest 3 + Supertest.

## Commands (Windows, PowerShell)

| Command | Purpose |
|---|---|
| `npm --prefix frontend run dev` | Frontend dev server on http://localhost:5173 |
| `npm --prefix frontend run typecheck` | Frontend TypeScript check |
| `npm --prefix frontend run lint` | Frontend ESLint |
| `npm --prefix frontend test` | Frontend Vitest tests |
| `npm --prefix frontend run build` | Frontend production build (`frontend/dist/`) |
| `npm --prefix backend run dev` | Backend dev server on http://localhost:4000 |
| `npm --prefix backend run typecheck` | Backend TypeScript check |
| `npm --prefix backend run lint` | Backend ESLint |
| `npm --prefix backend test` | Backend unit & API tests |
| `npm --prefix backend run build` | Backend TypeScript build (`backend/dist/`) |

Run type check, lint, tests and build before reporting code work as done.

## Conventions

- Import with `@/` (maps to `src/`).
- Brand and contact values come from `src/lib/site-config.ts`. Some copy still repeats them as text: see `docs/product/content-and-todos.md`.
- List content (catalogue, applications, blog, FAQs, Q&A) lives in `src/data/`. Page copy is inline in the pages.
- Reuse the components in `src/components/ui.tsx`.
- Use palette tokens (`bg-card`, `text-accent`), not hex values.
- Mark missing client content with `<Todo>`, `<ImagePlaceholder>` or a `TODO:` string. Never invent claims: certifications, delivery times, minimum orders, stock, specifications.
- Server components by default. Client components today: header, chat widget, enquiry form.

## Key decisions

Full list with reasons: `docs/architecture/decisions.md`.

- Only the layout is borrowed from Mahaveer Papers.
- Stitch is dropped. There is no external design file; design happens in the repo.
- The chatbot is retrieval-only. It returns approved answers or a fallback. No LLM text.
- Fonts (Fraunces, Manrope) are provisional.
- Footer copyright year 2027 is intentional, confirmed by the client.

## Pitfalls

- **Never copy Mahaveer text, images, product photos or product names.**
- **The contact form is POST-only.** Never add a GET form or put personal data in a URL. Keep `method="post"` and the submit button that stays disabled until hydration.
- **Never make the chatbot generate answers.**
- `data/enquiries.jsonl` holds personal data. It is git-ignored. Never commit, paste or share it. Testing the enquiry API writes to it unless `ENQUIRY_STORE_PATH` points elsewhere.
- With `cacheComponents`, `generateStaticParams` must return at least one entry. Unpublishing every product would break the build (per the bundled Next docs).
- Some unknown URLs return status 200 with the "Page not found" page. See `docs/architecture/architecture.md`.
- The chatbot tokenizer splits Hindi (Devanagari) words at vowel signs. Fix it before adding Devanagari Q&A.
- Windows paths: the project is at `E:\Dicken JSD-I\Projects\Rajdendra-Process`. "Rajdendra" is the real folder spelling; the brand is "Rajendra". The path has spaces, so quote it.
- The folder is not a git repository. Do not run `git init` or commit unless asked. `rajendra-process.bundle` holds only two backend-stage commits, not the frontend or these docs.
- `.gitignore` ignores `.env*`, so an `.env.example` would need a `!.env.example` rule. No such file exists now.

## Documentation

- `docs/product/business-context.md`: client, old site, reference site, permissions
- `docs/architecture/architecture.md`: routes, data flow, rendering, limits
- `docs/architecture/api-reference.md`: `/api/enquiry`, `/api/chat`
- `docs/product/content-and-todos.md`: client input needed, open technical items
- `docs/product/design-system.md`: palette, fonts, section layout, components
- `docs/product/chatbot.md`: retrieval, dataset, tuning
- `docs/operations/deployment-and-hardening.md`: pre-production plan
- `docs/architecture/decisions.md`: decisions log
- `docs/operations/lessons-learned.md`: problems met and what to do next time
- `.claude/skills/`: `add-product-or-category`, `add-page-or-section`, `update-chatbot-qa`, `release-checklist`

When code changes, update the matching doc in the same task.
