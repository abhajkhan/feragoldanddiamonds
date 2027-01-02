# Progress

Read this first in every session, then [PLAN.md](PLAN.md). Update it before ending a session.

## Now
- **Phase:** 1, foundation (not started)
- **Next step:** build the database schema, login and API (PLAN.md sections 4 and 5)
- **Waiting on the owner:** nothing for task 1a. An admin password is needed for 1b.

## Working method
Each task gets its own new chat. Start by reading this file and the plan, do one task, test it, update this file, then commit.

## Phases
- [x] 0. Plan approved (2027-01-02)
- [ ] 1. Foundation: database, storage, login, API
  - [ ] 1a. Database schema, migrations and local development setup
  - [ ] 1b. Admin login, sessions and rate limiting
  - [ ] 1c. Public product API (published products only)
  - [ ] 1d. Admin API: products, categories, settings, bulk prices
  - [ ] 1e. Photo upload and WebP conversion
- [ ] 2. Admin page
- [ ] 3. Import the 29 designs; shop completes details
- [ ] 4. Collections page and product view
- [ ] 5. Homepage connected to live data
- [ ] 6. Launch readiness

When a phase starts, list its tasks here as checkboxes.

## Setup by the owner
- [x] New Blob store connected to the preview project
- [x] Blob access working from local development
- [x] Neon database connected to the preview project
- [ ] Admin password chosen

## Session log
Newest first: what changed, what was tested, what is next.

### 2027-01-02
- Reviewed the redesign branch and the live site's Blob integration.
- Recorded the owner's decisions on pricing, photos and the collections page.
- Wrote the plan. The owner approved it with all recommendations. No application code changed.
- Linked this folder to `fera-experience-preview`. Created `fera_dev`; write, read and cleanup tests passed.
- Blob upload from local development failed: "OIDC is enabled for this project, but not for the "development" environment." Resolved by adding a read-write token to the connection and passing it explicitly; upload, public read and delete then passed.
- Not yet tested: either service from a deployed function.
- Next: task 1a.
