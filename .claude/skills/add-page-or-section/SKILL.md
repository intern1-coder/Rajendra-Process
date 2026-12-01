---
name: add-page-or-section
description: Use when adding or redesigning a page or home page section, or adding an application page or blog post, on the Rajendra Process website.
---

# Add a page or section

1. Read `docs/product/design-system.md` and the relevant guide in `node_modules/next/dist/docs/`. There is no Stitch or other external design.
2. Application page: add to `applications` in `src/data/applications.ts` with valid `categorySlugs`. Blog post: add to `posts` in `src/data/blog.ts`; `placeholder: false` removes the `noindex`. Keep at least one entry in each list.
3. New static page: create `src/app/<name>/page.tsx` with `metadata`, `PageHeader` and, where useful, `CtaBand`. Use `TextPage` for text-only pages.
4. Add navigation links in `src/components/header.tsx` and `src/components/footer.tsx` if needed.
5. Use components from `src/components/ui.tsx` and palette tokens. Check the contrast table before pairing colours.
6. Borrow only section layout from Mahaveer Papers, never its text or images. Mark missing content with `<Todo>`. Invent no claims.
7. Any form must use POST. Never put personal data in a URL.
8. Run type check, lint, tests and build. Check mobile and desktop widths and keyboard focus.
9. Update `docs/architecture/architecture.md`, `docs/product/content-and-todos.md` and, for design changes, `docs/product/design-system.md`.
