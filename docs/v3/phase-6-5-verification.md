# Stage 6.5 — compatibility and laboratory verification

Baseline `413c097`. Completed locally; awaiting owner review. No staging, publication, deployment or storage cleanup.

## Confirmed corrections

- An immediate Escape following rapid navigation could use an older blocker callback in Windows WebKit. Transition progression now reads the router's current blocked destination. The original failure reproduced three times; the correction passes repeated WebKit checks and targeted Chrome, Firefox and Edge checks.
- About's meaningful graduation year now uses a text-only orange shade with 3.22:1 contrast on cream, exceeding the 3:1 requirement for its large type. Global palette, layout and typography remain unchanged. Decorative exhibit/sequence numerals retain their approved treatment; they convey no required information.
- Existing chapter controls and technology containers have explicit group roles so their accessible names are valid. No layout or motion changes accompany these semantics.

## Coverage and laboratory baseline

Chrome 159, Edge 159, Playwright Firefox 159 and Windows WebKit 27.2 launched successfully. Chrome/Firefox/WebKit cover eight representative routes at desktop and mobile viewport widths; Edge covers homepage, gallery and Contact plus focused navigation. All 15 project routes were checked in Chrome. Additional 320/768/1024/1920 px reflow, orientation, keyboard/focus, text-spacing, forced-colors and reduced-motion checks are recorded privately. Windows WebKit is not native Safari verification.

Lighthouse 13.7.0: three fresh-session cold runs per route/profile, pinned default desktop/mobile settings, local gzip preview with the existing strict security headers. The full 18-run matrix preceded source changes. Results remain applicable to loading/rendering code, which the confirmed corrections do not optimize; the matrix was not repeated after semantic corrections.

| Route | Performance median, desktop / mobile | LCP median, desktop / mobile | TBT median, desktop / mobile |
| --- | --- | --- | --- |
| Home | 92 / 63 | 0.889 / 4.243 s | 196 / 1,008 ms |
| Work | 99 / 93 | 0.626 / 3.012 s | 0 / 102 ms |
| NutriSafe Website | 99 / 93 | 0.668 / 3.018 s | 0 / 92 ms |

CLS is 0–0.0095. Sampled Lighthouse Accessibility and Best Practices scores are 100; these are not WCAG certification. SEO remains 63–66 because indexing is intentionally disabled and no canonical production origin is approved. Genuine first-visit entrance was retained throughout. LCP can precede entrance completion; custom readiness/entrance measurements are included in the private report.

Three 20-second desktop traces use Intel UHD through ANGLE/D3D11, without recording overhead: active-frame p50/p95/p99 approximately 7/14/14.1 ms, 455 draw calls per rendered frame, 468 buffer creations and 1,236,580 uploaded buffer bytes. Mobile viewport emulation remains static. Counts are resource proxies, not total VRAM or physical-phone performance. Three mount/unmount cycles release detached contexts; unchanged shared-geometry disposal evidence is reused.

## Resilience and optimization disposition

Delayed fonts, failed images with keyboard Continue, failed lazy modules, offline recovery, unavailable WebGL, context loss/restoration, pause/resume and offscreen suspension pass the focused laboratory checks. The failed-module recovery was checked again after the transition correction. Session-complete reloads skip the entrance; the no-cache laboratory server does not establish CDN-warm behavior.

The sculpture chunk remains 573.70 kB minified / 144.97 kB build gzip. CPU sampling identifies WebGL context creation and shader synchronization as prominent initialization costs. Splitting its mandatory renderer would not remove that work. Gallery data is intentionally already eager for route metadata; the ineffective dynamic-import warning has no demonstrated loading benefit to justify restructuring. No optimization was retained or performance gain claimed. Prior rejected import, instancing and drawing-buffer experiments were not repeated. Both build warnings remain visible.

## Final verification and limits

Lint, V2/V3 builds, two security tests, four V3 production-contract tests and dependency audits pass. All 291 original public files, 15 covers, 45 cover variants, 26 original screenshots, 126 screenshot derivatives and both approved CV hashes are preserved. V2 sources/configuration and local browser regression remain intact; indexing remains disabled. The ancestry push guard is unchanged. Historical privacy evidence, backups and cleanup tools are outside this stage.

Private evidence includes the browser matrix, raw audits, baseline/corrected checks, measurements, screenshots and two short browser recordings. Raw tool findings are retained with their dispositions, including decorative contrast exceptions and corrected harness assumptions.

Physical phones, native macOS/iOS Safari, screen readers, actual browser zoom, production CDN behavior, thermal/battery effects and field Core Web Vitals remain **UNVERIFIED**. Headless keyboard automation, viewport/touch emulation and simulated Lighthouse mobile are explicitly distinguished. Mobile homepage LCP/TBT remains a performance risk for release review; no field-INP claim follows from laboratory interaction timings.
