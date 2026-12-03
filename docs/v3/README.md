# V3 visual approval prototype

The selected typography is now Playfair Display Italic 500, with Semibold Italic 600 for AM and Inter Medium 500 for controls. Current desktop/mobile captures are in `artifacts/v3/font-selection/review.html`; see [selected-typography.md](selected-typography.md). The earlier reviews remain archived. Phase 4 has not started.

Scope: phases 1–3 only. No production routing, horizontal-scroll implementation, commits, pushes, or deployments.

The concept board supplied by Amine is the primary visual acceptance reference. Static compositions and the detailed artwork prototype require Amine's explicit visual approval before phase 4.

V3 has one cream/orange/black light theme. Private repositories are excluded from public-facing content. Forks must carry upstream attribution and may not imply original authorship.

This worktree is isolated from the existing functional V2 portfolio.

## Open the visual review

The browser evidence and recording are in `artifacts/v3/review.html`. Open that local file after generating the review; it works without a running Vite server. `artifacts/` is ignored and is not production content.

For the live prototype, run `npm run dev:v3 -- --port 5193 --strictPort` from this worktree and open `http://127.0.0.1:5193/exhibition.html?view=review`.

The existing V2 retains `index.html`, `src/main.tsx`, `src/App.tsx`, its stylesheet, content modules and assets. V3 uses `exhibition.html` and `src/v3/main.tsx`; `npm run build:v3` writes only `dist-v3/`. Normal V2 development/build commands remain available.

## Approved dependency strategy

Installed for the artwork prototype: GSAP, its React integration, Three.js, and Three.js types. ScrollTrigger is included with GSAP but the horizontal-scroll journey has not been implemented. React Router is intentionally deferred until approved phase 4. Lenis remains unchanged for V2 and is not instantiated by V3.

## Reproduce the evidence

`scripts/v3-capture.mjs` uses hidden Chrome through the DevTools Protocol; it does not require an additional browser-automation dependency. It records real browser output. The V2 baseline server must be on port 5191 and V3 on 5193 for the full `stills` run.

- `node scripts/v3-capture.mjs stills`: desktop/mobile compositions, matching artwork posters, reduced-motion state.
- `node scripts/v3-capture.mjs motion`: twelve seconds of real browser screencast frames.
- `node scripts/v3-encode-motion.mjs`: timestamp-based frame sampling into WebM using the host's existing FFmpeg installation.
- `node scripts/v3-build-review.mjs`: offline review page, reference copy and manifest.
- `node scripts/v3-capture.mjs verify`: light theme, lost-context poster, public collection/attribution, CV and video playback checks.
- `node scripts/v3-capture.mjs narrow`: targeted 320px compositions.

Capture and encoding scripts document host-specific Chrome/FFmpeg paths. They are review utilities, not production dependencies. The reference image remains the unmodified user-supplied board, copied only into the ignored local evidence folder.

## Mandatory gate

Present the static compositions and detailed engineering artwork prototype together. Wait for Amine's explicit visual approval before any phase-4 work. The completed review package is not approval. Do not implement production routes, the horizontal journey, typed loading or circular transitions until the gate is passed. Commits, pushes and deployments remain prohibited.
