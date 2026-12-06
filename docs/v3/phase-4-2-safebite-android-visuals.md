# Phase 4.2 — SafeBite / NutriSafe Android approved visuals

The owner approved the **original-vector home (primary)** and **profile (supporting)** recaptures as replacements for the earlier Android visuals. Both native 1080 × 2400 WebPs are retained at their existing URLs in `public/exhibition/projects/nutrisafe/`, with updated selection metadata, captions, credits and provenance. Superseded glyph captures, removal-confirmation, scanner and historical unverified imagery remain excluded from V3 selection and private.

## Source and team

Captured [MsdAmine/SafeBite](https://github.com/MsdAmine/SafeBite) at `138c6aea25cb4eccfd1221e23a32b4513b4c4c2c` in a disposable clone. This owned repository is a fork of MohamedMBG/SafeBite. The existing local SafeBite checkout is at a different revision and was not substituted for the owned source. Both local Android repositories were preserved.

The source README confirms **MOUSSAID Amine, BAGHDAD Mohamed and EL MOKHTARI Mouna** as the EMSI Tech Hackathon team. Preserve the existing **team third-place achievement**, as directed by the owner; this is a team result, not a sole-author achievement or evidence of clinical/AI effectiveness.

## Actual execution and data

Built the real Java/Gradle app and installed it on a dedicated AOSP Android 15/API 35 x86_64 emulator. The emulator image passed its official checksum. Its data, AVD and dedicated ADB server are separate from existing devices. Original app source/workflow handlers were retained in the capture copy; no UI recreation or canned successful result was supplied.

The capture copy uses a demo-only Firebase configuration, early Auth/Firestore emulator initialization, local-only cleartext policy and dedicated ADB reverse tunnels. Guest IPv4/IPv6 outbound policies deny external connections. Firebase services bind to host loopback and have no production credentials. No production records or external product responses were fetched.

One fictional Nora Demo account uses a reserved `.test` email and synthetic Milk/Peanuts preferences. Native email/password login reads the local profile. The corrective run added Soy through the native UI and independently verified the write in Firestore; both screenshots show three preferences and empty scan history. Home/profile navigation was exercised. An earlier capture run separately verified native removal persistence; that confirmation image remains excluded. No scan history or product-result records were seeded or invented. Verification email state was set only in the Auth emulator; no real messages were sent.

## Capture-only disclosures and rights

Home summaries/banners retain the approved neutral fictional-demo wording, and the profile retains “Demo Preferences.” The corrective run changed only seven drawable XML resources relative to the preceding capture copy: `ic_person`, `ic_scan`, `ic_upload`, `ic_plus`, `ic_add`, `ic_menu` and `ic_close`. Their paths were authored programmatically from basic coordinates without copied icon-library paths, tracing, external glyphs or downloaded imagery. Resource names and intrinsic dimensions were preserved. Native layouts, colors, navigation and feature handlers are byte-identical to the previous capture copy. The synthetic profile points at the new original person vector, avoiding remote avatars or identity photos.

Selected views contain the new original vectors and native Android UI, not stock photos or product images. Superseded project glyphs, remote onboarding photos, the raster logo and old screenshots are excluded. Public metadata records all seven replacement-vector hashes and their creation method. Native Android/Material component attribution and license references are retained separately. The source has no repository-wide LICENSE; the replacement-vector provenance does not establish a license for the collaborative app or the superseded glyphs. **The owner explicitly approved integration of these two corrected screenshots.** Raw vectors, fonts, APKs, logos and photographs remain private or excluded; screenshot approval is not a repository-wide license grant.

Nunito is configured as a downloadable Google Play font. The offline AOSP capture retains native font fallback; no Google font/provider or photo download was allowed. This is documented as an environment limitation, not claimed as verified Nunito rendering.

## Blockers and scope limits

The corrective run exercised sign-in, profile persistence and home/profile navigation only. An earlier isolated scanner check had a black preview; scanner behavior was not revalidated for this recapture. Barcode decoding, OCR/model availability, external product databases, suggestions and product-verdict results remain unvalidated. No successful result screenshot is fabricated. Native safety/AI marketing is not adopted as a portfolio capability claim. The manual “name search” handler feeds the barcode orchestration path; it is not presented as verified name search. Google Sign-In, registration/email flows, medication compatibility and clinical effectiveness were not exercised or claimed.

Public selection metadata records the corrected PNG/WebP hashes, native capture timestamps, installed-APK hash, fictional-data captions, vector substitutions and approved review-archive hash. Both retained WebPs match the approved original-vector review ZIP and decode identically to its untouched native PNGs. URLs, roles and gallery covers are preserved. The older review ZIP and superseded captures remain private. APKs, configurations, credentials, database dumps, raw UI/log/security evidence and scanner diagnostics remain excluded.

Capture-copy builds, installed-APK hash, native local read/write and image-integrity checks passed. Owned emulator/Firebase/ADB services are stopped and ports checked closed; original repositories retain identical tracked hashes, HEAD and clean status. Portfolio lint, both builds and full approved-asset integrity checks passed after final Android integration. V2/V3 source and approved design are unchanged. No deployment or repository visibility change is part of this checkpoint.

Phase 4.2 is finalized for the approved visual batch. Deferred unfinished projects and excluded captures retain their existing restrictions. Phase 4.3 has not started; any further implementation requires separate authorization.
