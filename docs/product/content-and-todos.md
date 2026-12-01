# Content and TODO tracker

Last updated 2026-12-01, after a review of the new front end. To find markers in code, search `src` for `TODO`, `<Todo>` and `LegalDraft`. Paths below are under `src/` unless stated.

**The project does not build.** `npx tsc --noEmit` and `npm run build` fail.

## Check results (2026-12-01)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | fails, exit 2: missing exports from `components/ui.tsx` |
| `npm run lint` | passes |
| `npm test` | passes, 12 of 12 (enquiry schema and retrieval only) |
| `npm run build` | fails, exit 1, 25 Turbopack errors |

## Open issues requested for logging

| Issue | Notes |
|---|---|
| `/products/nope` returns 200 | **Fixed (2026-12-01):** `/products/nope` and unknown routes now return a real HTTP `404` status code in both `frontend/vite.config.ts` (dev) and `backend/src/app.ts` (production). |
| Form untested end to end | Valid submission requires `DATABASE_URL` in `backend/.env` for local PostgreSQL. Invalid (422) and honeypot (201) submissions were verified against the dev servers. |
| No visual review | No page has been checked visually, on desktop or mobile. |

## Review findings

Found by reading the code unless stated. No code was changed.

### Blocking

| Finding | Detail |
|---|---|
| Two front ends are mixed | File times show an older set (about 16:04) and a newer set (about 16:52). See `architecture.md`. |
| Missing exports | `app/about`, `app/applications` (both pages), `app/blog` (both pages), `app/products/[category]/[product]`, `components/footer.tsx` and `components/text-page.tsx` import `PageHeader`, `container`, `Todo`, `CtaBand`, `CardLink` or `ImagePlaceholder`, which `ui.tsx` no longer exports. `app/terms`, `privacy`, `accessibility` and `sustainability` use `TextPage`. |
| Missing palette tokens | Older files use tokens such as `bg-card`, `text-cream` and `border-divider`, which the new `globals.css` does not define. Fixing imports alone will not restore their styling. |

Decide for each older page whether to port it to the new components or delete it. Do this before other fixes.

### Rules and decisions

| Finding | Detail |
|---|---|
| Enquiry form has no `method="post"` | `components/enquiry-form.tsx`. `CLAUDE.md` requires it. The submit button is still disabled until hydration. |
| Palette and font loading changed | Differs from decisions 8 and 9. See `decisions.md`. |
| Google Fonts stylesheet link | `app/layout.tsx`. Visitors' browsers now request fonts from Google. The privacy policy must account for this, or the fonts should be self-hosted. |

### Claims that need client evidence or approval

Code comments say some of these come from the current site. That was not verified.

| Claim | Where |
|---|---|
| "Over 25 years", "trust from major brands" | `app/page.tsx` |
| "Strong Adhesion", "Durable bonding", "Unmatched Quality", "Precise manufacturing and consistent performance", "Tailored Solutions" with custom specifications | `app/page.tsx` |
| "Premium self-adhesive papers", "trusted supplier", "Quality isn't just a promise." | `app/page.tsx`, `app/about-us` |
| Sticker papers: Chromo, Mirror-Coat, Hologram, Fluorescent, Kraft | `app/page.tsx`, `app/about-us` |
| Partner brands: Realtak, Expresso, Dubble. Check each against the rule not to copy Mahaveer product names | `app/page.tsx`, `app/about-us` |
| "Contact us for samples, prices and stock" | `app/products`, `app/products/[category]` |
| "Our team will reply soon", "Quick answers from our team" | `enquiry-form.tsx`, `chatbot.tsx` |

### Other findings

| Finding | Detail |
|---|---|
| Raw `TODO:` text is visible | Papers, Boards & Print Media description on `/` and `/products`; product summaries on the Speciality Labels page. |
| Product pages are not linked | `app/products/[category]` lists products without links. |
| Navigation is incomplete | The new header and footer omit applications, blog and sustainability. The mobile menu has no `/products` link. |
| Duplicate legal routes | `/terms` and `/terms-and-conditions`, `/privacy` and `/privacy-policy`, `/accessibility` and `/accessibility-statement`. The new footer links the long ones. The older `/privacy` page holds partial policy text; the new one is only a placeholder. |
| Accessibility, from code | No Escape handling in the mobile menu or chat; focus does not move into the chat on open; the chat toggle has no `aria-controls`; the chat messages list has `aria-live` but no log role; form fields have no `aria-invalid` or error description; input borders use `border-line`, which is below 3:1 (see `design-system.md`). |
| Form errors hidden | Field errors for company name, project location and message are not shown. |
| `params` outside `<Suspense>` | The dev server reported it for `app/products/[category]/page.tsx:19` (`instant-shell-url-data`). |
| Old-URL redirects unverified | `next.config.ts` redirects five `/blank*` paths. Confirm the mapping against the live Wix site. |
| Dead files | The layout no longer uses `header.tsx`, `footer.tsx` or `chat-widget.tsx`. |
| Stale outside `docs/` | `CLAUDE.md`, `README.md` and `.claude/skills/` were not updated. `CLAUDE.md` still describes the older components, tokens and font setup, and says documentation comes before building. |
| Unreviewed file in `docs/` | `REFERENCE_FILE_STRUCTURE.md` appeared during this review. It describes a different repository ("Affinity Workspace") and was not written, edited or acted on here. Confirm it belongs in this project. |

## Needs client input

| Item | Where | Current state |
|---|---|---|
| Chatbot name | `lib/site-config.ts` | `Chipku` placeholder |
| Enquiry types | `lib/site-config.ts` | 4 placeholder types |
| Phone, email, address | `lib/site-config.ts` | from the old site; confirm |
| WhatsApp number | `lib/site-config.ts` | empty; not shown anywhere |
| Colours and fonts | `app/globals.css`, `app/layout.tsx` | marked provisional in code |
| Images, logo, favicon, hero media | `site-header.tsx`, `app/page.tsx` | none supplied; the header shows a letter "R" and the hero a CSS label stack |
| Company story | `/about-us` | draft copy; confirm |
| Product list per category | `data/catalogue.ts` | only 4 speciality finishes |
| Kraft, Hologram, Gold, Silver | `data/catalogue.ts` | drafted from the category description; confirm. Summaries TODO |
| Papers, Boards & Print Media description | `data/catalogue.ts` | TODO |
| Other category descriptions | `data/catalogue.ts` | confirm |
| Application pages | `data/applications.ts` | 4 drafts; pages do not compile |
| FAQ | `data/faqs.ts` | minimum order and delivery time TODO; not shown on the new home page |
| Chatbot dataset | `data/qa-dataset.json` | 3 samples of about 10,000; format and location of the full set unknown |
| Blog | `data/blog.ts` | 1 placeholder; pages do not compile |
| Sustainability, certifications | `app/sustainability` | TODO; page does not compile. List only certifications the client can evidence |
| Terms, privacy, accessibility | `LegalDraft` pages | placeholders; text and legal review needed |
| Deployment target and domain access | none | unknown |

All other new headline and page copy is also unapproved.

## Hardcoded values to watch

- "Over 25 years" in `app/page.tsx` is fixed text.
- "Bengaluru" and category names are repeated in copy, `data/faqs.ts` and `data/qa-dataset.json`. The full address is typed again in the dataset.
- The brand is typed as "rajendra process" in `site-header.tsx` and `site-footer.tsx`. Partner brand and paper names are repeated in two pages.

## Other open technical items

| Item | Status |
|---|---|
| npm audit: 2 critical, 1 moderate | source identified; not fixed, exploitability not assessed; not rerun in this review (below) |
| Not a git repository | open; there is no diff or rollback for the front-end change |
| Tokenizer splits Devanagari words | open; see `chatbot.md` |
| `.env.example` named in the handoff and old README | the file does not exist |
| No notification for new enquiries | open |
| No sitemap, robots or Open Graph | open |

### npm audit (run 2026-12-01, before the review)

- `tinypool` 1.1.1 (critical; GHSA-5gmw-xhrv-c9v3, GHSA-85c8-ppgw-ccpr), pulled in by `vitest` 3.2.7. npm's total counts 2 critical.
- `@vitest/mocker` (moderate; GHSA-82fw-gwwq-j7x9, GHSA-qxg6-89mg-rqv8), also part of `vitest`.
- `npm audit --omit=dev` reports 0, so production dependencies have no reported findings.
- The offered fix, `npm audit fix --force`, installs `vitest` 5.1.2, a breaking change. Upgrade deliberately and rerun the tests.
