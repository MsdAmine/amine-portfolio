# Current V3 verification

Stage 6.5 is complete locally and awaiting owner review. See [Stage 6.5 verification](phase-6-5-verification.md) for browser coverage, confirmed corrections, laboratory measurements, preservation checks and remaining release gates. Private screenshots, recordings and raw measurements remain outside Git.

No subsequent stage, storage cleanup, staging, commits, pushes or deployments were performed. Earlier Phase 4.3 approval and verification remain documented in [Stage 4.3.5](phase-4-3-final-verification.md); the historical handoff below is retained.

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
