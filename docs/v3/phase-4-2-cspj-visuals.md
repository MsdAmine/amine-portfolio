# Phase 4.2 — CSPJ Mini-Mail screenshot preparation

Prepared 2026-12-05. This is a capture-only batch: no gallery redesign, repository visibility change, commit, push or deployment.

Final visual selection approved: retain only `desktop-03-administration-1440` as **primary** and `desktop-01-inbox-1440` as **supporting**. Their existing optimized WebPs are copied byte-for-byte into `public/exhibition/projects/cspj/`; `selected-screenshots.json` records roles, captions, alt text, original/prepared hashes, native dimensions, capture timestamp, source revision and fictional-data provenance. Both are indexed in `public/exhibition/projects/approved-assets.json`. All four other capture views and their originals/derivatives remain ignored private review evidence. The gallery keeps its approved artistic cover and layout; no screenshot is substituted into its cards or project-page composition by this asset-retention step.

Approval checkpoint verification passed: `npm run lint`, `npm run build` (including security-header hashes), `npm run build:v3`, and asset-integrity checks for all ten approved WebPs across the asset collection. Checks cover hashes, native dimensions, identical decoded pixels and byte-identical V2/V3 build copies; exact CSPJ primary/supporting selection; no unselected CSPJ or Library screenshot in public assets/builds; continued legacy screenshot exclusion from V3; unchanged CSPJ source and thirty protected CKD files. V3 retains its existing large-artwork-chunk warning. The machine-readable report is local at `artifacts/v3/cspj-capture/approved-asset-integrity.json`. Stop here for checkpoint review; no staging, commit or push has been performed.

The historical review below records the capture findings at that time. Current defects/security evidence and audit-mode distinctions are maintained in [cspj-known-issues.md](cspj-known-issues.md); source changes remain out of scope.

## Approved CKD selections

The user approved `desktop-01-empty-1440.png`, `desktop-04-result-1440.png` and `mobile-02-result-390.png`. Their original browser PNGs remain in local evidence. Pixel-identical lossless WebP versions and `selected-screenshots.json` are retained in `public/exhibition/projects/ckd/`. No other CKD view is selected. The model configuration, evaluation results and CKD source remain untouched; no CKD app/model run was required for this retention step. Gallery artwork and project layouts are unchanged.

## CSPJ source and startup

A source checkout was not found in the inspected project roots. Obtained a separate shallow public clone of `MsdAmine/cspj-mini-mail` under ignored capture artifacts at revision `d2736ac63bc1723a8d81ac341ab8fdae26514397`. No tracked file in that clone changed, including dependency manifests, lockfiles, backend source, frontend source and CSS. Existing project repositories were not modified.

- Backend: .NET 10, EF Core SQL Server, JWT cookie authentication and TOTP. Local .NET SDK/runtime are available. The API builds successfully.
- Frontend: React 19 / Vite. Plain `npm ci` fails because `react-quill` declares older React peers. The documented `npm ci --ignore-scripts --legacy-peer-deps` installs the existing lockfile; frontend production build succeeds. No dependency version or source adjustment was made.
- No EF migration files are included. A separate console harness references the existing API project, creates one fresh local SQL Server database from the existing EF model with `EnsureCreated`, and seeds fictional fixtures. The API's normal startup migration check then runs against this database only.
- The temporary database has a unique generated SQL login with `db_owner` membership only in that capture database. No existing application database or original credentials were used. Bootstrap used local Windows-integrated SQL access to create only these new capture resources.
- The custom `Capture` environment avoids Development UserSecrets loading. Connection/JWT/SMTP configuration is generated separately and passed per process. A generated temporary self-signed localhost certificate supports the app's actual Secure/Strict cookie behavior, with a loopback HTTPS frontend/reverse proxy. No real certificate, institutional account or credential is imported.

## Fictional data and notifications

The isolated fixture contains four demo accounts, two fictional structures, six conversations and six messages. All account addresses use the reserved `cspj-demo.test` domain. Names and subjects explicitly identify demo data. Fixtures are seeded directly through the existing EF model; they were not produced by mocking a frontend or API response. App reads, message-detail requests, read-state changes and administration statistics are real backend/database behavior.

Outbound notification delivery is disabled through a rejecting loopback-only SMTP endpoint with no forwarding and dummy configuration. The optional browser EmailJS integration is an unconfigured no-op stub. Capture-browser requests are restricted to loopback and font hosts; external notification hosts are blocked. Audit records **zero SMTP connection/send attempts** during capture. No Compose, Reply, create-user-email or reset-notification workflow was invoked.

Authentication uses the actual password and generated TOTP flow. The Development `123456` bypass was not used; the API ran in `Capture`, where that bypass is inactive. Login/TOTP/QR screens, passwords, signing keys and runtime secrets are excluded from all visual evidence.

## Review candidates

Open `artifacts/v3/cspj-capture/review.html`, or the portable `artifacts/v3/cspj-visual-review.zip`. The package contains six original browser PNGs, six lossless WebP derivatives, a desktop contact sheet, per-image dimensions/hashes and a sanitized provenance/browser report. It excludes source checkout, dependency folders, runtime secrets, TLS material, browser profile and database/login configuration.

| Capture | Decision | Notes |
| --- | --- | --- |
| Desktop inbox, 1440 × 900 | Ready for user visual review | Six fictional conversations; empty reading pane is the genuine unselected-thread state |
| Desktop message detail, 1440 × 900 | Captured; replacement needed before public reuse | Real fetched body and reply editor, but existing header repeats the correspondent under From/To instead of the database recipient; no message sent |
| Desktop administration, 1440 × 900 | Ready for user visual review | Real fixture counts and conversation rows; these are demo values, not production metrics |
| Mobile inbox, 390 × 844 | Supporting visual review | Actual responsive mailbox layout |
| Mobile message detail, 390 × 844 | Replacement needed before primary use | Existing mobile header clips the subject; scrolling body is viewport-limited. Source was not patched to hide this |
| Mobile administration, 390 × 844 | Replacement needed before primary use | Header overlaps/clips title/profile; statistics stack vertically; conversation table is below the initial viewport |

All optimized derivatives retain the exact original dimensions and decoded RGB pixels: 816,523 bytes of PNG evidence become 320,050 bytes of WebP, approximately 61% smaller. No crop, content substitution, redaction or style manipulation was applied to the screenshots. The contact sheet is a labeled composition of these real captures.

The old privacy-sensitive CSPJ screenshot remains blocked from V3. Only the final approved primary/supporting WebPs enter the reusable public asset collection. Message-detail and all mobile images remain private; gallery/project-page compositions are unchanged.

## Limitations and validation

There is no remaining runtime blocker to the three requested desktop captures. Missing migrations and the peer-dependency conflict were handled through external setup without application changes. There is a public-reuse blocker for the incoming message-detail view: `MessagesController` returns all participants except the current user under `Destinataires`, while `Dashboard.jsx` labels that list as To. The captured incoming thread therefore repeats Lina Demo in From/To even though its database recipient is Nora Demo. This pre-existing application mismatch needs a separate source fix before public reuse; it was not hidden through fixture manipulation or image editing. Mobile subject/dashboard-header clipping is also retained as limitation evidence.

Existing dependency findings remain: backend restore reports moderate/high `System.Security.Cryptography.Pkcs` advisories; frontend install reports 23 findings (9 moderate, 13 high, 1 critical). This limited local fictional-data capture is not production or deployment clearance. Dependency remediation is outside the requested screenshot-preparation scope.

The initial portfolio lint traversal also picked up the independent cloned application's existing 122 errors and 5 warnings. Its source is preserved. Portfolio ESLint now excludes generated `dist-v3` and ignored private `artifacts`, matching the capture-evidence boundary; that tooling change does not suppress checks for portfolio source or modify CSPJ's own lint configuration.

Eighteen browser checks passed, covering actual API-backed inbox/admin data, real password/TOTP authentication, fictional email domains, absence of credential forms in captures, no browser runtime exceptions and no SMTP attempts. All source tracked files remain clean. Validate PNG/WebP hashes/pixels, review links and archive contents; run portfolio lint/build checks after retaining the approved CKD public assets. Temporary capture services, database/login and generated secrets/certificate were removed after capture, with ownership checks and SQL verification. Automatic approval review rejected removal of the owned temporary browser-profile directory with the reason "blocked by policy"; that directory remains in ignored local artifacts and is excluded from the review archive. No further removal attempt was made.

Final checks passed: portfolio lint, V2 build/security-header hashes, V3 build, all six PNG/WebP pixel/hash comparisons, three retained CKD selections in the V3 build, review links, seventeen whitelisted ZIP entries, unchanged CSPJ tracked source, removed generated runtime secrets and unchanged hashes for all thirty protected CKD files. The old CSPJ image is absent from V3 output while V2 retains its original copy. V3's existing artwork chunk-size warning remains outside this capture scope.
