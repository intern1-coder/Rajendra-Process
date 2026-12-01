# Lessons learned

## The Stitch link was not a shared design
**What happened:** signed out, the link showed "404: This page doesn't exist or isn't shared with you". The user later said it was a blank project. The frontend was built from the palette and the reference section order.
**Next time:** open a design link first. If it cannot be read, ask for an export or screenshots, and say what the build is based on.

## Google Fonts were unreachable in the cloud sandbox
**What happened:** during the backend stage the font fetch failed in the build sandbox, so system fonts were used. The later build on the user's machine uses `next/font/google` and succeeds.
**Next time:** test network-dependent builds where they will run. Use `next/font/local` if the build host is offline.

## Not-found pages can return 200
**What happened:** the page shows "Page not found", but unknown nested product, application and blog slugs return 200. `/nope` and `/products/nope` return 404.
**Next time:** check status codes against `npm run start`, not only the rendered page, at each route depth.

## npm audit findings were not examined at first
**What happened:** the build thread reported 3 vulnerabilities (2 critical) without investigating. The handoff's "0 vulnerabilities" referred to production dependencies. While writing these docs the findings were traced to `vitest` test tooling. They are not fixed.
**Next time:** run both `npm audit` and `npm audit --omit=dev`, and say which one a number comes from.

## The rate limiter and JSONL store are single-server only
**What happened:** the handoff records both as fine for one small server only. Rate counts reset on restart and are not shared. The enquiry file needs a persistent disk, holds personal data and notifies nobody.
**Next time:** decide hosting before choosing storage.

## A passing Unicode test hid a Hindi bug
**What happened:** the tokenizer test uses `एक`, which has no combining marks. Words with vowel signs or virama are split apart. Found while writing these docs.
**Next time:** test with realistic text in each target language.

## The handoff and README drifted from the repo
**What happened:** both mentioned `.env.example`, which is not in the folder or in the bundle's file list. The README still described a placeholder home page after the frontend was built.
**Next time:** check file claims against the folder, and update docs in the same task as the code.

## No version control
**What happened:** the folder is not a git repository. The bundle has only two backend-stage commits, so later work has no diff or rollback.
**Next time:** agree on version control at the start.

## A partial front-end replacement broke the build
**What happened:** newer files replaced part of `src/`, including `ui.tsx` and `globals.css`, while older pages stayed. The older pages import exports and use tokens that no longer exist. Lint and the 12 tests still passed; `tsc` and the build failed.
**Next time:** replace or remove the whole set together, and run `tsc` and the build straight after. Do not treat passing lint and tests as a working site.

## Retrying a status check hid the real picture
**What happened:** a route check used `curl --retry`, which also retries 500 responses, so it ran past the 10-minute limit. After the first compile error, the dev server also failed pages with no broken import.
**Next time:** wait for the server first, then request each URL once. Take status codes from a production build.

## Client content was missing
**What happened:** content, fonts, images and video were not supplied.
**Next time:** show visible TODO markers, invent no claims, and track drafts in `content-and-todos.md`.

## Testing the enquiry API writes records
**What happened:** during documentation, a smoke test wrote one fake record to the default `data/enquiries.jsonl` because the override set from Git Bash did not take effect. The file and the new `data` folder were removed. Setting the variable from PowerShell worked.
**Next time:** set `ENQUIRY_STORE_PATH` in PowerShell and confirm the temporary file receives the test record.
