# API reference

Both endpoints accept POST only (a GET to `/api/enquiry` returned 405). Responses are JSON with an `ok` boolean. Neither has authentication or an origin check.

## POST /api/enquiry

Rate limit: 5 requests per 10 minutes per IP. Every request counts, including invalid ones. Body limit: 16 KB, checked after the body is read.

| Field | Required | Rules |
|---|---|---|
| `fullName` | yes | trimmed, 2 to 100 characters |
| `companyName` | no | up to 150 |
| `phone` | yes | spaces and hyphens removed; 10 digits starting 6 to 9, optional `+91` or `0` prefix. The prefix is stored as typed, not normalised |
| `email` | yes | valid address, up to 254, lowercased |
| `projectLocation` | no | up to 150 |
| `enquiryType` | yes | one of `siteConfig.enquiryTypes`: `Get a quote`, `Request samples`, `Barcode label query`, `Other` |
| `message` | no | up to 2000 |
| `website` | no | honeypot, up to 500; leave empty |

Example request:

```json
{ "fullName": "Test User", "phone": "9876543210", "email": "test@example.com", "enquiryType": "Other" }
```

| Status | Body | When |
|---|---|---|
| 201 | `{ "ok": true, "id": "<uuid>" }` | stored |
| 201 | `{ "ok": true, "id": null }` | honeypot filled; not stored |
| 400 | `{ "ok": false, "error": "Invalid JSON." }` | body is not JSON |
| 413 | `{ "ok": false, "error": "Request is too large." }` | over 16 KB |
| 422 | `{ "ok": false, "error": "Please check the form.", "fields": { "phone": ["..."] } }` | validation failed |
| 429 | `{ "ok": false, "error": "Too many enquiries. Please try again in a few minutes." }` | rate limited |

A missing `fullName`, `phone` or `email` returns zod's raw message ("Invalid input: expected string, received undefined"). A storage failure is not caught by the route.

The stored record is the validated fields without `website`, plus `id`, `receivedAt` (ISO time) and `ip`.

**Testing writes real records.** Point `ENQUIRY_STORE_PATH` at a temporary file first.

## POST /api/chat

Rate limit: 60 requests per minute per IP. The route sets no body size limit.

Request: `{ "message": "where is your office" }` (trimmed, 1 to 300 characters).

Answer, status 200:

```json
{ "ok": true, "result": { "kind": "answer", "answer": "...", "matchedQuestion": "where is your office", "entryId": "sample-2", "score": 2.22 } }
```

Fallback, status 200:

```json
{ "ok": true, "result": { "kind": "fallback", "message": "...", "suggestions": [] } }
```

`suggestions` holds up to 3 matched questions, and only when at least two entries matched. With one weak match it is empty.

| Status | `error` |
|---|---|
| 400 | `Invalid JSON.` |
| 422 | validation message, for example `Type a question first` |
| 429 | `Slow down a little.` |

Errors use the shape `{ "ok": false, "error": "..." }`.

## Checked on 2026-12-01

These checks ran against the earlier build and were not rerun after the front-end change. The API source files have older modification times than the new front end. The current project does not build.

On a local production server: chat answer, fallback, 422 and 400; enquiry 201 (stored and honeypot), 422, 400 and 429; GET 405. The 413 response and the chat 429 are described from the code.
