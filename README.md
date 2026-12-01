# Rajendra Process website

Marketing website for Rajendra Process (self-adhesive labels and speciality stickers), built with Next.js (App Router), TypeScript and Tailwind CSS.

## Status (2026-12-01)

- Backend: enquiry API and chatbot retrieval API.
- Frontend: first version of the pages and the chat widget. Much of the content is still marked TODO.
- Not production-ready. See [deployment and hardening](docs/operations/deployment-and-hardening.md).
- Current phase: documentation. New requirements are awaited before more building.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # unit tests
npm run build        # production build
npm run start        # serve the build
```

## Project layout

```
src/
  app/          pages, layout, globals.css, api/chat, api/enquiry
  components/   header, footer, chat widget, enquiry form, text page, UI components
  data/         catalogue, applications, blog, FAQs, chatbot Q&A
  lib/          site config, enquiry schema and store, chatbot retrieval, rate limiter
tests/          vitest unit tests
docs/           project documentation
.claude/skills/ task guides for Claude Code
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
