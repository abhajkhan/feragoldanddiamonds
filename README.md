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

Database work needs the two local environment files described in `.env.example`:
```sh
npm run db:status    # list pending migrations on fera_dev
npm run db:migrate   # apply them to fera_dev
npm run test:db      # test the schema in a temporary area of fera_dev
```
Add `-- --production` to the first two commands to target the production database.

`npm run dev` also serves the API in `api/` and `server/`, using `fera_dev`. Admin login:
```sh
npm run admin:password              # set the local admin password
npm run admin:password -- --vercel  # print the two values to add in Vercel
npm run test:admin                  # test login, sessions and rate limiting
```

`npm run build` produces the static client in `dist/client` and the associated Sites worker packaging. `node scripts/export-standalone.mjs /path/to/preview.html` exports a single self-contained HTML file after building.

## What is included

- Original FERA brand assets, responsive hero and layered jewellery motion.
- Lightweight jewellery story, signature ring scene, category tiles, editorial chapters and showroom contact details.
- The FERA Edit and occasion galleries: 29 AI-refined design previews plus 20 original catalogue views (including earring trays), category filtering and swipe/arrow navigation.
- Product detail dialogs with preview-specific WhatsApp enquiries, provisional source photo comparisons, and verified original catalogue references in original mode.
- Local optimized WebP catalogue photographs, illustrative campaign imagery, licensed font subsets and reduced-motion support.
- Build/export scripts, worker, tests and project design instructions.

## Catalogue and imagery

The curated catalogue snapshot was obtained from FERA's existing catalogue API on 27 December 2026. It is not a live inventory feed. Product reference identifiers are retained in `src/catalog.js`; no current pricing, weights, certifications or availability are inferred. Concept campaign photography is illustrative and not necessarily an available product. Original catalogue photographs remain separate from the concept campaign images.

## Production safety

The production application remains on `main`. Don't merge this experimental branch wholesale into `main`; review and integrate approved changes into Next.js deliberately. This prototype is deployed independently on the preview project. No production configuration or credentials are included.

## Known limitations

The signature ring scene is a high-resolution animated camera push-in rather than true 3D geometry. The catalogue snapshot and external links should be reviewed with the shop owner before launch.


## Refined photography workflow (Phase 4)

The supplied ZIP contains 33 portrait images: 5 rings, 6 necklaces, 6 bangles and 16 earrings. A warm-ivory lighting system unifies the set. The initial satin-background earring-2 through earring-5 variants are omitted in favour of earring-rep-01 through earring-rep-04, whose backgrounds match the flat ivory styling. The 29 selected previews are exported at 480px and 960px width; two sizes together total 2,818,330 bytes (87.4% less than the 22,282,930-byte selected input set). The 480px variants total 485,648 bytes. Original assets remain separately available; AI outputs are not verified product records.

`src/refinedCatalog.js` stores descriptive names, the supplied file names and internal preview codes; source associations are visual matches only, not verified SKU mappings. Unmatched preview enquiries ask FERA to identify the actual design. Before a client launch, obtain owner confirmation of every design and image association. Re-generate the preview files when necessary with `python scripts/prepare-refined-assets.py /path/to/extracted/refined` (requires Pillow). Original ZIP remains the project owner's source archive.

## Signature Motion (Phase 4.3)
- Viewport-triggered, bounded gallery card reveals; selected category changes reset the rail without delaying interactions.
- Native swipe/scroll navigation with visible range and a proportional progress rail.
- Editorial image curtain reveals, gentle hover/press feedback, and an animated product detail viewer.
- Previous/next browsing in the active collection, source photo comparison, zoom toggle and mouse-position detail inspection at the original 960px detail size (2D photography).
- Reduced-motion mode disables decorative entrances and transitions, keeping explicit zoom/navigation functional.
- No new dependencies or changes to the approved hero. Run `npm run test:motion` for gallery geometry and detail-navigation regression tests.
