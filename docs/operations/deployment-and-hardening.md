# Deployment and hardening plan

Nothing here shows a deployment, and the hosting target and domain access are unknown. This is a proposal.

## Choose hosting first

- **One persistent Node server** (`npm run build`, `npm run start`) behind a reverse proxy with TLS: the JSONL store and in-memory limiter can serve low traffic if the disk persists and is backed up, one instance runs, and the proxy overwrites `x-forwarded-for` and `x-real-ip`.
- **Serverless or several instances:** first move enquiries to a database (for example PostgreSQL with Prisma) and rate limits to a shared store (for example Redis). Otherwise enquiries can be lost or fail to save, and rate limits do not hold.

Cache Components needs the Node.js runtime.

## Before launch

**Precondition (2026-12-01): the build currently fails.** Nothing can be deployed until `npx tsc --noEmit` and `npm run build` pass.

1. Put the project in git (when the user asks) with a private remote. Check that `data/` enquiry files and `.env*` are not committed.
2. Resolve the launch-blocking items in `content-and-todos.md`: no visible TODOs, legal pages reviewed, contact details confirmed.
3. Enquiry handling: notify the business of new enquiries, restrict access to stored data, back it up, and set a retention period that matches the privacy policy.
4. Abuse protection: trusted client IP, body size limit at the proxy for both APIs, origin check, and possibly more spam protection than the honeypot.
5. Add error handling and logging for save failures, without logging personal data.
6. Add security headers (Content-Security-Policy, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, frame protection). `next.config.ts` sets none.
7. Upgrade the test tooling to clear the npm audit findings, then rerun the audit.
8. Make unknown URLs return 404.
9. SEO: sitemap, robots, `metadataBase` and canonical URLs, Open Graph, favicon. Five old `/blank*` redirects are in `next.config.ts`; verify them, and look for other old URLs, against the live Wix site.
10. Check accessibility and devices on every page. Submit one real enquiry end to end.
11. Load and tune the chatbot dataset.
12. Add monitoring, a rollback method and CI that runs the checks.

Use the `release-checklist` skill for each release.

## After launch

Watch for failed enquiries and run `npm audit` regularly. Reviewing chatbot fallbacks would need logging, which does not exist and needs a privacy decision.
