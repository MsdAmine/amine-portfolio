# V3 visual approval prototype

The selected typography remains Playfair Display Italic 500, with Semibold Italic 600 for AM and Inter Medium 500 for controls. Phase 4.1 routing is implemented in the current checkout from checkpoint `39e8dda`; see [phase-4-1-routing.md](phase-4-1-routing.md). The earlier visual and typography reviews remain archived.

Scope: through Phase 4.1 only. Stop before Phase 4.2 project inventory and screenshot preparation. No horizontal-scroll implementation, commits, pushes, or deployments.

The concept board supplied by Amine is the primary visual acceptance reference. Static compositions and the detailed artwork prototype require Amine's explicit visual approval before phase 4.

V3 has one cream/orange/black light theme. Private repositories are excluded from public-facing content. Forks must carry upstream attribution and may not imply original authorship.

V3 and V2 retain independent entry points, commands and build outputs. No additional worktree was created for Phase 4.1.

## Open the visual review

The browser evidence and recording are in `artifacts/v3/review.html`. Open that local file after generating the review; it works without a running Vite server. `artifacts/` is ignored and is not production content.

For V3, run `npm run dev:v3 -- --port 5193 --strictPort` from the current checkout and open `http://127.0.0.1:5193/` or `/review`. Existing preview links still redirect to their canonical routes.

The existing V2 retains `index.html`, `src/main.tsx`, `src/App.tsx`, its stylesheet, content modules and assets. V3 uses `exhibition.html` and `src/v3/main.tsx`; `npm run build:v3` writes only `dist-v3/`. Normal V2 development/build commands remain available.

## Approved dependency strategy

Installed for the artwork prototype: GSAP, its React integration, Three.js, and Three.js types. React Router is now installed for Phase 4.1. ScrollTrigger is included with GSAP but the horizontal-scroll journey has not been implemented. Lenis remains unchanged for V2 and is not instantiated by V3.

## Reproduce the evidence

`scripts/v3-capture.mjs` uses hidden Chrome through the DevTools Protocol; it does not require an additional browser-automation dependency. It records real browser output. The V2 baseline server must be on port 5191 and V3 on 5193 for the full `stills` run.

- `node scripts/v3-capture.mjs stills`: desktop/mobile compositions, matching artwork posters, reduced-motion state.
- `node scripts/v3-capture.mjs motion`: twelve seconds of real browser screencast frames.
- `node scripts/v3-encode-motion.mjs`: timestamp-based frame sampling into WebM using the host's existing FFmpeg installation.
- `node scripts/v3-build-review.mjs`: offline review page, reference copy and manifest.
- `node scripts/v3-capture.mjs verify`: light theme, lost-context poster, public collection/attribution, CV and video playback checks.
- `node scripts/v3-capture.mjs narrow`: targeted 320px compositions.

Capture and encoding scripts document host-specific Chrome/FFmpeg paths. They are review utilities, not production dependencies. The reference image remains the unmodified user-supplied board, copied only into the ignored local evidence folder.

## Current boundary

Amine authorized Phase 4.1 only. Routing, independent pages and error handling are complete; stop before Phase 4.2 project inventory and screenshot preparation. The horizontal journey, typed loading and circular transitions remain for later approved work. Commits, pushes and deployments remain prohibited.
