# Architecture

The project is split into two packages: a Vite + React + TypeScript + Tailwind CSS v4 frontend (`frontend/`) and a Node.js + Express + TypeScript + Prisma + PostgreSQL backend (`backend/`).

## Routes

Frontend routes are defined in `frontend/src/App.tsx`:

| Route | Component | Data |
|---|---|---|
| `/` | `HomePage` | `frontend/src/data/catalogue.ts`, `siteConfig` |
| `/about-us` | `AboutPage` | `siteConfig`, inline lists |
| `/products` | `ProductsPage` | `frontend/src/data/catalogue.ts` |
| `/products/:category` | `CategoryPage` (5 categories; unknown slug renders `NotFoundPage` with HTTP 404) | `frontend/src/data/catalogue.ts` |
| `/contact` | `ContactPage` (`EnquiryForm`) | `siteConfig` |
| `/terms-and-conditions`, `/privacy-policy`, `/accessibility-statement` | `LegalDraft` | inline |
| `*` (not found) | `NotFoundPage` | HTTP 404 |

Backend API routes under `backend/src/routes/`:

| Endpoint | Handler | Storage |
|---|---|---|
| `GET /api/health` | `health.ts` | none |
| `POST /api/enquiry` | `enquiry.ts` | PostgreSQL `enquiries` via Prisma |
| `POST /api/chat` | `chat.ts` | PostgreSQL `qa_entries` (JSON fallback) |

`frontend/public/sitemap.xml` and `frontend/public/robots.txt` are included for search engines.

## Redirects

Both `backend/src/app.ts` and `frontend/vite.config.ts` define permanent (`308`) redirects for old Wix paths. The mapping is unverified against the live site.

| From | To | Status |
|---|---|---|
| `/blank` | `/products/speciality-labels` | 308 |
| `/blank-1` | `/products/paper-labels` | 308 |
| `/blank-1-1` | `/products/film-labels` | 308 |
| `/blank-2` | `/products/direct-thermal-barcode-labels` | 308 |
| `/blank-3` | `/products/papers-boards-print-media` | 308 |

## Status codes (2026-12-01, Vite + Express dev servers)

- All 12 valid routes (`/`, `/about-us`, `/products`, the 5 `/products/:category` routes, `/contact`, and the 3 legal pages) return `200`.
- `/products/nope` and `/nope` now return a real HTTP `404` status code (fixed).
- All 5 `/blank*` redirects return `308`.

## Layout and assets

`layout.tsx` loads the fonts with a Google Fonts stylesheet `<link>` and wraps every page in a skip link, `SiteHeader`, `<main>`, `SiteFooter` and `Chatbot`. It sets the title template and description. There is no Open Graph metadata. `public/` holds only SVG files left from create-next-app. `favicon.ico` dates from the starter project and is not confirmed client branding.

## Data flow

**Enquiry:** `EnquiryForm` (client) posts JSON to `/api/enquiry` with `fetch`. The route applies the rate limit, size limit, JSON parse, `enquirySchema` and honeypot check, then `saveEnquiry` appends one line to the JSONL file. Nobody is notified: someone has to read the file. The `<form>` element itself has no `method="post"`.

**Chat:** `Chatbot` (client) posts `{ message }` to `/api/chat`. `getKnowledgeIndex()` builds the BM25 index once per server process, and `answer()` returns an approved answer or a fallback.

## Rendering

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, and runs Tailwind through a Turbopack loader. The API routes are dynamic. The current code has not been prerendered, because the build fails. On the dev server, `products/[category]/page.tsx` was reported for reading `params` outside `<Suspense>`. Read `node_modules/next/dist/docs/` before changing rendering, as `AGENTS.md` requires.

## Status codes

### Current code, dev server only (2026-12-01)

| URL | Status |
|---|---|
| `/`, `/about-us`, `/contact`, `/products`, `/products/paper-labels`, `/products/speciality-labels` | 200 |
| `/products/nope`, `/nope` | 404 |
| `/products/speciality-labels/kraft-labels` and the pages and unknown slugs requested after it, including the three new legal pages | 500 |

The 500 results are unreliable for individual pages: after the first compile error, pages with no broken import also failed. The user reports `/products/nope` returning 200; this run did not reproduce it.

### Previous front end, local production server (2026-12-01)

These come from the earlier build and do not describe the current code.

| URL | Status |
|---|---|
| `/nope` | 404 |
| `/products/nope` | 404 |
| `/products/paper-labels/nope` | 200 |
| `/applications/nope` | 200 |
| `/blog/nope` | 200 |

The bundled Next docs (`01-app/03-api-reference/04-functions/not-found.md`) say a `notFound()` that runs after streaming starts keeps status 200 and adds `noindex`. That is the likely cause of the 200 rows, but it is not confirmed.

## Limits

- **Rate limiter** (`src/lib/rate-limit.ts`): fixed window in process memory. It resets on restart, is not shared between instances, and never removes old keys. The client IP comes from `x-forwarded-for` or `x-real-ip`, which a client can fake unless a trusted proxy overwrites them. Requests with neither share one `unknown` bucket.
- **Enquiry store** (`src/lib/enquiry/store.ts`): plain JSONL with personal data and IP address. No encryption, backup, rotation, retention or admin view. It needs a persistent, writable disk, so it does not suit serverless hosting.
- **Chat index:** held in memory. Each query scans every question variant. Performance with about 10,000 entries is untested.
- **Tests:** only the enquiry schema and retrieval are covered. No tests for routes, store, rate limiter or UI. No CI.
