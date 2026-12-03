# Amine Moussaid Portfolio

Software engineering portfolio built with React, TypeScript, Vite and Tailwind CSS. It includes light/dark themes, a multilingual intro, accessible project case studies, desktop previews, Lenis scrolling and restrained motion with reduced-motion fallbacks.

## Local development

Use Node.js 24 and npm 11 (the production-readiness audit environment).

```sh
npm ci
npm run dev
```

Before submitting changes:

```sh
npm run lint
npm run build
npm run preview
```

`build` runs TypeScript checks and produces `dist/`. `preview` serves that build locally; it is not a hardened production server. Security-policy tests use the built-in Node test runner (`npm run test:security`); there is no configured automated UI test suite. Keep dependencies and generated output out of commits.

## Projects

Featured:

- **E-commerce Microservices**: in progress; the diagram and case study distinguish implemented behavior from planned work.
- **CSPJ Mini-Mail**: institutional messaging and administration.

Other work:

- NutriSafe / SafeBite: EMSI Tech Hackathon.
- Artisan Marketplace.
- E-Recruitment System: completed.

Project descriptions, status, source evidence and visual metadata live in `src/data/projects.ts`. Profile, skills and experience live in `src/data/profile.ts`. Preserve the verified project selection and avoid inventing features or metrics.

## Structure and assets

- `src/App.tsx` assembles sections; `src/components/` contains the UI.
- `src/index.css` owns typography, layout, theme tokens, focus styles and reduced-motion rules.
- `src/hooks/` manages theme transitions, scrolling, section safeguards and magnetic actions.
- `public/projects/` contains authentic project visuals; `public/cv/` contains the resume.
- `index.html` contains metadata and the early theme/intro safeguards.

Technology icon sources and licenses are in `public/technology-icons/ATTRIBUTION.md` and `LICENSE-devicon.txt`. README prose is excluded from Tailwind class detection so documentation edits cannot generate accidental utilities. The CSPJ WebP is a lossless derivative with identical decoded pixels. The now-unreferenced original PNG and `public/icons.svg` were removed only after explicit approval and a fresh reference check. Do not remove original or apparently unused assets without approval.

## Verification checklist

- Check narrow mobile through desktop widths, text zoom, both themes and keyboard focus.
- Exercise the intro, heading reveals, reduced motion (including live changes), anchor interruption/history, and theme transitions.
- Verify toolkit selection, project previews, inline image readability, case-study disclosures and all links.
- Test resume download and email-copy success/failure. Email links open the user's mail client; the portfolio does not send messages.
- Inspect browser console/network errors, heading clipping, horizontal overflow and layout shifts.

Lighthouse scores are lab measurements, not field Core Web Vitals or proof of full accessibility/security. Audit first visits with the intro enabled and repeat visits separately; do not disable approved behavior to inflate scores. Record tool versions, viewport/throttling, three-run desktop/mobile medians, bundle sizes and limitations when comparing builds. Browser automation should cover Chromium, Firefox and WebKit; WebKit automation does not replace testing real Safari or physical devices.

## Production-readiness snapshot (2026-12-03)

Lighthouse 13.7.0 / Chrome 159, production build served by local Vite preview. Three cold runs per profile, using the desktop preset and default simulated mobile throttling; the approved intro remained enabled. Values below are medians; all raw reports were retained outside the repository.

| Measurement | Desktop before / after | Mobile before / after |
| --- | --- | --- |
| Performance | 100 / 100 | 98 / 98 |
| Accessibility | 100 / 100 | 100 / 100 |
| Best Practices | 100 / 100 | 100 / 100 |
| SEO | 92 / 100 | 92 / 100 |
| LCP | 608 / 584 ms | 1955 / 1972 ms |
| Total blocking time | 0 / 0 ms | 83 / 75 ms |
| CLS | 0.000271 / 0.000271 | 0 / 0 |
| Transferred bytes | 487036 / 417672 | 170021 / 169518 |

CSS output decreased from 37507 to 33868 bytes (gzip: 8260 to 7707). Main JavaScript remained essentially unchanged (292172 to 292180 bytes). The final verification mobile batch scored 98 in all three runs. An earlier post-fix batch had median 97 (range 93 to 98); all runs were retained and no guaranteed speed improvement is claimed. The approved entrance takes about 2.5 seconds, which is different from Lighthouse's LCP measurement.

Both full and production-only npm audits reported zero known vulnerabilities. Chromium, Firefox and WebKit passed the same before/after functional checks at 390px and 1440px in both themes, including intro/repeat visits, anchors, toolkit controls, previews, disclosures, downloads, clipboard feedback, focus, theme changes and reduced motion. Browser screenshots were compared separately; unchanged layout and identical CSPJ decoded pixels are checked independently of timing-dependent animation frames.

Local anchors and assets resolved. Two GitHub evidence requests returned 429 and LinkedIn returned 999; those links remain unverified rather than classified as broken. Real Safari/devices, field Core Web Vitals, a full accessibility audit, deployment headers and a penetration test were not covered. Lighthouse still flags font render blocking, initial unused JavaScript and image sizing; initial-viewport coverage is not sufficient evidence to remove working interactions.

## Deployment requirements

Deploy `dist/` to a static host over HTTPS. Serve `/robots.txt` as plain text and verify the resume, icons and project URLs resolve directly. Google Fonts currently supplies Inter; include font-network failure in deployment testing.

The production origin `https://amine-portfolio-opal.vercel.app/` was verified on 2026-12-03: HTTP 200, matching portfolio identity, working resume and social image, HTTPS/HSTS and Brotli compression. Canonical/social absolute URLs, robots and a single-page sitemap are configured locally for this origin. The live deployment inspected still had no canonical and returned 404 for robots/sitemap; these local changes must be deployed before they can be verified publicly. Section fragments are not separate sitemap pages.

`vercel.json` configures nosniff, DENY framing protection, strict-origin referrers, restricted device permissions and an enforced CSP. Scripts and styles are limited to self/explicit font hosts plus SHA-256 hashes of the built HTML's approved inline initialization blocks. Inline event handlers and style attributes are denied; there is no `unsafe-inline`, `unsafe-eval`, wildcard host, fixed nonce or blanket style exception. Direct style-property updates and Web Animations API behavior are verified under enforcement. The policy was exercised in Chromium, Firefox and WebKit, both themes, desktop/mobile viewports: 12 cases, zero application CSP violations, with injected scripts/styles/event handlers blocked. Native clipboard access and a framing attempt were also checked. Clipboard writing remains allowed for this origin. See [Vercel header configuration](https://vercel.com/docs/project-configuration/vercel-json#headers) and [MDN style attribute CSP behavior](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src-attr).

`npm run build` verifies the policy against the actual production HTML, including HTML newline normalization. If an intentional inline initialization change invalidates the hashes, review it, run `node scripts/security-headers.mjs --write` against the newly built `dist/index.html`, rebuild, run `npm run test:security`, and repeat enforced-header browser checks before deployment. Never bypass a failed hash check or refresh hashes without reviewing the changed code. Local `vite preview` does not apply Vercel headers by itself.

The inspected live response had HSTS but lacked these custom policies. The local configuration still needs deployment and public response verification; no deployment was performed. Vercel preview-toolbar or analytics injection is not allowlisted because the application does not require it. If enabled later, evaluate it explicitly instead of widening script permissions. An npm audit finding of zero known vulnerabilities is not a guarantee of security.

External audit recordings, temporary scripts, image trials and shared browser caches are not deployable site content. Inventory their absolute paths, sizes and provenance separately; retain them until deletion is explicitly approved.

## Author

- [GitHub](https://github.com/MsdAmine)
- [LinkedIn](https://www.linkedin.com/in/amine-msd/)
