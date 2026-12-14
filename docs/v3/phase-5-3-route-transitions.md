# Phase 5.3 — Circular route transitions

Implemented locally from `011a3ca`; awaiting visual approval. Only circular page navigation is included. No Stage 5.4 effects, dependencies, commits, pushes, deployments or storage cleanup.

## Navigation ownership

A persistent parent route shell uses React Router's public `useBlocker` hook. It keeps the outgoing view mounted while a cream circle covers the composition, proceeds with the latest navigation, then opens a circular aperture into the prepared destination. Normal cover/reveal durations are 0.42/0.72 seconds, with `power3.inOut` easing. Unsupported masks use opacity. The visible traditional navigation remains available; covered composition, skip and review links are inert. Scroll locking preserves a stable gutter and restores its previous styles afterward.

The shell remains above existing page/error boundaries. It observes router navigation without replacing the router, intercepting native external actions or adding a scrolling engine. Same-path query and hash changes—including categories and homepage chapters—bypass the circle. Downloads and external/mail/full-resolution links retain native behavior.

## Destination readiness and restoration

Router data readiness can precede React's concurrent DOM commit. A location layout effect explicitly publishes the committed destination key before visual preparation may start. Preparation then waits for fonts, Router/homepage layout frames, initial-viewport image decoding, and a usable sculpture frame or approved poster. The existing Router restoration and Stage 5.2 semantic scene restoration remain the scroll owners; this controller does not scroll the destination itself.

Fresh unkeyed homepage landings now use a document-specific restoration key. A saved root offset from another document cannot turn a fresh `/` visit into scene 02. Explicit chapter URLs still select their scene; keyed Back/Forward positions and existing Work category/return-position behavior are retained. Fresh mobile `/` entry is verified at scene 01, including with a synthetic old root offset present.

The sculpture pauses under the route cover through its existing motion policy and a scoped notification; construction, camera, materials, lighting and original posters remain unchanged. Stage 5.1's entrance is unchanged and never receives an additional route wipe on initial entry.

## Interruption and recovery

Blocked requests replace the pending intent rather than queueing animations. A navigation during reveal closes the current aperture smoothly; superseded readiness work is aborted and checked against the current route key. Pending lazy navigation can be superseded without replaying its eventual module arrival. Back/Forward uses the same pipeline. Same-route retargeting also completes without leaving a cover active.

Escape completes the visual effect without cancelling the requested route. A pending route stays covered until it commits; Escape can bypass visual waiting once actual destination content is committed. Reduced motion bypasses the circle and visual wait; changing the preference during a transition resolves its current visual state.

After eight seconds, pending route loading offers **Cancel pending navigation**; a committed page awaiting visuals offers **Continue to page**. These controls use the real router and destination, without manufactured progress or interfaces. Existing 404/500 boundaries are revealed and remain navigable. Resize, unmount and StrictMode cleanup remove locally owned tweens, observers, subscriptions and listeners, and restore inert/busy/scroll state.

## Review evidence

Actual production-preview browser recordings cover desktop gallery/project/history, cover/reveal interruptions, pending-route retargeting, Escape, real error boundaries, pending-module cancellation, delayed-visual continuation, fresh mobile entry and mobile routing, reduced motion and same-route retargeting. Focused checks additionally cover keyboard recovery/navigation, motion-enabled category/hash exclusions, chapter controls/history, context preservation, resize, native download/link contracts, development StrictMode and V2 desktop/mobile smoke behavior.

All 26 approved screenshots, 15 covers/45 variants, About/Contact artwork, typography and approved page compositions remain intact. Integrity checks compare public assets and both builds; protected Stage 5.1/5.2 controller/page/style files are unchanged. Prior verification is reused for unaffected behavior. The existing sculpture-chunk warning remains for Phase 6.

Recordings, settled/recovery PNGs, focused reports and the visual-review ZIP are private and outside the repository. Raw frames, browser profiles and diagnostic harnesses are excluded from the ZIP. They are browser-emulation results, not physical-device or full screen-reader certification. Stop at visual approval.
