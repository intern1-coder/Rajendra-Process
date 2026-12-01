# Affinity Workspace: reusable project-structure reference

**I inspected the attached repository in read-only mode. I did not change any files, branches, settings, or other repository content.** The reference below is based on the `master` snapshot at commit [`098ba085`](https://github.com/rehman-vlookup/affinitty_01/tree/098ba085f3f636508076cfb099aedb5a554d6a4e).

The tree lists tracked files and directories, excluding generated or ignored files such as `node_modules`, build output, and local `.env` files. It captures the current layout, including its inconsistencies; it is not a recommendation to copy every file or dependency into another project.

## 1. Complete tracked file-structure reference

```text
.
├── .github/
│   ├── pull_request_template.md
│   └── workflows/
│       ├── build-image.yml
│       ├── ci.yml
│       └── deploy.yml
├── .gitignore
├── Caddyfile
├── README.md
├── stack.json
├── backend/
│   ├── .dockerignore
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   ├── ecosystem.config.js
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── assets/
│   │   └── logo.png
│   ├── docker-compose.yml
│   ├── docker-compose.prod.yml
│   ├── docker-compose.test.yml
│   ├── nginx/
│   │   ├── init-letsencrypt.sh
│   │   └── conf.d/
│   │       └── default.conf
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── seed.ts
│   │   └── migrations/
│   │       ├── migration_lock.toml
│   │       ├── 20260601000000_initial_schema/
│   │       │   └── migration.sql
│   │       ├── 20260622000001_add_engineer_setting_tables/
│   │       │   └── migration.sql
│   │       ├── 20260629000001_add_follow_up_reminders/
│   │       │   └── migration.sql
│   │       ├── 20260629000002_add_permissions_and_reset_tokens/
│   │       │   └── migration.sql
│   │       ├── 20260701000001_add_token_version/
│   │       │   └── migration.sql
│   │       ├── 20260702153006_add_pending_invoice_status_and_worklog_receipts/
│   │       │   └── migration.sql
│   │       ├── 20260706100000_add_super_admin_role/
│   │       │   └── migration.sql
│   │       ├── 20260727102607_add_property_postcode/
│   │       │   └── migration.sql
│   │       ├── 20260730120000_add_worklog_composite_indexes/
│   │       │   └── migration.sql
│   │       ├── 20260827095410_add_job_alternate_contact/
│   │       │   └── migration.sql
│   │       ├── 20260827154007_add_engineer_trade/
│   │       │   └── migration.sql
│   │       ├── 20260827155000_job_alternate_contacts_list/
│   │       │   └── migration.sql
│   │       ├── 20260827160500_add_line_item_price_tbc/
│   │       │   └── migration.sql
│   │       ├── 20260918143840_add_job_priority/
│   │       │   └── migration.sql
│   │       ├── 20260921120000_add_job_admin_notes/
│   │       │   └── migration.sql
│   │       ├── 20260922123056_job_priority_default_general/
│   │       │   └── migration.sql
│   │       ├── 20260923000000_backfill_job_priority_general/
│   │       │   └── migration.sql
│   │       └── 20261001120000_add_client_contacts/
│   │           └── migration.sql
│   ├── scripts/
│   │   ├── bootstrap-users.ts
│   │   ├── check-log-pii.mjs
│   │   ├── reset-test-data.ts
│   │   ├── seed-dummy-data.ts
│   │   └── send-backup-alert.ts
│   ├── seed-100-days.ts
│   ├── seed-jobs-proper.ts
│   ├── seed-logs.ts
│   ├── src/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── config/
│   │   │   └── index.ts
│   │   ├── lib/
│   │   │   ├── csv.ts
│   │   │   ├── documentFilename.ts
│   │   │   ├── logger.ts
│   │   │   ├── permissions.ts
│   │   │   ├── prisma.ts
│   │   │   ├── prismaSelects.ts
│   │   │   ├── roleHierarchy.ts
│   │   │   ├── rolePermissions.ts
│   │   │   ├── s3.ts
│   │   │   ├── sessionCookie.ts
│   │   │   ├── socket.ts
│   │   │   └── utils.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── errorHandler.ts
│   │   │   ├── originCheck.ts
│   │   │   ├── rateLimiter.ts
│   │   │   └── requestId.ts
│   │   ├── routes/
│   │   │   ├── alternateContacts.ts
│   │   │   ├── auditLogs.ts
│   │   │   ├── auth.ts
│   │   │   ├── clients.ts
│   │   │   ├── communicationLogs.ts
│   │   │   ├── dashboard.ts
│   │   │   ├── documents.ts
│   │   │   ├── engineers.ts
│   │   │   ├── health.ts
│   │   │   ├── jobMedia.ts
│   │   │   ├── jobs.ts
│   │   │   ├── lineItems.ts
│   │   │   ├── pnl.ts
│   │   │   ├── properties.ts
│   │   │   ├── reminders.ts
│   │   │   ├── settings.ts
│   │   │   ├── tenants.ts
│   │   │   ├── users.ts
│   │   │   ├── workLogReceipts.ts
│   │   │   └── workLogs.ts
│   │   ├── services/
│   │   │   ├── auditService.ts
│   │   │   ├── authService.ts
│   │   │   ├── emailService.ts
│   │   │   ├── imageEmbedder.ts
│   │   │   ├── jobSheetSnapshot.ts
│   │   │   ├── jobStateMachine.ts
│   │   │   ├── mediaService.ts
│   │   │   ├── passwordSetupService.ts
│   │   │   ├── pdfService.ts
│   │   │   ├── searchService.ts
│   │   │   ├── storageMonitorService.ts
│   │   │   ├── storageService.ts
│   │   │   └── workLogSummary.ts
│   │   ├── types/
│   │   │   └── express/
│   │   │       └── index.d.ts
│   │   └── __tests__/
│   │       ├── __mocks__/
│   │       │   └── puppeteer.js
│   │       ├── setup.ts
│   │       ├── testAuth.ts
│   │       ├── alternateContacts.test.ts
│   │       ├── auth.sessionCookie.test.ts
│   │       ├── clients.contacts.test.ts
│   │       ├── clients.list.test.ts
│   │       ├── clients.merge.test.ts
│   │       ├── clients.summary.test.ts
│   │       ├── config.nodeEnv.test.ts
│   │       ├── csv.test.ts
│   │       ├── documentFilename.test.ts
│   │       ├── documents.html.test.ts
│   │       ├── documents.jobSheet.test.ts
│   │       ├── documents.url.test.ts
│   │       ├── engineers.permissions.test.ts
│   │       ├── engineers.trade.test.ts
│   │       ├── health.test.ts
│   │       ├── imageEmbedder.test.ts
│   │       ├── jobSheetSnapshot.test.ts
│   │       ├── jobStateMachine.test.ts
│   │       ├── jobs.assignment.test.ts
│   │       ├── jobs.clientChange.test.ts
│   │       ├── jobs.create.test.ts
│   │       ├── jobs.detail.test.ts
│   │       ├── jobs.list.test.ts
│   │       ├── lineItems.tbc.test.ts
│   │       ├── passwordSetupService.test.ts
│   │       ├── pdfService.email.test.ts
│   │       ├── pdfService.emailFont.test.ts
│   │       ├── pdfService.escaping.test.ts
│   │       ├── pdfService.jobSheetLinks.test.ts
│   │       ├── pdfService.test.ts
│   │       ├── permissionGating.test.ts
│   │       ├── pnl.test.ts
│   │       ├── properties.clientChange.test.ts
│   │       ├── rateLimiter.test.ts
│   │       ├── reminders.permissions.test.ts
│   │       ├── resolveAuthenticatedUser.test.ts
│   │       ├── roleHierarchy.test.ts
│   │       ├── storageService.test.ts
│   │       ├── tenants.openJobs.test.ts
│   │       ├── workLogSummary.test.ts
│   │       └── workLogs.test.ts
│   └── templates/
│       ├── completion_report.hbs
│       ├── job_sheet.hbs
│       ├── quote.hbs
│       └── partials/
│           ├── _company_header.hbs
│           ├── _completion_footer_note.hbs
│           ├── _image_grid.hbs
│           └── _quote_footer_note.hbs
├── docs/
│   ├── AWS_DEPLOYMENT_GUIDE.md
│   ├── AWS_EC2_PROVISIONING.md
│   ├── AppFlow.md
│   ├── CI.md
│   ├── ClientFeatures.md
│   ├── DEPLOY.md
│   ├── Design.md
│   ├── ImplementationPlan.md
│   ├── LESSONS_LEARNED.md
│   ├── NEXT_DEPLOY_CHECKLIST.md
│   ├── PR-53-54-55-job-sheet-review.md
│   ├── PRD.md
│   ├── PRODUCTION_GAPS.md
│   ├── PRODUCTION_HARDENING.md
│   ├── RESTORE.md
│   ├── Rules.md
│   ├── Runbook_Migrations.md
│   ├── Schema.md
│   ├── TechSpec.md
│   ├── Tracker.md
│   ├── UI_CREATION_WORKFLOW.md
│   ├── ZERO_DOWNTIME.md
│   ├── adr/
│   │   └── 0001-httponly-session-cookie.md
│   └── updating/
│       ├── ImplementationPlan.md
│       ├── TechSpec.md
│       └── Tracker.md
├── frontend/
│   ├── .env.example
│   ├── .gitignore
│   ├── AGENTS.md
│   ├── PLAN.md
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   ├── .agent/
│   │   ├── rules/
│   │   │   ├── anti-slop-bans.md
│   │   │   ├── design-standards.md
│   │   │   └── motion-standards.md
│   │   └── skills/
│   │       ├── anti-slop/
│   │       │   └── SKILL.md
│   │       ├── design-vocabulary/
│   │       │   └── SKILL.md
│   │       └── motion-design/
│   │           └── SKILL.md
│   ├── public/
│   │   ├── apple-touch-icon.png
│   │   ├── favicon.png
│   │   ├── favicon.svg
│   │   ├── icons.svg
│   │   ├── logo.png
│   │   ├── maskable-icon-512x512.png
│   │   ├── pwa-192x192.png
│   │   └── pwa-512x512.png
│   └── src/
│       ├── App.css
│       ├── App.tsx
│       ├── config.ts
│       ├── index.css
│       ├── main.tsx
│       ├── vite-env.d.ts
│       ├── assets/
│       │   ├── hero.png
│       │   ├── react.svg
│       │   └── vite.svg
│       ├── components/
│       │   ├── AppShell.tsx
│       │   ├── ChangeJobClientModal.tsx
│       │   ├── ChangePasswordModal.tsx
│       │   ├── ClientContactsEditor.tsx
│       │   ├── ClientSummaryModal.tsx
│       │   ├── DocumentEditModal.tsx
│       │   ├── EditTenantModal.tsx
│       │   ├── EngineerTimesheetModal.tsx
│       │   ├── JobAuditLogs.tsx
│       │   ├── JobCommunications.tsx
│       │   ├── JobDocuments.tsx
│       │   ├── JobEditDetails.tsx
│       │   ├── JobMedia.tsx
│       │   ├── JobPnL.tsx
│       │   ├── JobWorkLogs.tsx
│       │   ├── MergeClientModal.tsx
│       │   ├── NotificationCenter.tsx
│       │   ├── RecordEditPanel.tsx
│       │   ├── SearchableAutocomplete.tsx
│       │   └── WorkLogEditModal.tsx
│       ├── contexts/
│       │   ├── AuthContext.tsx
│       │   ├── ReminderContext.tsx
│       │   └── ToastContext.tsx
│       ├── pages/
│       │   ├── AdminSettings.tsx
│       │   ├── ClientList.tsx
│       │   ├── Dashboard.tsx
│       │   ├── Engineers.tsx
│       │   ├── JobCreate.tsx
│       │   ├── JobDetail.tsx
│       │   ├── JobList.tsx
│       │   ├── Login.tsx
│       │   ├── LogisticsGrid.tsx
│       │   ├── PropertyList.tsx
│       │   ├── ResetPassword.tsx
│       │   └── UsersList.tsx
│       └── utils/
│           ├── api.ts
│           ├── clients.ts
│           ├── londonTime.ts
│           ├── permissions.ts
│           ├── reactSelectTheme.ts
│           └── refetch.ts
└── scripts/
    ├── backup-db.sh
    ├── check-typecheck-command.mjs
    ├── deploy-single.sh
    ├── deploy.sh
    ├── docker-cleanup.sh
    ├── rollback-single.sh
    └── rollback.sh
```

## 2. Folder and naming-convention guide

### Folder responsibilities

| Area | Observed responsibility |
|---|---|
| `backend/src/routes/` | Express routers, endpoint validation, permission checks, request/response handling, and in some modules substantial database/business logic. |
| `backend/src/services/` | Reusable business operations that benefit from their own module, such as `jobStateMachine.ts`, `authService.ts`, and `pdfService.ts`. The separation is partial; not every route delegates all business logic to a service. |
| `backend/src/middleware/` | Shared request pipeline concerns: authentication, origin checks, rate limits, request IDs, validation/error handling. |
| `backend/src/lib/` | Infrastructure and reusable primitives: Prisma client, logging, permission helpers, S3, sessions, sockets, and utilities. |
| `backend/src/config/` | Environment loading, validation, and typed application configuration. |
| `backend/src/__tests__/` | Backend Jest tests, setup, shared auth helper, and mocks. |
| `backend/prisma/` | Prisma schema, seed entry point, and timestamped SQL migrations. |
| `backend/scripts/` | Backend-local bootstrap, seed, data-reset, monitoring, and maintenance utilities. |
| `backend/templates/` | Handlebars document templates and reusable partials. |
| `frontend/src/pages/` | Route-level screens, with route-level lazy loading in `App.tsx`. |
| `frontend/src/components/` | Reusable UI, app shell, job panels, editors, and modals. |
| `frontend/src/contexts/` | Cross-page React state/providers for auth, reminders, and toasts. |
| `frontend/src/utils/` | API fetch wrapper, permission/refetch helpers, and other shared frontend utilities. |
| `frontend/src/assets/`, `frontend/public/` | Imported build assets versus static public files. |
| `frontend/.agent/` | Frontend-specific agent rules and skills. |
| `docs/` | Product requirements, technical references, operational runbooks, ADRs, and plans. |
| Root `scripts/` | Repository-level deployment, backup, rollback, cleanup, and validation scripts. |
| `.github/workflows/` | CI, image build, and deployment automation. |

### Naming patterns observed

- **TypeScript modules:** generally `camelCase.ts`, for example `jobStateMachine.ts`, `errorHandler.ts`, and `workLogReceipts.ts`.
- **React components and pages:** `PascalCase.tsx`, for example `JobDetail.tsx` and `NotificationCenter.tsx`.
- **Backend tests:** `*.test.ts`; names often combine a resource/topic with a subtopic, such as `jobs.assignment.test.ts` and `auth.sessionCookie.test.ts`.
- **Prisma migrations:** timestamp prefix plus a short `snake_case` description; each migration is its own directory with `migration.sql`.
- **Prisma database models:** model names are `PascalCase` (such as `Job`); fields use `camelCase`; `@@map` maps tables to `snake_case` names such as `jobs` and `work_logs`.
- **API route paths:** plural resource names, often kebab-case for multiword paths, for example `/api/jobs`, `/api/work-logs`, and `/api/job-media`. Nested resources appear under parent resources.
- **Document templates:** `snake_case.hbs`; partial filenames start with `_`, such as `_company_header.hbs`.
- **Environment variables:** uppercase `SCREAMING_SNAKE_CASE`, documented in `.env.example`.
- **Shell scripts:** action-oriented names such as `backup-db.sh`, `deploy-single.sh`, and `docker-cleanup.sh`.
- **Documentation:** mostly descriptive `.md` files; the repository uses both uppercase and mixed-case names (for example `DEPLOY.md`, `AppFlow.md`, `Runbook_Migrations.md`). For a new project, pick one consistent convention.

These are **observed conventions**, not proof that every project file follows a strict enforced naming policy.

## 3. Frontend, backend, Docker, and REST organization

### Frontend

The frontend is a separate npm package under `frontend/`, built with React, TypeScript, and Vite. `src/main.tsx` mounts the app; `src/App.tsx` defines routes, wraps providers, and lazy-loads route pages. `AppShell.tsx` contains the authenticated layout, while pages compose reusable components and shared contexts. The API wrapper in `src/utils/api.ts` uses credentialed browser requests; `vite.config.ts` proxies `/api`, `/socket.io`, and `/uploads` to the backend in development.

Notable organizational characteristics:

- Pages are grouped by route, not by feature folder.
- Components, contexts, and utilities use separate shared folders.
- Styling is plain CSS through `index.css` and `App.css`.
- PWA configuration lives in `vite.config.ts`.
- Frontend agent instructions and design rules live inside `frontend/AGENTS.md` and `frontend/.agent/`.

### Backend

The backend is another separate npm package, under `backend/`. `src/server.ts` creates the HTTP server, attaches Socket.IO, connects Prisma, and handles shutdown. `src/app.ts` configures middleware, mounts the `/api` routers, serves an optional local uploads fallback, and registers not-found/error handling. Environment configuration is validated in `src/config/index.ts`; persistence is defined in `prisma/schema.prisma`.

The backend uses a **layered, but not strictly layered**, structure:

1. Middleware handles cross-cutting request concerns.
2. Route files group endpoints by resource.
3. Services hold reusable domain operations where appropriate.
4. `lib/` holds shared infrastructure helpers.
5. Prisma schema and migrations define persistence.

A notable design choice is that some route modules, especially `routes/jobs.ts`, contain validations, data access, business rules, auditing, and event emission together. So a new project should reuse the folder boundaries if useful, but shouldn’t assume every endpoint follows a strict controller → service → repository pattern.

### REST/API

The API is mounted at `/api` from `backend/src/app.ts`; routers are grouped by resource. Examples include `/api/jobs`, `/api/clients`, `/api/properties`, and nested paths such as `/api/jobs/:jobId/line-items`.

Patterns visible in the route code:

- `GET` for reads and list/filter operations.
- `POST` for creation.
- `PATCH` for partial updates and specific actions such as job status transitions.
- `DELETE` for removal; jobs use a soft-delete field and have a restore action.
- `express-validator` chains validate route params, query values, and body fields.
- Authentication and granular permission checks are applied through middleware/helpers.
- `backend/src/middleware/errorHandler.ts` centralizes common error-to-HTTP responses.
- `jobs.ts` demonstrates pagination, filtering, optimistic version checks, audit logging, and Socket.IO event emission.
- `jobStateMachine.ts` centralizes allowed job status transitions instead of treating status as an arbitrary field update.

### Docker, reverse proxy, and deployment

Docker and proxy configuration is split across several locations:

- `backend/Dockerfile` is a multi-stage Node image build. It generates Prisma client and compiles TypeScript in the build stage, then packages runtime files and Playwright Chromium in the production stage.
- `backend/docker-compose.yml` runs the backend and PostgreSQL services.
- `backend/docker-compose.test.yml` defines a test PostgreSQL service.
- `backend/docker-compose.prod.yml` defines a production database and blue/green backend services.
- Root `Caddyfile` proxies API and Socket.IO requests and serves the frontend SPA from `/app/frontend/dist`.
- `backend/nginx/` includes Nginx configuration and a Let’s Encrypt helper.
- `backend/ecosystem.config.js` provides a PM2 process configuration.
- Root `scripts/` contains deployment, backup, rollback, and Docker cleanup scripts.
- `.github/workflows/` separates CI, image building, and deployment workflows.

**Important for adaptation:** in the inspected tree there is no root `package.json`, no root `docker-compose.yml`, and no `backend/docker-compose.dev.yml`. The README and compose file names should be checked against the exact checkout before copying startup instructions. Keep a new project’s Docker commands, docs, and actual file names aligned.

## 4. Agent prompt to reuse this organization

Copy and adapt this prompt for the coding agent working on your **other** project:

```text
Use the repository rehman-vlookup/affinitty_01 as a READ-ONLY organizational
reference. Do not edit, commit to, create branches in, or otherwise change
that reference repository. Do not copy its product code, secrets, customer
data, branding, or domain-specific business rules.

My new project:
- Name: [PROJECT NAME]
- Purpose: [WHAT IT DOES]
- Frontend: [FRAMEWORK / LANGUAGE]
- Backend: [FRAMEWORK / LANGUAGE]
- Database: [DATABASE / ORM]
- API style: REST
- Deployment/runtime needs: [DOCKER / PROXY / CLOUD / OTHER]

First inspect the reference repository's current tree and relevant configuration
files. Treat its structure as inspiration, not as a requirement to duplicate
its implementation. Build the new project in the target repository only.

Use a clear full-stack layout inspired by this organization:

- Separate frontend and backend packages when both are needed.
- Backend: organize source into routes, services, middleware, lib/shared
  infrastructure, config, tests, and types where those boundaries make sense.
- Frontend: organize source into route-level pages, reusable components,
  contexts/providers, and utilities; keep static public assets separate from
  imported source assets.
- Database: keep the schema, migrations, and seed code together in the
  backend's database tooling directory.
- Templates: keep email/PDF or other server-rendered templates in a dedicated
  backend templates directory.
- Operations: keep backend-local bootstrap/seed scripts with the backend and
  repository-wide deploy/backup/rollback scripts in a root scripts directory.
- Documentation: provide a root README, architecture/API docs, environment
  examples, setup instructions, and deployment/runbook docs as appropriate.
- CI: keep repository workflows under .github/workflows.
- Docker: use a backend Dockerfile and clearly named Compose configurations
  for development, test, and production only when those environments are
  needed. Keep proxy configuration and deployment instructions consistent
  with the actual files.

Use consistent naming:
- React components/pages: PascalCase filenames.
- General TypeScript modules: camelCase filenames.
- Tests: colocate with source or use a dedicated test directory; use a
  consistent *.test.ts / *.test.tsx suffix.
- Environment variables: SCREAMING_SNAKE_CASE.
- REST paths: plural resource nouns; use one consistent convention for
  multiword paths and nested resources.
- Database migration names: timestamp plus a concise, consistent description.
- Documentation and scripts: choose consistent naming and use it throughout.

For REST endpoints, keep concerns understandable and testable:
- Group endpoints by resource.
- Validate path, query, and body inputs.
- Apply authentication and authorization on the server.
- Centralize error handling.
- Put multi-step domain workflows in services when that improves clarity.
- Do not let route files grow into unstructured collections of unrelated logic.
- Use explicit status/action endpoints for state transitions when the domain
  requires transition rules.

Before implementing, propose the target tree tailored to this project and
briefly explain each major folder. Then implement the smallest useful structure
that fits the requested features—do not create empty folders or unnecessary
abstractions just to imitate the reference.

Provide safe .env.example files, but never commit actual secrets. Use separate
package manifests where the project truly has separate frontend/backend
packages. Make setup, test, typecheck, build, and Docker commands match the
files that actually exist.

After implementation:
1. Show the final tree.
2. Explain the frontend, backend, REST, database, Docker, and deployment flow.
3. List the commands to install, run, test, typecheck, and build.
4. State what was adapted from the organizational reference and what was
   intentionally not copied.
5. Report any checks you ran and their results.
```

**Reference links:** [repository tree](https://github.com/rehman-vlookup/affinitty_01/tree/098ba085f3f636508076cfb099aedb5a554d6a4e), [README](https://github.com/rehman-vlookup/affinitty_01/blob/098ba085f3f636508076cfb099aedb5a554d6a4e/README.md), [backend app setup](https://github.com/rehman-vlookup/affinitty_01/blob/098ba085f3f636508076cfb099aedb5a554d6a4e/backend/src/app.ts), [job routes example](https://github.com/rehman-vlookup/affinitty_01/blob/098ba085f3f636508076cfb099aedb5a554d6a4e/backend/src/routes/jobs.ts), [frontend routes](https://github.com/rehman-vlookup/affinitty_01/blob/098ba085f3f636508076cfb099aedb5a554d6a4e/frontend/src/App.tsx), and [Dockerfile](https://github.com/rehman-vlookup/affinitty_01/blob/098ba085f3f636508076cfb099aedb5a554d6a4e/backend/Dockerfile).