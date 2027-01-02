# FERA Digital Showroom: plan

**Status: APPROVED by the owner on 2027-01-02.** Changes to a decision need the owner's agreement and an update here.
Last updated: 2027-01-02. Progress is tracked in [PROGRESS.md](PROGRESS.md).

## 1. Goal
Let the shop add and manage its own products through a private admin page, and show them in a digital showroom on a dedicated collections page. This is a showcase: no cart, checkout, payments or customer accounts. Customers enquire on WhatsApp.

## 2. Decisions

### Confirmed by the owner
| # | Decision |
|---|---|
| C1 | Product photos load from cloud storage and product details from a database, not from source code. |
| C2 | A separate admin page is used to upload and manage products. |
| C3 | Every product shows an approximate, rounded price, its weight, details and a description. |
| C4 | One common disclaimer explains that gold rates change daily and prices are approximate. |
| C5 | The "Refined / Original" switch is removed. Only refined photos are shown. |
| C6 | The current homepage stays, and a dedicated collections page is added as the digital showroom. |
| C7 | No cart or buy-now. |
| C8 | Implementation starts only after this plan is reviewed and finalised. |

### Approved with this plan
| # | Decision | Reason |
|---|---|---|
| P1 | Stay on Vite + React; add Vercel Functions in `api/`. | Keeps the approved design; no rewrite. |
| P2 | Neon Postgres for product data. | Supports filtering and sorting. |
| P3 | A new Vercel Blob store, separate from the live site's. | The live site's "Explore" page lists every file in its store, so new uploads would appear there. |
| P4 | One shared shop password for admin. | Simple; named accounts can be added later. |
| P5 | The shop types each price; the site does not calculate it. | Matches C3. Calculation would need daily rates, making charges and stone costs. |
| P6 | A product cannot be published without name, category, photo, weight and price. | Enforces C3. |
| P7 | AI-refined photos keep a short label, and the shop confirms each photo matches a real piece before publishing. | A price and weight now sit beside the photo, so it must represent a real item. |
| P8 | The homepage shows featured and occasion picks only; the full catalogue lives at `/collections`. | Gives each page a clear purpose. |
| P9 | Admin can adjust many prices at once by a percentage, with rounding. | Gold rates move daily; editing each product by hand is too slow. |
| P10 | The shop can add its own categories, starting with the current four. | The range can grow without code changes. |
| P11 | Optional details are purity, metal colour, stones and size. | Shown only when filled in. |
| P12 | The disclaimer wording in section 4 is approved, and is editable in admin. | The shop can refine it without a code change. |

## 3. Pages

### Homepage `/`
Hero, mobile layout, story, signature and visit sections are unchanged.
- FERA Edit: featured products only, with price and weight on cards. The photo switch is removed.
- Occasion gallery: products marked "occasion".
- "Beauty in the details": uses one product chosen in admin; the section is hidden if none is chosen.
- Category tiles and "View all" open `/collections` instead of the old site.

### Collections `/collections` (digital showroom)
- Responsive product grid with category filters, search by name or reference, and sorting (newest, price, weight).
- Cards: photo, name, weight, approximate price.
- Filters are kept in the address (`/collections?category=rings`), so they can be shared.
- Price disclaimer visible near the top of the page.
- Loading, empty and error states. Errors offer the WhatsApp contact.
- The visual design will be agreed before this page is built (phase 4).

### Product view `/collections/<product>`
- Extends the existing viewer: zoom, previous/next and focus handling are kept.
- Each product has its own shareable link.
- Shows photos, name, reference, approximate price, weight, details, description and the disclaimer.
- WhatsApp enquiry includes name, reference and product link.

### Admin `/admin`
- Login and logout.
- Product list with search, category and draft/published filters.
- Add and edit form, photo upload from phone or computer, preview, publish/unpublish, reorder, delete with confirmation.
- Shows when each price was last updated, so old prices are easy to find.
- Adjusts prices in bulk by a percentage, for all products or one category, with rounding and a preview before saving.
- Adds and renames categories.
- Edits the common disclaimer.
- Loaded separately, so visitors do not download admin code. Not indexed by search engines.

## 4. Product fields
| Field | Needed to publish | Notes |
|---|---|---|
| Name | Yes | |
| Reference code | Automatic | Editable and unique, e.g. `FERA-RINGS-01` |
| Category | Yes | Starts with Rings, Necklaces, Earrings, Bangles & Bracelets; more can be added in admin |
| Photos | Yes, at least 1 | First is the main photo; each can be marked AI-refined |
| Weight (grams) | Yes | Up to 3 decimals |
| Approximate price (₹) | Yes | Whole rupees, rounded by the shop; shown as "Approx. ₹45,000" |
| Price updated on | Automatic | |
| Purity | No | e.g. 22K, 18K |
| Metal colour, stones, size | No | Shown under "Details" when filled |
| Description | No | Short paragraph |
| Status | Automatic | Starts as draft |
| Featured / occasion / detail feature | No | Controls homepage placement |
| Sort order | Automatic | Changed by reordering |

**Disclaimer:** "Prices are approximate and rounded. Gold rates change daily, so the final price may vary with the day's rate, exact weight, making charges and taxes. Please contact FERA for today's price."

## 5. Technical design
- **Tables:** `categories`, `products`, `product_images`, `settings` (disclaimer), `login_attempts`. SQL migrations live in `db/migrations/`; applied files are never edited, only added to. The driver is `pg`. Publishing rules P6 and P7 are also enforced by the database.
- **Public API:** `GET /api/products` and `GET /api/products/<slug>` return published products only. Responses are cached briefly, so edits may take about a minute to appear.
- **Admin API:** login, logout, product create/update/delete, bulk price adjustment, categories, photo upload and settings. Every request checks the session on the server.
- **API structure:** one Vercel Function, `api/index.js`, receives every `/api/*` request; routes are listed in `server/app.js`. Every `/api/admin` path needs a session and every write needs a matching origin unless the router says otherwise.
- **Security:** password stored only as a hash in an environment variable; signed, HttpOnly, Secure, SameSite cookie; login rate limit; origin check on writes; server-side validation of input and image type.
- **Sessions:** last 12 hours and are not stored in the database. Logging out clears the cookie on that device; changing the password or `SESSION_SECRET` ends every session.
- **Login limits:** 5 wrong passwords per visitor or 100 in total within 15 minutes.
- **Photos:** the browser shrinks the photo before upload, keeping it under Vercel's 4.5 MB default request limit. The server strips metadata and creates 480px and 960px WebP files.
- **Services:** Blob store `fera-showroom` (public, Mumbai `bom1`) and Neon database `fera-showroom-db` (Singapore). Both connect only to the Vercel project `fera-experience-preview`. Functions should run in Singapore (`sin1`), near the database.
- **Environment variables:** `DATABASE_URL`, `BLOB_STORE_ID`, `BLOB_READ_WRITE_TOKEN`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`. Never committed.
- **Blob login:** pass `token: process.env.BLOB_READ_WRITE_TOKEN` explicitly to every Blob SDK call. Otherwise the SDK prefers Vercel's short-lived OIDC login, which this store rejects in Development.
- **Local development:** uses the separate `fera_dev` database and the `dev/` folder in Blob. Load `.env.local` first, then `.env.development.local`, which points `DATABASE_URL` at `fera_dev`. Refresh credentials with `npx vercel@latest env pull .env.local --environment development`; this also adds `.env*` to `.gitignore`, which should be undone so `.env.example` stays trackable.
- **Sites and standalone builds:** these cannot run the Vercel API, so they use the bundled refined catalogue, without prices. The protected files named in `AGENTS.md` stay unchanged.
- **Link previews:** product links need server-generated titles and images for WhatsApp previews; done in phase 6.

## 6. Phases
Each phase ends with tests, an update to `PROGRESS.md` and small commits on `redesign/fera-experience`.

| Phase | Work | Done when |
|---|---|---|
| 0. Plan | Review this document | Owner approves it |
| 1. Foundation | Database, Blob store, migrations, login, API | Tests pass; drafts never appear in the public API; writes fail without login |
| 2. Admin | Admin page, photo upload, bulk price adjustment, categories | A product can be added and published from a phone; a bulk price change can be previewed and applied |
| 3. Import | Load the 29 refined designs as drafts; shop fills in the details | Shop has confirmed, priced and published the products it wants |
| 4. Collections | Agree the design, then build `/collections` and the product view | Works on phone and laptop, by keyboard and with reduced motion |
| 5. Homepage | Connect homepage sections to the API; remove the switch and original photos | No hardcoded products on the Vercel site |
| 6. Launch readiness | Link previews, sitemap, old-link redirects, hosting plan, full QA | Owner approves launch |

Phase 4 can be built with sample data while the shop completes phase 3.

**Launch is a separate decision.** The live site has `/about`, `/contact-us` and older product links that need replacements or redirects. The preview is also set to `noindex`, which must be removed at launch. `main` is not touched without explicit permission.

## 7. Needed from the owner
- A new Blob store and a Neon database connected to the preview project in Vercel (phase 1).
- Weight, approximate price and photo confirmation for each of the 29 designs (phase 3).
- A decision on Vercel Pro before launch: the free Hobby plan is for non-commercial use only.

## 8. Open questions
None. Q1–Q4 were settled on 2027-01-02 as P9–P12. The collections page design will be agreed at the start of phase 4.

## 9. Not included
Cart, checkout, payments, customer accounts, stock counts, live gold-rate feeds, automatic price calculation, multiple admin roles, 3D models.
