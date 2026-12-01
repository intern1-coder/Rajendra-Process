---
name: release-checklist
description: Use before deploying or releasing the Rajendra Process website, or when asked whether it is ready to go live.
---

# Pre-deploy checklist

Report each item as pass, fail or not checked. Do not deploy, commit or push without the user's approval.

## Checks
- [ ] `npm ci`
- [ ] `npx tsc --noEmit`
- [ ] `npm run lint`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] `npm audit` and `npm audit --omit=dev`, with results explained

## Smoke test
Build first. Then, in PowerShell, start the server with a temporary enquiry store, and confirm the test record lands in that file:

```powershell
$env:ENQUIRY_STORE_PATH="$env:TEMP\rp-enquiries.jsonl"; npm run start
```

The variable stays set in that terminal, so close it before running a real server from it.

- [ ] Every route in `docs/architecture/architecture.md` loads, on mobile and desktop widths
- [ ] Status codes for unknown URLs at each route depth recorded
- [ ] Contact form: field errors, and one successful submission sent by POST
- [ ] Chat: one answer and one fallback

## Content
- [ ] No visible "TODO" on any page, including data strings
- [ ] Draft copy, contact details and the "30 years" stat approved or updated
- [ ] Legal pages reviewed
- [ ] No Mahaveer text, images or product names

## Production
- [ ] Items in `docs/operations/deployment-and-hardening.md` done, or accepted as open by the user
- [ ] Hosting suits the enquiry store and rate limiter
- [ ] Someone receives new enquiries; backups work
- [ ] Enquiry data and `.env*` excluded from the repository and deploy package
- [ ] Rollback method known
