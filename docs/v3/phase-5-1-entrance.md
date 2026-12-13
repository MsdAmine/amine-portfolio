# Phase 5.1 — Readiness and circular entrance

Implemented locally from `beaa648`; awaiting visual approval. Only the session entrance is included. No horizontal scrolling, route wipes, section animations, sculpture choreography, new dependencies or publication are included.

## Experience

The initial requested route mounts beneath a cream entrance using the approved drafting composition, Playfair Display Italic 500 name, Semibold Italic monogram and Inter Medium interface. Whole-line clipping progressively reveals the full name without splitting italic glyphs or disturbing kerning. The complete name remains accessible. A GSAP circular mask opens into the requested page with `power3.inOut` easing; unsupported masks use an opacity fallback.

Successful entry is recorded in tab-scoped session storage. Later reloads and navigation in that session bypass the entrance. With storage denied, entry still works; persistence across reloads cannot be guaranteed. Study/review routes bypass the live gate, and the existing percentage study remains deterministic.

## Genuine progress

The percentage is completed critical-task count, not transfer bytes or elapsed time. Five equally weighted tasks cover the requested route becoming available, the two required font families, visible first-viewport image decoding (including the sculpture's fallback poster), and the sculpture's first usable frame or decoded poster fallback. Fonts settle before viewport-image measurement. Routes without images or a sculpture complete the corresponding no-op checks immediately.

Cached resources settle directly. No simulated percentage tween or bulk loading of the 26 screenshots is used. Font failures accept the existing readable browser fallback. Failed essential images do not count as completed; the percentage remains below 100. After eight seconds, a keyboard-accessible Continue action allows entry without falsely completing readiness or recording a successful session. A late successful resource automatically completes entry. Router errors reveal their real recovery interface.

## Lifecycle and accessibility

The underlying route is inert during entry. Focus stays within the entrance and moves to the requested heading when it opens; normal route focus behavior resumes afterward. Escape completes a ready entrance, or bypasses it after the recovery threshold. Reduced motion removes the typing and circular sweep; changing the preference during entry is also handled. Effect cleanup restores scroll access, inert state and listeners, and kills only locally owned animations. Existing React Router restoration remains the sole scroll-restoration owner.

## Verification and review

Production-preview recordings cover desktop 1440×900 and mobile 390×844: cold entry, cached-session bypass, direct project arrival, mobile home, reduced motion, delayed readiness, failed-image keyboard recovery, missing projects, lazy-module failure and poster fallback. Additional browser checks cover denied storage, WebGL failure, font fallback, live motion-preference changes, Escape, unsupported masks, 320/768/1024 widths, development StrictMode and V2 desktop/mobile smoke checks. These are browser-emulation results, not physical-device or full screen-reader validation.

Lint, both production builds, diff whitespace checks and asset integrity pass. All 26 screenshots, 15 covers/45 variants, About artwork and Contact artwork retain their approved hashes; approved assets also match both build copies. Existing homepage, gallery, detail, About, Toolkit, Contact, V2, dependency/configuration files and public assets are unchanged. The existing large Three.js sculpture-chunk warning remains for Phase 6.

Actual browser recordings, settled PNGs, test reports and the review ZIP are retained outside the repository. Raw screencast frames, browser profiles and temporary diagnostic captures are excluded from the review ZIP. Stop at visual approval; no subsequent stage is authorized by this checkpoint.
