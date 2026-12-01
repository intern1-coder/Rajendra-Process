# Rajendra Process website

Marketing website for Rajendra Process (self-adhesive labels and speciality stickers), built with Vite, React, TypeScript and Tailwind CSS v4 (`frontend/`) and Node.js, Express, TypeScript and PostgreSQL/Prisma (`backend/`).

## Status (2026-12-01)

- Backend (`backend/`): Express API (`/api/health`, `/api/enquiry`, `/api/chat`), Prisma schema + initial migration + seed script.
- Frontend (`frontend/`): Vite + React Router pages, `EnquiryForm`, `Chatbot`, `robots.txt`, `sitemap.xml`. Much of the content is still marked TODO.
- Not production-ready. See [deployment and hardening](docs/operations/deployment-and-hardening.md).

## Getting started

```bash
# Backend
npm --prefix backend install
npm --prefix backend run prisma:generate
npm --prefix backend run dev          # http://localhost:4000

# Frontend
npm --prefix frontend install
npm --prefix frontend run dev         # http://localhost:5173
```

## Project layout

```
frontend/
  src/
    pages/        HomePage, AboutPage, ProductsPage, CategoryPage, ContactPage, legal pages, NotFoundPage
    components/   SiteHeader, SiteFooter, Chatbot, EnquiryForm, LegalDraft, PageMeta, Ui
    data/         catalogue.ts
    lib/          siteConfig.ts
backend/
  prisma/         schema.prisma, migrations/, seed.ts
  data/           catalogue.json, qa-dataset.json
  src/
    routes/       health.ts, enquiry.ts, chat.ts
    lib/          prisma.ts, rateLimit.ts, siteConfig.ts, chatbot/, enquiry/
    __tests__/    unit and API tests
docs/             architecture/, operations/, product/, REFERENCE_FILE_STRUCTURE.md
.claude/skills/   task guides for Claude Code
```

## Documentation

| Document | Contents |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Overview, commands, conventions, pitfalls |
| [Business context](docs/product/business-context.md) | Client, old site, reference site |
| [Architecture](docs/architecture/architecture.md) | Routes, data flow, rendering, limits |
| [API reference](docs/architecture/api-reference.md) | Enquiry and chat endpoints |
| [Content and TODOs](docs/product/content-and-todos.md) | Client input needed, open items |
| [Design system](docs/product/design-system.md) | Palette, fonts, layout |
| [Chatbot guide](docs/product/chatbot.md) | Dataset and tuning |
| [Deployment and hardening](docs/operations/deployment-and-hardening.md) | Launch plan |
| [Decisions log](docs/architecture/decisions.md) | What was decided and why |
| [Lessons learned](docs/operations/lessons-learned.md) | Problems met so far |

## Configuration

One optional variable, which can be set in `.env.local`:

- `ENQUIRY_STORE_PATH`: file that enquiries are written to (default `data/enquiries.jsonl`, git-ignored, contains personal data).

## Open items

- 2 critical and 1 moderate npm audit findings, all from development test tooling. Not fixed.
- Some unknown URLs return status 200 instead of 404.
- The folder is not a git repository.
- The chatbot tokenizer does not handle Hindi (Devanagari) text correctly.

Full list: [Content and TODOs](docs/product/content-and-todos.md).
