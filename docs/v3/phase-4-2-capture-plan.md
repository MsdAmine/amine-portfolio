# Phase 4.2 — Updated capture plan

Updated 2026-12-05. This supersedes the capture priorities in the initial plan and the Library selection in `phase-4-2-existing-visuals.md`; the historical 85-image review itself is retained unchanged.

## Publication rules

- Exclude Amine Portfolio from the public gallery. The application remains functional; no repository visibility changes are made.
- Mark E-commerce Microservices, Event Delivery Platform, Library Management System, Recyclable Waste Classification and Grand Taxi **In progress**. Publish artistic covers and short verified descriptions only. Defer application screenshots, architecture/evaluation figures and detailed case studies until completion. The detail route retains its existing artwork/summary composition but suppresses the long case study for unfinished records.
- Grand Taxi: only the explicitly requested project name/status and artistic cover are public. No private repository URL or source-derived implementation details. Preserve team attribution if a fuller presentation is approved later.
- Retain Library screenshots in ignored local review evidence. Prior acceptance concerned image quality; it does not authorize public use under the new unfinished-project policy.
- Preserve V2, approved V3 typography/artwork/compositions and fork attribution. CSPJ's current screenshot remains withheld from V3.

## Approved reusable assets

| ID | Project | Image | Native dimensions | Preparation |
| --- | --- | --- | --- | --- |
| V082 | E-Recruitment | Recruiter dashboard with fictional demo data | 1440 × 900 | Byte-identical copy of existing WebP |
| V016 | Learnova | Learner dashboard | 1440 × 900 | Lossless WebP; identical decoded pixels |
| V005 | Learnova | Instructor content builder | 1440 × 900 | Lossless WebP; identical decoded pixels |
| V018 | Learnova | Lesson player | 1440 × 900 | Lossless WebP; identical decoded pixels |
| V048 | Learnova | Mobile learner dashboard | 390 × 844 | Lossless WebP; identical decoded pixels |

Files and machine-readable metadata are prepared in `public/exhibition/projects/`. `approved-assets.json` records captions, dimensions, source asset revisions and source/prepared hashes. Unchanged originals remain in the ignored historical review folder. No approved asset is substituted for a gallery's artistic cover or automatically embedded in a project page by this preparation batch.

## Capture queue

| Project | Current action | Later prerequisites / limitations |
| --- | --- | --- |
| CKD Prediction | Visual review approved; retain desktop-01, desktop-04 and mobile-02 only as selected screenshots | Pixel-identical WebP assets and selection manifest are retained under `public/exhibition/projects/ckd/`; originals remain local. No further model/app execution needed for retention. |
| E-Recruitment | Prepare approved V082 | Preserve demo-data caption and original capture-provenance limitation; future extra workflows require an isolated demo database |
| Learnova | Prepare approved V016/V005/V018/V048 | Preserve demo-data provenance; no account/state mutation or fresh capture now |
| E-commerce Microservices | Deferred until completion | Cover and verified summary only; no API captures, diagram or case study now |
| Event Delivery Platform | Deferred until completion | Documentation scaffold explicitly identified; no simulated implementation visuals |
| Library Management System | Deferred until completion | Retain reviewed screenshots privately; no public exports or case study |
| Recyclable Waste Classification | Deferred until completion | Preserve its models/dataset/results untouched; no app launch, metrics export or figure capture |
| Grand Taxi | Deferred until completion and public-content approval | User-authorized name/status/cover only; no private-source URL or details |
| CSPJ Mini-Mail | Visual selection approved: desktop-03 administration primary, desktop-01 inbox supporting; optimized WebPs and provenance retained in V3 | All message-detail/mobile captures remain private. Existing defects/security findings are documented in `cspj-known-issues.md` without source changes; old screenshot remains blocked. |
| NutriSafe / SafeBite | Pending replacement; no capture in this batch | Fictional profile/allergy data, controlled Android fixture and team attribution |
| Artisan Marketplace | Pending replacement; no capture in this batch | High-resolution fictional catalog; verify author/product-image provenance |
| Car Wash Management | No capture in this batch | Isolated PostgreSQL/demo accounts; fictional vehicles/contact information; preserve existing local changes |
| Medical Office Management | No capture in this batch | Disposable database mandatory before any future startup because development migration fallback can recreate it; synthetic patients and disabled email/reminders |
| JavaScript / Firebase | No capture in this batch | Isolated Firebase/demo account; working routes and data provenance |
| NutriSafe website | No capture in this batch | Verify landing content, image rights and unsupported claims; keep separate from Android project |
| Amine Portfolio | Excluded from public project gallery | V3 screenshots in this batch are private acceptance evidence only |

Supporting configuration/coursework/profile/fork records keep their existing links and attribution; no application capture is scheduled for them.

## Visual evidence and verification

`artifacts/v3/phase-4-2/review.html` combines the five prepared assets, actual CKD browser captures and private V3 inventory/status captures. `ckd-browser-report.json` records the synthetic fixture, viewport dimensions, observed output and browser checks. `ckd-before.json` / `ckd-after.json` establish file integrity; `verification.json` records the final comparison.

Screenshots show the real educational warning and observed class output; fixture output is not a performance claim or a clinical diagnosis. No patient records or dataset rows are used as input fixtures. No application code, model settings, evaluation files or source CSS are edited to improve a capture. Normal form entry, expansion, prediction, resize, scrolling and reset are the only application interactions.

Checks: gallery excludes the portfolio; all five unfinished cards show In progress; their direct URLs show artwork/summary without screenshots or long case studies; Grand Taxi has no source link; category filters/history still work; prepared assets load at native dimensions; no Library screenshot enters public assets; CSPJ stays blocked. Run lint and V2/V3 builds, verify CKD hashes/status, and stop only the capture processes created by this batch. No commits, pushes or deployments.

Completed evidence: five approved assets prepared with identical decoded pixels; seven CKD captures; nine V3 browser captures; five CKD interaction checks and nineteen V3 publication/navigation checks passed. The synthetic fixture returned **Not CKD**; changing an input cleared that result, and Reset restored zero measurements. All thirty protected CKD files and its Git status/revision are unchanged. No serialized trained-model artifact exists in the current `models/` directory; the directory is unchanged and the app reconstructed its frozen pipeline only in memory. Lint and V2/V3 builds passed (V3 retains the existing artwork chunk-size warning). Library image hashes have no public copies. A review-only archive is available at `artifacts/v3/phase-4-2-review.zip`; it contains no Library screenshots, browser profile, source data or model files.
