# Phase 4.2 — Existing visuals review

Reviewed 2026-12-05 on the existing V3 branch. This batch reviews existing images only: no project applications launched, new application screenshots captured, application repositories modified, dependencies added, commits made or changes pushed.

Publication update: the later [capture plan](phase-4-2-capture-plan.md) approves only V082, V016, V005, V018 and V048 for reusable public assets. Library is now In progress and all its screenshots remain private until completion. The classifications below remain historical quality-review decisions, not current publication approval.

## Review evidence

Open `artifacts/v3/existing-visuals-review/contact-sheet.html` locally. It provides project/decision filters, labeled previews, unchanged full-resolution originals, per-image quality/privacy/relevance/provenance notes and links to 29 classified PNG sheets. `contact-sheet.png` is a compact five-project overview, not the complete inventory. The complete written decisions are in `review.md`; `manifest.json` records dimensions, asset revisions and SHA-256 hashes.

The ignored review folder is local evidence, not public content. It includes withheld originals with unresolved identity/health-data provenance. Do not publish it or move it into `public/`. Accepted images are not integrated into V3 by this batch.

| Project | Accepted | Replacement needed | Rejected | Selection |
| --- | ---: | ---: | ---: | --- |
| E-Recruitment | 1 | 0 | 0 | Existing recruiter dashboard; demo counts are not achievements |
| Learnova | 47 | 14 | 10 | Desktop learner dashboard, desktop instructor content builder, mobile learner dashboard |
| Library Management | 5 | 0 | 5 | Dashboard after contrast fix; card-layout borrowing confirmation on desktop/mobile |
| NutriSafe | 0 | 2 | 0 | Withhold pending fictional-data provenance/consent verification or replacement |
| Artisan Marketplace | 0 | 1 | 0 | Replace soft 800 × 590 image; verify author/product-image provenance |
| **Total** | **53** | **17** | **15** | **85 existing images** |

Accepted means suitable for the specific historical/demo interface use described in the manifest, not proof of current runtime behavior, backend correctness or third-party image licensing. Supporting workflow images are not automatically primary portfolio selections. Rejected means excluded from V3 selection; original evidence is retained.

## Provenance and limits

- Learnova: 63 organized screenshots at revision `682fa74e61e93a623fc6fcc3007d5ebbeae3587f`, downloaded without changing the local checkout; every downloaded image matched its Git blob SHA. The [repository screenshot inventory](https://github.com/MsdAmine/learnova-platform/blob/682fa74e61e93a623fc6fcc3007d5ebbeae3587f/docs/report/assets/screenshots/README.md) documents real browser captures, demo accounts and workflow side effects. Eight older local screenshots are explicitly superseded. The asset revision does not independently establish the exact application revision at capture time. Some files are full-page images despite nominal viewport sizes; actual dimensions are recorded. Several images retain QA text, older demo states or clipped forms and need replacement. Raw meeting-room URLs were not visibly printed in the reviewed images; do not export underlying access-bearing link targets. Certificates/scores are demo workflow evidence, not qualifications or outcomes of the portfolio owner.
- Library Management: ten existing issue-review images. Asset commits identify contrast work (`fe14a926e4049f13f35b2ba8cc5dd9d67535924f`) and member borrowing (`fadab7ebd24dca0c697875e5e1843c24ad9ebc39`). Reserved test identity/generic fixture text appears in the reviewed pixels. Before-fix images, redundant table-layout dialogs and the failed-request capture are excluded from the V3 selection. The no-results image is accepted only as intentional empty-state evidence; analytics is supporting evidence with a scrolled heading.
- E-Recruitment: existing 1440 × 900 portfolio asset, introduced in asset commit `492d5d58c5f76e114b2c43403828595cc02d6206`. A clearly labeled demo identity appears, without applicant records or CVs. Exact original application capture revision/process remains unverified by this batch.
- NutriSafe: existing Android screenshots show personalized identity, saved-allergy information and scan classifications; fictional-data status and consent are unverified. Device notification text and heavily wrapped scan text also weaken quality. Preserve team attribution; do not imply clinically validated safety decisions.
- Artisan: existing portfolio screenshot has soft text, author labels and product imagery of unverified provenance. Retain as reference only; do not upscale it to manufacture detail or describe graph recommendations as machine learning.
- Decorative hero assets, icons and design references are excluded: they are not application screenshots. Public source trees were checked for the five reviewed projects; no additional screenshot sets were found beyond the identified Learnova/Library sets and portfolio assets.

## CSPJ privacy hold

The historical `public/projects/cspj-mail.webp` screenshot has been removed from the forward-fix working trees. V2 now references the approved fictional-data CSPJ administration screenshot and its correct native dimensions. The approved selection and capture provenance remain in `public/exhibition/projects/cspj/`. No historical screenshot was copied into review evidence. V3's approved editorial artwork, gallery and project masthead remain unchanged.

The V3-only Vite configuration retains its historical-image URL denial in development/preview and build-output exclusion. The V2 correction changes only the image reference, dimensions and alternative text; its existing layouts and behavior are preserved. This forward fix does not rewrite Git history or remove existing remote/deployed copies. Publication, production remediation and historical cleanup remain separate approval-gated steps.

## Validation

Image evidence is checked for readable files, dimensions, hashes, complete classifications and local contact-sheet links. V3 asset-hold middleware is checked without starting a server. Lint, V2 build and V3 build are required for the Vite configuration change; the resulting V3 output must omit the withheld file while V2 retains it. No project application startup or new browser capture is part of verification.

Completed: lint, V2 build (including security-header hash verification), V3 build, 22 in-process middleware scenarios, 85 classification/hash/dimension checks, 22 byte-identical local evidence copies, 202 local HTML links and 30 PNG sheet/overview reads. The V3 build omits the withheld CSPJ image; the V2 build retains a byte-identical copy. No files under `src/` or `public/` changed, and the three available application checkouts retain their original working-tree state. V3 still reports its existing large engineering-artwork chunk warning; artwork/chunking changes are outside this batch.
