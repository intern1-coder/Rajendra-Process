# Stack Migration Plan

This document describes the migration from a single Next.js 16 application to a separated Vite + React frontend and Node.js + Express + Prisma + PostgreSQL backend.

## 1. Target Folder Tree

```text
.
├── .claude/
│   └── skills/
├── .gitignore
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── docs/
│   ├── REFERENCE_FILE_STRUCTURE.md
│   ├── architecture/
│   │   ├── api-reference.md
│   │   ├── architecture.md
│   │   ├── decisions.md
│   │   └── migration-plan.md
│   ├── operations/
│   │   ├── deployment-and-hardening.md
│   │   └── lessons-learned.md
│   └── product/
│       ├── business-context.md
│       ├── chatbot.md
│       ├── content-and-todos.md
│       └── design-system.md
├── backend/
│   ├── .env.example
│   ├── eslint.config.mjs
│   ├── package.json
│   ├── tsconfig.json
│   ├── vitest.config.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── seed.ts
│   │   └── migrations/
│   │       └── <timestamp>_init/
│   │           └── migration.sql
│   ├── data/
│   │   ├── catalogue.json
│   │   └── qa-dataset.json
│   └── src/
│       ├── app.ts
│       ├── server.ts
│       ├── config/
│       │   └── env.ts
│       ├── lib/
│       │   ├── prisma.ts
│       │   ├── rateLimit.ts
│       │   ├── siteConfig.ts
│       │   ├── chatbot/
│       │   │   ├── knowledge.ts
│       │   │   └── retrieval.ts
│       │   └── enquiry/
│       │       ├── schema.ts
│       │       └── store.ts
│       ├── routes/
│       │   ├── chat.ts
│       │   ├── enquiry.ts
│       │   └── health.ts
│       └── __tests__/
│           ├── api.test.ts
│           ├── enquiry.test.ts
│           └── retrieval.test.ts
└── frontend/
    ├── .env.example
    ├── eslint.config.mjs
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── vitest.config.ts
    ├── public/
    │   ├── favicon.ico
    │   ├── robots.txt
    │   └── sitemap.xml
    └── src/
        ├── App.tsx
        ├── index.css
        ├── main.tsx
        ├── components/
        │   ├── Chatbot.tsx
        │   ├── EnquiryForm.tsx
        │   ├── LegalDraft.tsx
        │   ├── PageMeta.tsx
        │   ├── SiteFooter.tsx
        │   ├── SiteHeader.tsx
        │   └── Ui.tsx
        ├── data/
        │   └── catalogue.ts
        ├── lib/
        │   └── siteConfig.ts
        ├── pages/
        │   ├── AboutPage.tsx
        │   ├── AccessibilityPage.tsx
        │   ├── CategoryPage.tsx
        │   ├── ContactPage.tsx
        │   ├── HomePage.tsx
        │   ├── NotFoundPage.tsx
        │   ├── PrivacyPage.tsx
        │   ├── ProductsPage.tsx
        │   └── TermsPage.tsx
        └── __tests__/
            └── app.test.tsx
```

## 2. File Mapping (Next.js → Vite + Express)

| Current Next.js file | New location | Notes |
|---|---|---|
| `src/app/layout.tsx` | `frontend/index.html` + `frontend/src/App.tsx` | Fonts, skip link, header, `<main>`, footer, chatbot |
| `src/app/globals.css` | `frontend/src/index.css` | Same Tailwind v4 `@theme` tokens and base styles |
| `src/app/page.tsx` | `frontend/src/pages/HomePage.tsx` | Identical layout and copy |
| `src/app/about-us/page.tsx` | `frontend/src/pages/AboutPage.tsx` | Identical layout and copy |
| `src/app/products/page.tsx` | `frontend/src/pages/ProductsPage.tsx` | Identical layout and copy |
| `src/app/products/[category]/page.tsx` | `frontend/src/pages/CategoryPage.tsx` | Unknown `:category` renders `NotFoundPage` + HTTP 404 |
| `src/app/contact/page.tsx` | `frontend/src/pages/ContactPage.tsx` | Identical layout and copy |
| `src/app/terms-and-conditions/page.tsx` | `frontend/src/pages/TermsPage.tsx` | Uses `LegalDraft` |
| `src/app/privacy-policy/page.tsx` | `frontend/src/pages/PrivacyPage.tsx` | Uses `LegalDraft` |
| `src/app/accessibility-statement/page.tsx` | `frontend/src/pages/AccessibilityPage.tsx` | Uses `LegalDraft` |
| `src/app/not-found.tsx` | `frontend/src/pages/NotFoundPage.tsx` | Catch-all `*` route |
| `src/components/*.tsx` | `frontend/src/components/*.tsx` | Renamed to `PascalCase.tsx`, `next/link` → `react-router-dom` |
| `src/data/catalogue.ts` | `frontend/src/data/catalogue.ts` & `backend/data/catalogue.json` | Seeded into PostgreSQL |
| `src/data/qa-dataset.json` | `backend/data/qa-dataset.json` | Source for DB seed & chatbot |
| `src/lib/site-config.ts` | `frontend/src/lib/siteConfig.ts` & `backend/src/lib/siteConfig.ts` | Shared config constants |
| `src/lib/rate-limit.ts` | `backend/src/lib/rateLimit.ts` | Express IP extraction |
| `src/lib/enquiry/schema.ts` | `backend/src/lib/enquiry/schema.ts` | Unchanged Zod schema |
| `src/lib/enquiry/store.ts` | `backend/src/lib/enquiry/store.ts` | Writes to PostgreSQL via Prisma |
| `src/lib/chatbot/retrieval.ts` | `backend/src/lib/chatbot/retrieval.ts` | Unchanged BM25 logic |
| `src/lib/chatbot/knowledge.ts` | `backend/src/lib/chatbot/knowledge.ts` | Loads `qa_entries` from PostgreSQL (with JSON fallback) |
| `src/app/api/enquiry/route.ts` | `backend/src/routes/enquiry.ts` | Express router `POST /api/enquiry` |
| `src/app/api/chat/route.ts` | `backend/src/routes/chat.ts` | Express router `POST /api/chat` |
| `next.config.ts` (redirects) | `backend/src/app.ts` & `frontend/vite.config.ts` | `/blank*` 308 redirects |
| `public/favicon.ico` | `frontend/public/favicon.ico` | Static asset |
| `tests/enquiry.test.ts` | `backend/src/__tests__/enquiry.test.ts` | Preserved |
| `tests/retrieval.test.ts` | `backend/src/__tests__/retrieval.test.ts` | Preserved |

## 3. API Endpoints

- `GET /api/health` → `{ ok: true }` (200)
- `POST /api/enquiry`:
  - Rate limit: 5 requests per 10 minutes per IP (429).
  - Body limit: 16 KB (413), JSON parse (400), Zod validation (422 with `fields`).
  - Honeypot (`website` non-empty): returns 201 `{ ok: true, id: null }` without storing.
  - Valid enquiry: persists to PostgreSQL `enquiries` table, returns 201 `{ ok: true, id }`.
- `POST /api/chat`:
  - Rate limit: 60 requests per minute per IP (429).
  - JSON parse (400), Zod validation `message` (1–300 chars, 422).
  - Runs BM25 retrieval (`answer()`) over cached `qa_entries` index, returns 200 `{ ok: true, result }`.

## 4. Database Tables (PostgreSQL + Prisma)

- `enquiries`: `id` (UUID PK), `full_name`, `company_name`, `phone`, `email`, `project_location`, `enquiry_type`, `message`, `ip`, `received_at`.
- `qa_entries`: `id` (String PK), `questions` (`String[]`), `answer` (`String`), `category` (`String?`).
- `categories`: `id` (UUID PK), `slug` (String unique), `name`, `description`, `sort_order` (Int).
- `products`: `id` (UUID PK), `slug`, `name`, `summary`, `published` (Boolean), `category_id` (FK → `categories.id`), unique `(category_id, slug)`.

## 5. SEO, Redirects, and 404 Status Codes

- **Meta tags**: Each page sets `<title>` (`%s | Rajendra Process`), `<meta name="description">`, and Open Graph tags (`og:title`, `og:description`, `og:type`) via `PageMeta`.
- **Crawl files**: `frontend/public/robots.txt` and `frontend/public/sitemap.xml` list all public routes (`/`, `/about-us`, `/products`, the 5 `/products/:category` routes, `/contact`, and the 3 legal pages).
- **Pre-rendering / Serving**: Static assets and routes are built with Vite (`npm run build` → `frontend/dist`). When served (via Express in production or Vite dev middleware):
  - Old Wix paths (`/blank`, `/blank-1`, `/blank-1-1`, `/blank-2`, `/blank-3`) return HTTP `308` permanent redirects to the corresponding `/products/:category` URLs.
  - Unknown routes and unknown `/products/:category` slugs return a real HTTP `404` status code while serving the SPA shell so React renders `NotFoundPage`.
