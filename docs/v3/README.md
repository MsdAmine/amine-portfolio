# V3 ? The Interactive Exhibition

Stage 6.6 technical verification is complete at checkpoint `6878fdb` (2026-12-17). The approved compositions, Phase 5 motion and assets are preserved. **Production cutover remains NO-GO:** technical completion does not clear the separate historical privacy and deployment-administration gates. See [current verification](verification.md) for results and limitations. V3 indexing remains disabled, its production origin is unset and V2 production is unchanged. No deployment or cutover was performed.

## Approved identity and content

The owner-supplied concept board remains the primary visual acceptance reference. V3 uses one cream/orange/black light theme, Playfair Display Italic 500 for editorial headings, Semibold Italic 600 for AM and Inter Medium for controls. The homepage and approved gallery compositions are preserved.

All 15 projects retain original engineering covers, with 45 responsive WebP exports. Ten screenshot-backed studies use all 26 approved application images; the five unfinished entries show only artwork and concise verified summaries. Private repository links, unselected imagery and private evidence remain excluded. Team/fork attribution, credits, fictional-data provenance and validation boundaries are retained. Amine Portfolio remains excluded from the gallery.

## Phase records

- [Routing / Phase 4.1](phase-4-1-routing.md): independent routes, lazy pages, direct URLs, history and errors.
- [Verified inventory](inventory.md) and [approved capture status / Phase 4.2](phase-4-2-capture-plan.md): project selection, provenance and retained exclusions.
- [Editorial gallery / Stage 4.3.2](phase-4-3-editorial-gallery.md): approved cover integration, category filters and asymmetric collection.
- [Three approved prototypes / Stage 4.3.3](phase-4-3-project-prototypes.md).
- [All 15 approved studies / Stage 4.3.4](phase-4-3-project-studies.md).
- [Focused verification / Stage 4.3.5](phase-4-3-final-verification.md): two confirmed fixes, reused 398-check baseline, 36 new checks and Phase 6 performance follow-up.
- [About & Toolkit / Phase 4.4](phase-4-4-about-toolkit.md): visually approved editorial biography, original static cutaway artwork and evidence-backed technology ecosystem.
- [Contact / Phase 4.5](phase-4-5-contact.md): The next chapter, original connector artwork, verified availability and contact actions.
- [Stage 6.4](phase-6-4-seo-accessibility-security.md): route heads, indexing controls, focused accessibility, targeted dependency corrections and isolated V3 security/routing.
- [Verification history](verification.md): current completion pointer followed by the preserved early prototype handoff.

## Run V3 independently

- `npm run dev:v3 -- --port 5193 --strictPort`: local V3 routes at `http://127.0.0.1:5193/` and `/work`.
- `npm run lint`: repository lint.
- `npm run build`: preserved V2 build into `dist/`.
- `npm run build:v3`: independent V3 build into `dist-v3/`.
- `npm run preview:v3 -- --port 5193`: preview the V3 production build.
- `npm run test:v3:production`: focused route-head, indexing, HTTP and security contract checks after building V3 (Node 24).
- `npm run build:v3:vercel`: prepare an isolated Build Output API artifact in ignored `artifacts/v3-vercel/`; does not deploy or change V2 configuration.

V2 retains its original HTML/React entry, content and commands. V3 uses `exhibition.html`, `src/v3/main.tsx` and `src/v3/`. Work remains on `feature/v3-interactive-exhibition` in the existing checkout; no additional worktree is required.

## Dependencies and deferred work

Existing React Router provides routing. Existing Three.js tooling produced the approved static cover exports; the homepage sculpture remains separate. Phase 5 implements the readiness entrance, circular route transitions, horizontal desktop homepage, sculpture choreography and editorial interactions, with reduced-motion support and a vertical mobile fallback. Eligible mobile homepage visits use the approved static sculpture poster without downloading Three.js or creating WebGL contexts. Lenis remains unchanged for V2. No dependencies were added for the gallery or project studies.

The existing large sculpture-chunk and ineffective gallery-import warnings remain visible. Earlier phase evidence is reused where source and asset hashes are unchanged. Stage 6.6 final-build mobile Home Lighthouse runs scored **97/97/97**, with LCP **2.402/2.397/2.392 s**, TBT **2/8.5/4 ms** and CLS **0**. All three runs met the approved targets with the genuine entrance enabled. These are simulated mobile laboratory results, not field Core Web Vitals or physical-device measurements. See [Stage 6.5 verification](phase-6-5-verification.md) for the preceding browser and performance work.

Physical-device, native Safari, screen-reader, actual browser-zoom and production-network coverage remain unverified. Windows WebKit automation does not verify native Safari. Production deployment settings, aliases and a sanitized rollback deployment require authorized operator verification before cutover; current administrative access is blocked. Indexing must remain disabled until separately approved.

## Review evidence

Approved Stage 4.3.4 contact sheets, 90 browser captures and verification records remain in private local review packages outside the repository. Stage 4.3.5 adds only focused checks and small confirmed fixes; it does not replace the approved visual batch or repeat all 398 checks. Browser evidence is Chromium with desktop/mobile viewport emulation, not physical-device or full assistive-technology testing.

Earlier phase 1?3 artwork, typography proofs and motion recording remain archived locally. Existing `scripts/v3-capture.mjs`, typography and review utilities describe those historical capture workflows; they are not production dependencies or the current completion boundary. Private evidence, browser profiles, temporary capture clones and generated build output remain excluded from publication.
