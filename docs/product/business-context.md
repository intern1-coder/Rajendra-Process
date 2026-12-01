# Business context

Source: the user's handoff document of 2026-12-01. These facts were not independently verified, and neither live website was checked while writing these docs.

## Client

- Rajendra Process: self-adhesive label and sticker supplier, founded 1996.
- Head office: 211, Champa Vatika, 1st Floor, Akkipete Main Road, Bengaluru, Karnataka 560053.
- Owner contact: Akshat. The owners are two brothers.
- Sister business: Mahaveer Papers, run by Chirag. Their father, Mahavir, owns both companies.
- Permissions, as stated by the user: the sites, photos and text are owned by the family, a written agreement exists between the siblings, and no third-party licences are involved. The project still borrows layout only.
- The user took over the work from a freelance developer who is unavailable.

## Goal

A marketing website for Rajendra Process that follows the Mahaveer Papers layout with Rajendra's own colours, fonts, copy and products, plus a retrieval-based FAQ bot over about 10,000 approved question-and-answer pairs.

## Existing Rajendra site (being replaced)

- https://www.rajendraprocess.com/, built on Wix (credited to Navkar Designs). No reusable source code.
- Navigation: Home, About us, Contact, Our Products dropdown.
- Categories: Paper Labels, Film Labels, Speciality Labels, Direct Thermal Barcode Labels, and Papers, Boards & Print Media (no description).
- Product URLs used placeholder slugs (`/blank`, `/blank-1` and so on).
- Legal pages: `/terms-and-conditions`, `/privacy-policy`, `/accessibility-statement`.
- Contact: rplable@yahoo.co.in, +91 9071874358 (linked to a Google search, not a `tel:` link). No WhatsApp.
- Home sections: hero slideshow, about, barcode teaser, "Why Choose Us?" (4 cards), product cards, quote call to action.
- No chatbot.

## Reference site (layout only)

https://www.mahaveerpapers.com/ is a Next.js App Router site. Section order: hero video, about with stats, catalogue grid, partner brand, application cards, call to action, product promo, sustainability, FAQ, footer. Its chatbot is named KORA. Its contact form has a GET fallback with no `action`, a privacy risk that must not be repeated.

**Do not copy its text, images, product photos or product names. It is not a code source.**

## Chatbot name

Placeholder: Chipku, pending client confirmation. Other options considered: Chhap (print), Patti (label strip), Pehchan (identity).
