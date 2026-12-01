# Decisions log

Add new entries at the end. Do not rewrite old ones; supersede them. "Handoff" means decided before 2026-12-01 or recorded in the handoff document.

| # | Date | Decision | Reason | Status |
|---|---|---|---|---|
| 1 | handoff | Rebuild from scratch in Next.js | the Wix site has no reusable source | active |
| 2 | handoff | Mirror only Mahaveer's layout and section order | Rajendra needs its own brand and content | active |
| 3 | handoff | Retrieval-only chatbot with fallback to the enquiry form | approved answers only; no guessing | active |
| 4 | handoff | Hindi label-themed bot name; `Chipku` placeholder | brand fit | awaiting client |
| 5 | handoff | Backend, then Stitch design pass, then frontend | original plan | Stitch step superseded by 10 |
| 6 | handoff | Contact details and enquiry types are config values | to be confirmed by the client | active |
| 7 | handoff | Footer year 2027 | client confirmed | active |
| 8 | 2026-12-01 | The user's 8-colour palette as Tailwind theme tokens | user supplied | active |
| 9 | 2026-12-01 | Fraunces and Manrope | temporary choice during the build | provisional |
| 10 | 2026-12-01 | Drop Stitch; design in the repo with the Mahaveer section layout and Rajendra palette | the link was a blank project; user agreed | active |
| 11 | 2026-12-01 | Finish documentation before more building; requirements to follow | user request | active |
| 12 | 2026-12-01 | Record only: a newer front end in the code uses a different 10-token palette (differs from 8), loads Fraunces and Manrope by stylesheet link instead of `next/font` (affects 9), and uses a different home section order (affects 2 and 10). Its code comment calls the palette "approved for the dummy site" | observed in review; who approved it is not recorded | awaiting user confirmation; 2, 8, 9 and 10 not superseded |
| 13 | 2026-12-01 | Drop Next.js 16 and migrate to Vite + React + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + React Router for the frontend, Node.js + TypeScript + Express + Zod for the backend, PostgreSQL + Prisma for persistence, and Vitest for unit and API tests (supersedes 1) | Cleanly separates frontend and backend, avoids Next.js Turbopack build failures on Windows, and moves enquiry/Q&A/catalogue persistence from JSONL/static files to PostgreSQL | active |
| 14 | 2026-12-01 | SEO plan: per-route document title, meta description, Open Graph tags, `robots.txt`, `sitemap.xml`, and build-time pre-rendering of static marketing/catalogue routes, plus real HTTP 404 for unknown routes/categories | Keeps pages crawlable and indexable after dropping Next.js while ensuring unknown slugs return 404 | active |
