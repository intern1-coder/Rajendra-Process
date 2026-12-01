# Design system

This describes the new front end as of 2026-12-01. It has not been reviewed visually. Older pages still use the previous tokens and components and do not compile (see `content-and-todos.md`).

There is no external design file. Stitch is dropped. The earlier decision was the Mahaveer Papers section layout with the user's palette; the current code differs (see `decisions.md`).

## Palette

Defined in `@theme` in `src/app/globals.css`, where it is marked provisional. Use as Tailwind utilities (`bg-panel`, `text-accent`). The site is dark only.

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0c0f12` | page background |
| `panel` | `#151a20` | cards and bands |
| `raised` | `#1d242d` | hover and raised surfaces |
| `line` | `#2a323c` | borders |
| `paper` | `#f3efe6` | primary text |
| `muted` | `#9ba3ad` | secondary text |
| `accent` | `#e8b84a` | primary action |
| `accent-ink` | `#1a1408` | text on accent |
| `signal` | `#6fd3b0` | secondary highlight, success text |
| `danger` | `#ff8a7a` | form errors |

### Contrast (WCAG ratios calculated from the hex values)

| Pair | Ratio | Note |
|---|---|---|
| paper on ink | 16.75 | passes AA |
| paper on panel | 15.24 | passes AA |
| paper on raised | 13.63 | passes AA |
| muted on ink | 7.54 | passes AA |
| muted on panel | 6.86 | passes AA |
| accent on ink | 10.42 | passes AA |
| accent on panel | 9.48 | passes AA |
| accent-ink on accent | 9.92 | passes AA |
| accent-ink on signal | 10.13 | passes AA |
| signal on panel | 9.68 | passes AA |
| danger on panel | 7.64 | passes AA |
| line on ink | 1.48 | below 3:1; form field borders use it |
| line on panel | 1.35 | below 3:1 |

This checks token pairs, not the pages. Opacity variants such as `text-paper/80` or `placeholder:text-muted/60` are not covered.

## Fonts (provisional)

- Headings: Fraunces (`font-display`). Body: Manrope (`--font-body`).
- Loaded with a Google Fonts stylesheet `<link>` in `src/app/layout.tsx`. A code comment says this keeps the build independent of Google Fonts. The trade-off is that each visitor's browser requests the fonts from Google. Fallbacks: Georgia and system fonts.

## Home section layout (order in `src/app/page.tsx`)

1. Hero: headline, two buttons and a decorative CSS label stack.
2. About teaser.
3. Direct thermal barcode labels teaser.
4. "Why choose us?": 4 cards.
5. Product categories: 5 cards.
6. Quote call to action, then the footer.

This order is close to the old Wix home page listed in `business-context.md`, not to the earlier Mahaveer-based order. There is no catalogue-first grid, application cards, sustainability section or FAQ.

Inner pages: `PageHero`, then `Section`.

## Components

In `src/components/ui.tsx`: `ButtonLink` (`primary` or `ghost`), `Container`, `Section` (optional `band`), `Eyebrow`, `Heading` (an `h2`), `PageHero`.

Other files in use: `SiteHeader` (sticky, mobile menu below `md`, products dropdown), `SiteFooter`, `Chatbot`, `EnquiryForm`, `LegalDraft`.

Not used by the new layout: `header.tsx`, `footer.tsx`, `chat-widget.tsx`. `text-page.tsx` is used only by older pages.

## Shape and accessibility rules

- `rounded-full` for buttons; `rounded-2xl` or `rounded-3xl` for cards and bands.
- `Section` spacing is `py-20 md:py-28`.
- Keep the skip link, the `:focus-visible` outline, field labels and the reduced-motion rule in `globals.css`.
- Missing from the new code and still required: `aria-invalid` and error descriptions on form fields, Escape handling for the mobile menu and chat, focus on the chat input when it opens.
- Before adding a hero video, add a pause control.
