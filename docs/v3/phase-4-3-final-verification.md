# Stage 4.3.5 — Focused final verification

Phase 4.3 is complete locally. The owner approved all 15 original covers, the editorial gallery, the three prototype detail pages and the complete desktop/mobile project-page collection. Phase 4.4 has not started. No cinematic animations, cleanup, staging, commits, pushes or deployments are part of this final verification.

## Evidence reused

The approved Stage 4.3.4 record retains **398 passing browser checks**, 90 actual browser captures and desktop/mobile contact sheets for every project. It covers the 15 routes, all image selections, 320/390/768/1024/1440/1920px layouts, long titles, captions, full-resolution links, uncropped image ratios, attribution, validation limits, keyboard access, route errors and reduced motion. The 398 checks were not repeated. The earlier 78-check gallery review also remains historical evidence; it was not rerun.

## Confirmed fixes only

- **Tablet image hint:** the artwork becomes a half-width plate at 640px, but its HTML `sizes` hint previously switched at 800px. At a 768px, 2× viewport, Learnova's 388px-wide plate requested the 2400px export. Aligning the hint breakpoint with the existing 640px layout selects the 1440px export: **186,012 → 80,964 bytes**, approximately 56% less for that measured cold-cache cover request. Artwork, layout and approved files are unchanged.
- **Heading punctuation:** the new data-driven study headings already ended in a period and also appended the editorial orange dot. The renderer now removes the redundant terminal period. Accessible names retain spaces and a single terminal mark. Titles, typography and substantive content are unchanged.

## Focused results

**36 new checks pass**, with no observed runtime exceptions. These supplement the reused baseline:

- Responsive source selection checked at 390px/2×, 768px/2× and 1440px/1×. Covers retain responsive `srcset` and high fetch priority; screenshots retain native dimensions, asynchronous decoding and native lazy loading. The project route does not download the Three.js sculpture chunk.
- Long-title/reflow spot checks at 320px and 640px pass. Captions remain at least 11px; images have alternatives, pages have one H1, heading IDs are unique, genuine Playfair loads, and full-resolution links receive visible keyboard focus. Chromium's accessibility tree confirms readable heading names. This is focused verification, not an assistive-technology certification.
- All five filters retain the correct collection counts: All 15, Distributed 2, Web 10, Mobile 1, Data & AI 2. Traditional Work/About/Toolkit/Contact navigation passes.
- Desktop return-position probes restore exact scroll offsets through both the archive link and browser Back: 3909px in All and 2202px in Web. Mobile Web returns likewise restore 3874px through both paths. Route/category state and native image dimensions prevent observed restoration shifts. No routing fix was necessary.
- Lint, V2 build, V3 build and diff whitespace checks pass after the two fixes. Fresh integrity verification confirms all **26 approved screenshot hashes/dimensions and 45 responsive exports of 15 original covers**, including byte-identical copies in both builds. Homepage/gallery/shared styles, V2 source/content and image manifests remain unchanged.

Private machine-readable baseline, before/after image-delivery probes, final checks and integrity reports remain outside the repository. Earlier approved visual-review packages remain intact. No original application repository was modified or launched.

## Performance work reserved for Phase 6

| Finding | Current evidence | Phase 6 follow-up |
| --- | --- | --- |
| Existing Vite chunk warning | EngineeringSculpture is approximately 642.7 kB minified / 171.9 kB gzip. It is not fetched on the checked detail routes. | Profile the homepage/WebGL path on slower devices and assess loading strategy without reducing approved artwork quality. |
| Shared application cost | Shared entry approximately 333.6 kB / 105.6 kB gzip; lazy project-page chunk approximately 37.3 kB / 10.5 kB gzip. These are measurements, not additional bundler warnings. | Measure startup, parsing and route interaction on representative devices before choosing optimizations. |
| Native screenshot delivery | All 26 approved WebPs total 4.57 MB across the collection, not per page. Largest: website landing ~954 kB, Artisan catalog ~867 kB. Original-resolution images are retained even at smaller rendered widths. | Consider separately approved responsive derivatives while preserving original hashes and full-resolution links. Native lazy loading may fetch nearby images early; it is not a strict request budget. |
| Field performance unmeasured | Verification uses local Chromium and emulated viewports. Local transfer observations are not production Core Web Vitals. | Measure LCP, CLS and INP under realistic networks; verify caching/compression and real Safari/mobile devices. |

No Phase 6 optimization, animation implementation or hosting change is included now.
