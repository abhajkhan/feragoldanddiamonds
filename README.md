# FERA — Elegance in Motion / Digital Showroom

Independent React + Vite prototype for FERA Gold & Diamonds. This branch preserves the approved cinematic homepage and subsequent Digital Showroom iteration. It is not the production Next.js application on `main`.

**Preview:** https://fera-experience-preview.vercel.app/

## Development
```sh
npm ci
npm run dev
npm run build
npm run test:sites
```

`npm run build` produces the static client in `dist/client` and the associated Sites worker packaging. `node scripts/export-standalone.mjs /path/to/preview.html` exports a single self-contained HTML file after building.

## What is included

- Original FERA brand assets, responsive hero and layered jewellery motion.
- Lightweight jewellery story, signature ring scene, category tiles, editorial chapters and showroom contact details.
- The FERA Edit and occasion galleries: 15 curated catalogue views (including earring trays), category filtering and swipe/arrow navigation.
- Product detail dialogs with catalogue-specific WhatsApp enquiries and links to the existing catalogue.
- Local optimized WebP catalogue photographs, illustrative campaign imagery, licensed font subsets and reduced-motion support.
- Build/export scripts, worker, tests and project design instructions.

## Catalogue and imagery

The curated catalogue snapshot was obtained from FERA's existing catalogue API on 27 December 2026. It is not a live inventory feed. Product reference identifiers are retained in `src/catalog.js`; no current pricing, weights, certifications or availability are inferred. Concept campaign photography is illustrative and not necessarily an available product. Original catalogue photographs remain separate from the concept campaign images.

## Production safety

The production application remains on `main`. Don't merge this experimental branch wholesale into `main`; review and integrate approved changes into Next.js deliberately. This prototype is deployed independently on the preview project. No production configuration or credentials are included.

## Known limitations

The signature ring scene is a high-resolution animated camera push-in rather than true 3D geometry. The catalogue snapshot and external links should be reviewed with the shop owner before launch.
