# Phase 5.2 — Horizontal homepage and sculpture choreography

Implemented locally from `9adf95c`; awaiting visual approval. Stage 5.1 remains the session entrance. No circular route transitions, section/text/image reveal system, gallery motion, new dependencies, publication or cleanup are included.

## Four scenes, one native scroll surface

All four approved compositions now mount as labelled sections, with one H1 and three H2s retaining the same typography. At widths of at least 1024 px, viewport heights of at least 640 px, fine-pointer input and no reduced-motion preference, GSAP ScrollTrigger pins the existing exhibition frame and maps native vertical scrolling to a horizontal track. The navigation stays inside the pinned frame. Scene travel is three exact panel widths; each composition clips its own overflowing decorative artwork, as the original frame did.

Scrubbing uses a 0.55-second catch-up; gentle settling uses native scroll progress, with inertial prediction disabled. This avoids skipping chapters after a fast gesture or snapping to an intermediate scene during initial positioning. No wheel or touch gesture is prevented. Explicit chapter controls animate the native document scroll coordinate and remain ordinary links for modified clicks and direct entry.

Mobile, coarse-pointer, narrow/short viewports and reduced motion use ordinary vertical document flow with all four sections accessible. Breakpoint/orientation/preference changes retain a semantic scene position. Keyboard focus cannot enter inactive horizontal panels; chapter activation focuses the visible heading. Native scrolling remains interruptible, and the natural end does not wrap automatically. The existing explicit next-chapter control retains its deliberate final-to-first link.

## URLs, history and restoration

Chapter controls push one history entry. Passive scene changes replace the current `panel` query, preserve other query parameters and do not create a history entry for every scene crossing. Existing independent page routes are unchanged. Back/Forward and route returns restore the remembered scene position using bounded local history-key records; the existing React Router restoration remains in place. Its stable key function distinguishes homepage query URLs for unkeyed initial entries (`default`), while keyed homepage navigation retains per-entry restoration. The existing Work query key and keys elsewhere remain unchanged. This prevents a previous default homepage offset from overriding a direct chapter URL, without restoring old chapter offsets during passive scrolling. Initialization reconciles after font/document readiness and Router restoration. Command cancellation, destination-key checks and teardown guards prevent superseded chapter work or reverted timelines from overwriting the current route or saved position.

## Sculpture motion

The original geometry, materials, camera, lighting, fasteners, rails, grids and approved posters are unchanged. The existing six-second orbital/construction-plane study now combines with a small scene-exit offset. One GSAP timeline owns continuous rendering; there is no additional requestAnimationFrame loop. Motion pauses behind the entrance, offscreen, when the document is hidden or when the user selects Pause artwork. Reduced motion and the vertical homepage use the static pose. The discreet pause/resume control is available in the horizontal homepage only.

Context loss reveals the approved poster and pauses motion; restoration resumes when appropriate. Resize, visibility, entrance and intersection observers/listeners are scoped and removed on unmount. Pin spacers, styles, subscriptions, tweens and queued initialization work are cleaned up without killing unrelated animation contexts.

## Recording flash investigation

The previous Stage 5.1 mobile direct-project recording begins with the previous homepage at 0.00 seconds, then the new entrance around 0.10 seconds. Its capture harness started screencasting before `Page.navigate`, after changing the viewport. This homepage-before-loader frame is a recording lead-in, not the new page's entrance disappearing. The desktop clip's brief plain cream first frame is distinct: a cold document can paint its background before React mounts.

New navigation recordings retain actual source frames privately and exclude pre-content-paint lead-in frames using the requested document's recorded first-contentful-paint timing. This is disclosed trimming, not generated/interpolated animation. Stage 5.1 bootstrap appearance has not been redesigned.

## Focused verification

Actual production-preview browser evidence covers four-scene forward/reverse native wheel movement, intermediate scrub positions, settling, explicit controls, history, route returns, sculpture rendering/pause, direct chapter entrance, mobile touch scrolling and reduced motion. Additional checks cover responsive/coarse-pointer/live-preference transitions, keyboard activation, rapid commands, route interruption, repeated remounts, context loss/restoration, poster/query preservation, direct project entry and V2 desktop/mobile smoke checks. Development StrictMode and protected-asset/source checks supplement the production evidence.

Lint, both builds, whitespace and approved-asset integrity are checked. All 26 screenshots, 15 covers/45 variants and existing About/Contact artwork remain unchanged. Prior Stage 5.1 failure/recovery evidence is retained and reused; its only source adjustment selects the visible homepage heading when the entrance completes. The existing large sculpture-chunk warning remains for Phase 6. Browser emulation is not physical-device, full assistive-technology or production performance certification.

Motion recordings, settled PNGs, verification reports and the review ZIP are private and outside the repository. Stop at visual approval. No Stage 5.3 implementation, commits or pushes.
