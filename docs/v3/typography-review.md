# Italic font selection — visual review pending

> Historical comparison record: Amine has since selected option C, which is now applied. See [selected-typography.md](selected-typography.md) for the current system. The earlier screenshots and specimens are retained unchanged.

This refinement is limited to typography proofs in the existing isolated V3 worktree. Phase 4 remains unauthorized. No font has been selected or installed as the default design.

## Compare

Open `artifacts/v3/typography/review.html` locally. It includes native-resolution side-by-side browser captures of both the entrance and homepage, on desktop and mobile, individual captures, DPR 2 captures, the old baseline and a native-text stroke/spacing specimen. The concept board remains the primary visual acceptance reference.

| Option | Genuine italic | Weight | Optical size | Hero tracking | Entrance tracking |
| --- | --- | --- | --- | --- | --- |
| A | Bodoni Moda | 500 | 48 | -0.045em | -0.05em |
| B | Bodoni Moda | 600 | 48 | -0.045em | -0.05em |
| C | Playfair Display | 500 | No optical-size axis | -0.055em | -0.055em |
| D | Cormorant Garamond Semibold | 600 | No optical-size axis | -0.035em | -0.04em |

The baseline uses Bodoni Moda 400 at optical size 96. The stroke study also includes Bodoni 600 at optical size 96 to distinguish a weight-only change from the combined weight/optical-size proofs. B uses -0.06em hero tracking below 361px to keep the orange full stop inside the existing viewport frame.

Fonts are obtained from Google Fonts; the genuine italic source files were independently checked with the existing FontTools installation. All three source files have italic selection flags and nonzero italic angles. Browser reports identify the custom fonts actually rendering each headline, with the requested weight and italic style. Cormorant's variable source has a Light default family name; the browser's rendered face and CSS weight identify the Semibold instance used in the proof.

The proofs enable native kerning and standard ligatures, disable font synthesis, and use neither fake bold nor text stroke/shadow. Kern-on/off letter-pair probes use the actual loaded font. They verify an active kerning response; they are not readability scores. Font sizes, line heights and all surrounding layout remain constant across candidates. Differences in apparent cap height and width belong to the typeface metrics.

## Visual findings

- **A:** preserves the sharp Bodoni character with more substantial stems. Fine connecting strokes remain delicate.
- **B:** stronger stems and presence, while retaining pronounced thick/thin contrast. At 320px the orange full stop initially exceeded the frame; a typography-only tracking adjustment resolves this.
- **C:** recommended for this composition. Curved joins and diagonals remain clearer at mobile sizes, with a dramatic editorial silhouette. No default selection has been made.
- **D:** fluid, calligraphic alternative. It renders at a smaller apparent size than the other candidates at the same CSS size; this gives it a quieter presence in the unchanged layout.

These are visual judgments from the browser captures, not claims that one typeface is universally more legible.

## Verification

- Desktop: native 1440 × 900 CSS viewport, DPR 1, both compositions and all candidates plus the baseline.
- Mobile: native 390 × 844 CSS viewport, DPR 1 and DPR 2.
- Narrow layout: 320 × 844 CSS viewport; all final candidates fit within the frame.
- Side-by-side desktop sheets: native 1440 × 900 iframes in a 2 × 2 grid. Mobile sheets: native 390 × 844 iframes in a four-column row. These are browser captures, not raster resizing/compositing.
- All final capture passes have zero runtime errors, failed resource responses and viewport-edge clipping findings.
- `npm run lint`, `npm run build:v3` and the normal `npm run build` passed. Existing V2 CSP hashes still match.
- No dependencies were added. Source fonts are self-hosted with their OFL licenses and attribution.
- Original V2 remains on clean `main`; the V3 branch remains at `766b40d`, with no commits or staged changes.
- Evidence is Chromium on Windows with emulated viewports; physical devices and other browser/OS rasterizers were not tested.

## Preservation and review URLs

The existing default V3 stylesheet, artwork code, geometry, textures, content, navigation, motion, screenshots and recording are preserved. Only the V3 entry gains an opt-in typography query and an additional stylesheet. Original font assets are retained. The new stylesheet changes the large italic headings only when a valid candidate is requested; navigation, monogram and button typography stay unchanged for comparison.

Example live preview: `http://127.0.0.1:5193/exhibition.html?view=home&typeface=playfair-500`. Replace `home` with `entrance` and `playfair-500` with any candidate ID from the table. A URL without `typeface` keeps the previous composition.

Reproduce the evidence with `scripts/v3-typography.mjs` modes `individuals`, `sheets`, `retina`, `narrow`, and `study`. `scripts/v3-type-review.mjs` assembles the local review and native-text specimen. The source metadata and browser reports are retained in the ignored typography evidence folder.

Stop here for Amine's font selection, followed by visual approval. No Phase 4 work, commits, pushes or deployments are authorized by this typography request.
