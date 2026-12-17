# Stage 6.5.1 — Mobile homepage poster

Implemented locally from `413c097`, preserving all seven starting Stage 6.5 files byte for byte. Awaiting visual/performance review; nothing staged, committed, pushed or deployed.

## Rendering and visual gate

The shared rendering policy selects the approved static sculpture on Home at widths **≤700 px**, matching the existing 390px-tall phone composition. Fresh eligible visits request neither the Three.js sculpture module nor a WebGL context, including after entrance completion. Desktop and wider tablet layouts retain the interactive renderer. Explicit poster study URLs remain supported; automatic selection does not change artwork studies.

Browser comparisons at 320/390/430/700 px retain framing, materials, silhouette, fine drafting details and layout. The approved still retains its original captured orbital phase; it is visually equivalent, not a pixel-identical copy of the live renderer's zero-phase pose. At 768/1023 px the tall composition visibly magnifies the finite-resolution still, so these widths are deliberately excluded from automatic poster selection. Landscape orientations wider than 700 px therefore load WebGL on demand.

One lossless 901×759 WebP is added: **76,804 bytes**, versus the original PNG's 236,490 bytes. Decoded RGBA pixels match exactly; no upscaling or alternate sizes are added. The original PNG and its hash remain unchanged. The homepage-only, media-qualified high-priority preload and both renderer fallbacks share the same WebP URL, preventing duplicate poster requests during upgrades.

- Original SHA-256: `394957714fcf1d36e7e053ee9c62356287e9283ae1917d34fabe1bce2f6cfa46`.
- WebP SHA-256: `2dfd0e26796272935689daa30c15bb11c235692f8b4e3c33b8dab19da3c2b412`.

## Readiness and lifecycle

Entrance and route readiness validate the currently selected path: a decoded poster or an actual desktop first frame. Breakpoint changes invalidate pending decode results and entrance completion tokens; obsolete downloads cannot complete readiness for a replacement scene. No background renderer prefetch, entrance bypass or timing reduction is used. On widening, the poster remains visible during import; narrowing disposes the live scene through its existing cleanup. Downloaded modules remain cached. Upgrade failure retains the poster; failed poster entry offers the existing keyboard-accessible Continue action without caching false success.

Desktop geometry, shaders, camera, animation timing, resource ownership and disposal implementations are unchanged. Static poster mode has no misleading Pause control. Accessibility text and reduced-motion behavior remain intact.

## Matched laboratory measurements

Lighthouse 13.7.0 / Chrome 159, three fresh-session mobile Home runs per comparison, identical simulated throttling and local gzip/security-header server. These are laboratory results, not physical-device or field measurements.

| Metric | Fresh baseline | Lossless-poster candidate |
| --- | --- | --- |
| Performance | 72 / 74 / 75 | 96 / 97 / 97 |
| LCP | 4.018 / 4.356 / 3.975 s | 2.520 / 2.398 / 2.398 s |
| TBT | 564 / 401 / 482 ms | 4 / 11.5 / 11.5 ms |
| Transferred bytes | 655,452 | 351,565 |
| CLS | 0 | 0 |

Network saving: **303,887 bytes (46.4%)**. Added repository storage: **76,804 asset bytes**, separately from small source/documentation changes. Performance and TBT targets pass every run; median LCP passes, but one run exceeds 2.5 seconds by 19.7 ms. The all-runs LCP target is therefore **not fully met**.

Three intermediate PNG-poster audits (91/93/93; LCP 3.08–3.31 s) are retained privately. They justified the approved lossless derivative; nine Home audits total were run, without repeating the Stage 6.5 matrix. After the final performance batch, only a rapid double-breakpoint decode-cancellation guard was refined and verified with targeted races; no further timing batch was run. Its tiny final artifact-size difference is recorded privately.

The remaining LCP element is the poster. Root JavaScript, fonts, render-blocking CSS and image presentation remain on the critical path. The sculpture chunk remains approximately 573.69 kB / 144.97 kB build gzip for desktop; its warning and the gallery's ineffective-dynamic-import warning remain visible. No unrelated optimization or indexing change was made.

## Focused verification

Chrome, Firefox and Windows WebKit verify final WebP decoding, reduced motion, a single poster request and zero fresh-mobile GPU/module work. Additional checks cover desktop choreography/pause, semantic chapter preservation, history, rapid navigation/Escape, delayed/failed poster recovery, failed upgrades, pending-import narrowing and context release. Windows WebKit is **not native Safari** verification. Existing unchanged Stage 6.5 coverage is reused.

Lint, both builds, security tests, six V3 production-contract tests and asset-integrity checks pass. All 291 original public files, 15 covers/45 variants, 26 screenshots/126 derivatives, approved CV hashes, V2 source/configuration and the ancestry guard are preserved. Historical privacy materials and cleanup scripts remain untouched. Private evidence includes desktop/mobile comparisons, an actual breakpoint recording, raw audits, recovery checks and integrity results.

Physical phones, native Safari, screen readers, production CDN behavior and field Core Web Vitals remain unverified. Stop here for Stage 6.5.1 review.
