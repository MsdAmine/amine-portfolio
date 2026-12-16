# Stage 6.4 — SEO, accessibility and production security

Baseline: `89fd28f`. V3 remains a separate, non-indexable build. No production domain is approved and no deployment configuration has been applied remotely. V2's entry, content, public assets, robots/sitemap and root `vercel.json` are unchanged.

## Targeted dependency corrections

Only the affected lint/build dependency paths were updated within compatible ranges: cross-spawn 7.1.0 → 7.1.2, minimatch 11.0.8 → 11.0.13, semver 6.3.1 → 6.3.2 and 7.8.5 → 7.8.6. All satisfy their existing parent ranges. Registry patches available at execution time supersede the minimum patches identified during planning.

A refreshed audit also reported the existing Vite 8.3.3 development-server advisory, GHSA-p4f5-76q4-ffq7. Vite was patched to 8.3.7 after checking Node engines and the installed React/Tailwind plugin peer ranges. Its required Rolldown/native dependency updates are retained. No direct dependencies, overrides, forced audit fixes or unrelated upgrades were introduced. These packages run in tooling; the Vite advisory concerns network-exposed development servers, not the deployed static application. Final full and production-only audits, dependency resolution and lockfile dry-run checks are recorded privately.

## Route-aware SEO and indexing controls

One typed registry supplies the 20 public page heads and four review/legacy entries. Initial route HTML and client navigation share titles, verified descriptions, social-image alternatives and canonical rules. Filter/panel query changes retain their parent metadata. Errors and review/study entries remain noindex and have no canonical.

Defaults are deliberately fail-closed:

- `V3_INDEXING` defaults to `disabled`; HTML and HTTP responses declare `noindex, nofollow`. Crawlers may fetch pages to read that directive. Robots does not advertise a sitemap, and the generated sitemap has no entries.
- `V3_APPROVED_ORIGIN` is unset. No canonical or `og:url` is borrowed from V2. Once an owner-approved HTTPS origin is explicitly supplied, it provides canonical URLs and verified Person/WebSite structured identity data.
- `VERCEL_URL`, when available, supplies absolute preview social-image URLs only. Local builds without an origin retain root-relative image paths. It cannot enable indexing or supply canonical URLs.
- Enabling indexing additionally requires `V3_INDEXING=enabled` and `VERCEL_ENV=production`. Missing approval origin, invalid values and preview environments fail the build. The enabled mode is exercised only in a reserved `.example` test fixture.

The future public sitemap contains the five principal pages and 15 project pages. CV language alternatives are downloads, not alternate-language versions of the website. No fabricated dates or technical achievements are added. Body content remains client-rendered; this stage supplies static route heads, not SSR or full prerendering.

## Focused accessibility

The homepage now exposes a main landmark without changing its DOM layout, motion hook or sculpture. The root error shell gains the same skip link as normal routes. Existing focus restoration, live statuses, inactive-scene isolation, native downloads and reduced-motion behavior remain intact.

The preliminary button contrast concern came from an older CSS rule overridden by approved Phase 5 styles. Rendered normal, focus and hover states retain the existing charcoal/orange/cream treatment; no speculative recoloring was applied. Focused browser evidence checks landmarks, labels, image alternatives, text contrast, keyboard interactions and narrow reflow. This is not a claim of a complete WCAG audit or assistive-technology certification.

## Isolated V3 routing and headers

`npm run build:v3` still writes `dist-v3`, now with generated route documents, robots, sitemap, a branded 404 and a routing manifest. `npm run preview:v3` uses the enforced-header static preview, including genuine 404 responses and PDF range support. Development HMR remains separate from production CSP.

`npm run build:v3:vercel` prepares a separate Build Output API artifact under ignored `artifacts/v3-vercel/.vercel/output/`, with explicit route rules, filesystem assets and a final HTTP 404 rule. It does not modify the root Vercel configuration or select/promote a deployment. Only that isolated artifact is intended for any separately authorized future V3 deployment; serving `dist-v3` under the V2 configuration would not apply its routing contract. Node 24 is used for verification scripts that import the shared TypeScript registry.

V3 CSP permits same-origin scripts, styles, fonts, images and connections; it denies inline event handlers, objects, frames, base URLs and form submissions. Optional structured data receives exact content hashes. No broad inline/eval permissions are added. MIME/frame protection, referrer and restrictive permissions headers accompany the policy; clipboard writes remain self-only. Real browser checks exercise approved GSAP/WebGL interactions under enforcement and deliberately blocked synthetic script injections separately. TLS/HSTS, deployment protection and platform header behavior require later authorized live verification.

Both historical CSPJ image paths remain excluded from V3 development/preview and generated artifacts. Missing assets do not fall back to HTTP 200 application HTML.

## Verification and limits

Private evidence contains lint/build/audit results, route-head and HTTP tests, desktop/mobile screenshots and focused browser recordings. Existing Stage 5.5 and Stage 6.2–6.3 evidence supplies unchanged lifecycle, screenshot-delivery and download baselines; the full historical suites were not repeated. New checks cover the changed metadata/routing/header boundaries and representative motion, history, keyboard, reflow, reduced-motion and V2 behavior.

All original public files and approved asset hashes, both CVs, V2 sources/configuration and the ancestry push guard are checked for preservation. Restricted backups, earlier private evidence, historical cleanup scripts and Support ticket work are outside this change. Nothing is staged or published. Cross-browser, physical-device, assistive-technology and comprehensive production performance testing remain Stage 6.5. The sculpture chunk warning remains visible; it is not suppressed.
