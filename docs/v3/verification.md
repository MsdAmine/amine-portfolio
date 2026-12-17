# Current V3 verification

Stage 6.6 technical verification is complete at checkpoint `6878fdb` (2026-12-17). **Production cutover remains NO-GO.** Local technical acceptance does not clear the separate historical privacy gate or the deployment-administration and rollback-verification blockers. Sensitive remediation details and review evidence remain outside Git.

## Final technical results

- All 20 public routes rendered with HTTP 200, readable headings, disabled indexing, no canonical and no desktop horizontal overflow. All 15 project entries retain their approved status: ten screenshot-backed studies use all 26 originals; five unfinished projects use artwork and concise verified summaries only. Content was checked against unchanged approved evidence, not newly executed source applications.
- All 15 covers, 45 cover variants, 26 original screenshots, 126 responsive derivatives and both bilingual CV hashes remain intact. Approved attribution, credits, fictional-data captions and validation limits are preserved.
- Of 23 unique rendered external links, 22 returned HTTP 200 after redirects. LinkedIn returned provider status 999 and remains unverified pending a manual signed-out check; this is not a confirmed broken link.
- Contact mailto/subject, clipboard success and denied-copy fallback, keyboard English/French downloads on About and Contact, and mobile language controls/reflow passed. CV responses and approved hashes passed; unchanged PDF text, metadata and hyperlink checks reuse Stage 6.3 evidence. Mail delivery was not attempted.
- Lint, V2 and V3 builds, the isolated V3 Vercel artifact, security tests (2/2), production tests (6/6), full and production dependency audits passed. Both audits reported zero known vulnerabilities. All 292 public files matched across applicable outputs. V3 indexing remains disabled with no configured canonical origin and an empty sitemap.
- Current V2 production remained functional and served the approved compatibility CV and project replacement image. No deployment, account configuration or production cutover occurred.

## Final-build mobile Home performance

Three matched cold/fresh-session Lighthouse laboratory runs used simulated mobile conditions with the genuine first-visit entrance enabled; no loading work was bypassed.

| Measurement | Run 1 | Run 2 | Run 3 |
| --- | --- | --- | --- |
| Performance | 97 | 97 | 97 |
| LCP | 2.402 s | 2.397 s | 2.392 s |
| TBT | 2 ms | 8.5 ms | 4 ms |
| CLS | 0 | 0 | 0 |
| Transferred bytes | 351,587 | 351,587 | 351,587 |

All runs met Performance >= 90, LCP <= 2.5 s and TBT <= 200 ms. Lighthouse Accessibility and Best Practices scored 100; SEO scored 63 with deliberate noindex retained. Scores do not establish full accessibility compliance or field performance. A separate fresh eligible mobile visit confirmed zero WebGL calls, zero Three.js/sculpture requests, one poster request and initial scene 01 with heading focus. The sculpture chunk and ineffective gallery-import warnings remain visible; wider layouts may still load the interactive renderer.

## Evidence reuse, limitations and release gates

Earlier browser, motion, history/restoration, reduced-motion and lifecycle evidence was reused where source and asset hashes remained unchanged. The final compiled V3 entry matched the preceding verified artifact. See [Stage 6.5 verification](phase-6-5-verification.md) for browser coverage and confirmed corrections. Desktop/mobile emulation and Windows WebKit coverage are laboratory results; Windows WebKit is not native Safari.

Physical phones, native iOS/macOS Safari, screen readers, actual browser zoom, production CDN/field Core Web Vitals and thermal/battery effects remain unverified. Automated accessibility checks do not replace assistive-technology testing. LinkedIn requires manual verification. No broader source-project completion or functionality claim is implied.

Production cutover requires separate approval, resolution of the independent privacy gate, and authorized confirmation of Vercel build settings, active deployments/aliases and a verified sanitized rollback target. Administrative access returned HTTP 403, so those settings and bindings remain unverified. Retain the existing Vercel project and production URL; validate an isolated V3 preview/artifact before any separately approved cutover. Keep indexing disabled until explicitly approved. Public route responses, security headers, metadata origins, downloads, asset delivery and rollback readiness require post-deployment verification.

Verification introduced no source changes, staging, commits, pushes, deployments or storage cleanup. Earlier Phase 4.3 approval and verification remain documented in [Stage 4.3.5](phase-4-3-final-verification.md); the historical handoff below is retained.

The following early handoff is historical, not the current branch/worktree state or authorization boundary.

---

# Phases 1–3: visual approval handoff

Historical checkpoint status below is superseded by the current completion record above. The original handoff details are retained as history.

## Isolation and preservation

- Worktree: `C:/Users/mouss/.codex/worktrees/7258/amine-portfolio`.
- Branch: `feature/v3-interactive-exhibition`.
- Base and current HEAD: `766b40d`; no new commit was created.
- Original checkout: `C:/Users/mouss/Documents/amine-portfolio`, still on `main` with a clean working tree.
- All changes remain unstaged. No push, PR, deployment or repository visibility change occurred.
- Diff verification confirmed the V2 HTML, React entry, App, stylesheet, data, components, hooks, project images, CV, Vite config, security script and Vercel configuration are unchanged from HEAD.
- V3 uses an independent HTML/React entry and build output. Existing V2 functionality was not replaced.

## Deliverables

- `artifacts/v3/review.html`: self-contained local review index referencing the captured screenshots, video and copied original concept board; works without a running server.
- 45 browser PNG captures across `desktop/`, `mobile/` and `baseline/`, plus a capture of the review index itself.
- Desktop, 390px mobile, 320px narrow, 768px, 1024px and 1920px homepage compositions.
- Static name/percentage entrance, four homepage panels, gallery, gallery overlay state, Data & AI gallery, representative E-commerce and CKD details, About, Toolkit, Contact, and a detailed engineering study.
- Detailed native Three.js annulus with 56 individually modeled sectors, fasteners, slots, inset rails, construction mesh, section grids, spheres and orbital paths.
- Matching transparent PNG posters captured from the same WebGL scene.
- `artifacts/v3/artwork-motion.webm`: 1440 × 900, 11.9 seconds, actual Chrome screencast. The source recording contains 598 browser frames; 357 distinct frames were sampled using their timestamps for 30fps playback. This does not establish a rendering-performance benchmark.
- `docs/v3/inventory.md`: coverage and classification of the 19 public repositories returned by the connection; one private repository is withheld. Fourteen gallery records plus five supporting records account for the public inventory. Forks identify their upstream authors.

## Checks

| Check | Result |
| --- | --- |
| `npm run lint` | Passed after final source change |
| `npm run build:v3` | Passed after final source change |
| `npm run build` | Passed; existing V2 CSP hashes verified |
| `npm run test:security` | Both existing tests passed |
| `npm audit --audit-level=low` | Zero vulnerabilities |
| `git diff --check` | Passed |
| Chromium static capture pass | 36 recorded checks; zero runtime errors, failed responses or horizontal-overflow findings |
| Chromium functionality/fallback pass | 8 recorded checks; zero runtime errors, failed responses or horizontal-overflow findings |
| Targeted 320px pass | 3 recorded checks; zero runtime errors, failed responses or horizontal-overflow findings |
| Actual recording playback | 1440 × 900 metadata, 11.9-second duration, playback advanced successfully |
| System dark preference | V3 remained light; no theme switch |
| Reduced motion | Artwork canvas remained unchanged over the observation interval |
| Actual WebGL context loss | Matching poster remained visible; lost canvas hidden |
| Inventory presentation | 14 gallery + 5 supporting records, Data & AI present, both fork attributions visible |
| CV resource | HTTP 200 |

The source reports are retained under `artifacts/v3/browser-report-*.json`, with recording provenance under `artifacts/v3/motion/`.

## Deliberate boundaries and remaining work

The percentage/entrance, gallery overlay and page compositions are visual proofs. Preview query parameters are not production routing. No horizontal-scroll journey, real typed asset loader, circular page-transition controller or complete project-content implementation was added.

The static prototype's main bundle is approximately 903 kB minified / 252 kB gzip because Three.js is eagerly included. Production code splitting, broader performance work and production V3 CSP/hosting verification belong to later approved phases. Existing security tests validate the preserved V2 entry, not a deployed V3 application.

Browser evidence is Chromium on this Windows host. Firefox, WebKit, physical mobile devices and real Safari were not tested. Gallery covers are deterministic abstract editorial drawings, not screenshots of the applications. Existing authentic media remain preserved for the later case-study implementation.

The primary acceptance criterion is Amine's comparison with the attached concept board. Passing code checks does not replace visual approval.
