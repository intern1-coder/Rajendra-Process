---
name: add-product-or-category
description: Use when adding, renaming, publishing or removing a product or product category page on the Rajendra Process website.
---

# Add a product or category

Pages are generated from `src/data/catalogue.ts`. No new route files are needed.

1. Get the name and description or summary from the client. If one is missing, use a `TODO:` string. Invent no specifications. Never take names, text or images from Mahaveer Papers.
2. Product: add `{ slug, name, summary, published }` to the category's `products`. `published: false` hides it.
3. Category: add `{ slug, name, description, products: [] }` to `categories`.
4. Slugs: lowercase, hyphenated, descriptive, unique. If renaming a live slug, add a redirect in `next.config.ts` (read the Next docs in `node_modules/next/dist/docs/` first).
5. Keep at least one published product somewhere: with `cacheComponents`, an empty `generateStaticParams` result is a build error.
6. A new, renamed or removed category also affects:
   - `categorySlugs` in `src/data/applications.ts` (unknown slugs are silently dropped)
   - hardcoded links in `src/app/page.tsx`
   - category lists written as text in `src/app/page.tsx`, `src/data/faqs.ts` and `src/data/qa-dataset.json`

   The home grid, products page, footer and category count update automatically.
7. Every product page shows the same specifications `<Todo>` and image placeholder. Real specifications or images need new fields on the `Product` type and page changes.
8. Run `npx tsc --noEmit`, `npm run lint`, `npm test` and `npm run build`. Open the new URL.
9. Update `docs/product/content-and-todos.md` and the route table in `docs/architecture/architecture.md`.
