# Phase 5.4 — Editorial reveals and interactive elements

Implemented locally from `eeef052`; awaiting visual approval. No subsequent stage, dependencies, commits, pushes, deployments or storage cleanup.

## Motion ownership

A persistent editorial controller follows the committed route, the entrance opening, the route aperture and active homepage scene. It leaves the existing readiness, transition, scroll restoration and sculpture controllers in charge of their behavior. Outgoing effects complete under the cover; incoming effects wait for the aperture. The sculpture canvas and its poster are excluded from clipping.

Selective headings reveal through measured rendered-line masks. Original text nodes, line breaks, italic shaping, kerning and layout remain intact: there is no character splitting or duplicate accessible text. Line masks run for 720 ms with at most 100 ms total stagger. The homepage's first heading and Work masthead use a 780 ms outline-to-fill treatment on the original text; their normal styles return on completion. Orange punctuation keeps its approved color. Missing font readiness falls back to readable text.

Selected artwork and authentic screenshots use a 780 ms inset reveal without scaling, cropping changes or wrapper geometry changes. A visible clipped lazy image is promoted for loading before decoding, then its declared loading attribute is restored. Offscreen images retain lazy loading. Failed images are released from their masks rather than left hidden. Existing responsive sources, dimensions, captions and full-resolution anchors are unchanged.

## Interaction and restoration

Orange gallery overlays slide within the artwork boundary in 300 ms. Captions remain outside. Completed projects offer a study; unfinished projects offer an overview. The decorative overlay is hidden from assistive technology, while the original project link retains its accessible name.

Buttons fill in 300 ms on fine-pointer hover, visible keyboard focus and touch/pen press. Delegated passive pointer listeners make short touch feedback visible without delaying clicks or navigation. Movement and pointer cancellation clear press feedback; there is no first-tap interception. Primary orange buttons fill with ink and cream text; outlined buttons fill orange with ink text. Existing focus outlines remain visible.

Bounded session memory records completed reveals by pathname and element identity, ignoring category/chapter query changes. Seen elements stay visible after filtering, reverse scrolling and route return. Restored visible content is released immediately; unread content farther below can still reveal when reached. Storage denial falls back to in-memory tracking. Escape completes visible reveals. Reduced motion and forced colors expose content immediately; preference changes, resize, unmount and StrictMode remove owned masks, tweens, listeners, observers and temporary styles.

## Verification and review

- Geometry comparison: 170 elements across eight routes at 1440 × 900 and 390 × 844 match the pre-change baseline within 0.1 CSS pixel.
- Focused browser checks cover text shaping, line-mask retirement, screenshot loading, hover/focus/touch feedback, native first-tap navigation, filtering, Back restoration, rapid routes, Escape, resize, storage denial, reduced motion and forced colors.
- Stages 5.1–5.3 retain their controllers and timings. The entrance adds only an opening notification. Cold mobile entry remains scene 01; desktop chapter URL synchronization remains functional.
- V2 desktop/mobile smoke checks and source comparison preserve the existing portfolio.
- Lint and both builds pass. Manifest SHA-256 checks preserve all 26 screenshots, 15 covers / 45 responsive variants, About artwork and Contact artwork in source and both build outputs. Public assets, project content and dependency manifests are unchanged.

Actual Chrome desktop/mobile motion recordings, settled screenshots, geometry results and focused verification are kept in the private review archive, outside the repository. Mobile uses Chrome touch/device emulation; physical-device and cross-browser review remain unverified. Prior comprehensive verification is reused rather than repeating every project-page check. The existing 573.71 kB sculpture chunk warning remains deferred to Phase 6.
