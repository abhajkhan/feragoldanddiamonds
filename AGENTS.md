# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Responsive review feedback (2026-12-27)
The user approved the mobile preview. Preserve the mobile layout and motion when refining desktop. At laptop sizes the hero heading, necklace and CTA must fit together inside the visible viewport, accounting for the header and the overlapping next section. Do not introduce permanent clipping of the display font's ascenders or descenders.

## Digital Showroom iteration
Keep the original hero/mobile treatment intact. Homepage must offer meaningful catalogue discovery, not empty motion sections. Use FERA's own existing catalogue photographs for product cards; keep illustrative campaign imagery separate. Do not infer pricing, weights, certifications, or current availability from photos. Product enquiries include catalogue reference and point to the existing catalogue. 

## Git branch policy
Preserve this independent prototype on `redesign/fera-experience`. Do not modify or merge into `main`, which is the original Next.js production application, without explicit user authorization. Keep dependencies, build output, local QA downloads and secrets out of Git. Continue making small descriptive commits on the redesign branch.

## Refined photography iteration (2026-12-27)
Use the owner-supplied AI-refined photography as visually labelled design previews, not verified stock images. Preserve original catalogue images and exact source references separately. The `earring-rep-01..04` images supersede earring-2..5 in the curated presentation (a provisional curation decision). Do not assign actual catalogue SKUs to isolated earrings or visually unmatched images. Any comparison source association is provisional until the shop confirms it. Keep hero and responsive mobile experience intact; create WebP variants at 480px and 960px, lazy-load gallery images and use the detail version on demand.

## Signature motion (Phase 4.3)
Keep collection transitions and the product viewer purposeful, restrained and responsive. Reveal only newly visible gallery cards with a bounded stagger; preserve native horizontal scrolling. Keep the native dialog open during adjacent-piece navigation, restore focus when closing, and reset comparison/zoom on each new design. Image zoom is a photographic crop, not a 3D model. Respect reduced-motion preferences and avoid new animation dependencies. Keep the established hero untouched.

## Mobile review (after Phase 4.3)
The mobile screenshots showed rectangular logo backgrounds and an awkward signature headline/long empty scrolling area. Use the existing logo artwork with actual transparent background rather than screen blending; protect serif ascenders and descenders during hero entry. On phones, fit the signature photograph within the available width, group its heading as “Made to be” / “lived in.”, and remove the long sticky runway. Preserve the desktop composition and reduced-motion behavior.

## Digital showroom plan (2027-01-02)
Before showroom, admin, catalogue or API work, read `docs/PROGRESS.md` and `docs/PLAN.md`. The owner approved the plan on 2027-01-02 and wants each task done in its own new chat: complete one task from the progress file, then stop. Update `docs/PROGRESS.md` before ending each session, and record changed decisions in `docs/PLAN.md`.

Owner decisions that replace earlier guidance: show only refined photographs and remove the Refined/Original switch; show a shop-entered approximate rounded price, weight, details and description for every product, with one common gold-rate disclaimer; keep the homepage and add a dedicated collections page. Never invent prices, weights or specifications.
