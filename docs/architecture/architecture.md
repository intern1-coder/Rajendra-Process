# Architecture

One Next.js 16 application serves the pages and two API route handlers. There is no database, authentication, CMS, analytics or email sending.

**Current state (2026-12-01): the build fails** because two front ends are mixed. See `content-and-todos.md`.

## Routes

Paths are under `src/app/`. "Broken" means the page, or a component it uses, imports a missing export.

| Route | Source | Data | Front end |
|---|---|---|---|
| `/` | `page.tsx` | catalogue, site config | new |
| `/about-us` | `about-us/page.tsx` | site config, inline lists | new |
| `/products` | `products/page.tsx` | `data/catalogue.ts` | new |
| `/products/[category]` | 5 categories | `data/catalogue.ts` | new |
| `/contact` | enquiry form | site config | new |
| `/terms-and-conditions`, `/privacy-policy`, `/accessibility-statement` | `LegalDraft` | inline | new |
| not found | `not-found.tsx` | none | new |
| `/products/[category]/[product]` | 4 products under `speciality-labels` | `data/catalogue.ts` | older, broken |
| `/about` | `about/page.tsx` | site config | older, broken |
| `/applications`, `/applications/[slug]` | 4 applications | `data/applications.ts` | older, broken |
| `/blog`, `/blog/[slug]` | 1 placeholder post | `data/blog.ts` | older, broken |
| `/sustainability`, `/terms`, `/privacy`, `/accessibility` | `TextPage` | inline | older, broken |
| `POST /api/enquiry` | `api/enquiry/route.ts` | writes the enquiry store | unchanged |
| `POST /api/chat` | `api/chat/route.ts` | `data/qa-dataset.json` | unchanged |

`data/faqs.ts` is not used by the new pages. There is no `sitemap.ts` or `robots.ts`.

## Redirects

`next.config.ts` defines permanent redirects for old Wix paths. The mapping is unverified against the live site.

| From | To | Dev server result |
|---|---|---|
| `/blank` | `/products/speciality-labels` | 308 |
| `/blank-1` | `/products/paper-labels` | 308 |
| `/blank-1-1` | `/products/film-labels` | not tested |
| `/blank-2` | `/products/direct-thermal-barcode-labels` | not tested |
| `/blank-3` | `/products/papers-boards-print-media` | not tested |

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
