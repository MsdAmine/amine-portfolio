# Stage 6.3 — Bilingual CV integration (issue #39)

The owner-approved English and French PDFs are copied byte-for-byte to `/exhibition/cv/`. `approved-cvs.json` records their original filenames, SHA-256 hashes, byte lengths, one-page checks and approval. The PDFs were not edited, re-exported or compressed.

`CvDownloads` supplies the same two direct downloads on About and Contact. English comes first; French is equally visible and keyboard accessible. The controls declare explicit filenames, PDF MIME hints, document languages and descriptive accessible names. They use native download anchors, keeping downloads outside client routing and circular transitions. No PDF prefetch or entrance-readiness dependency was added.

The controls retain the approved typefaces and palette, wrap responsively, and provide minimum 44px targets and existing focus outlines. No motion controller, timing, sculpture, project asset or V2 control was changed. The compatibility asset at `/cv/Amine-Moussaid-CV.pdf` now contains the identical approved English PDF bytes. Existing download URLs and V2 controls are retained.

Source PDFs must continue matching the approval manifest and both build copies. Desktop/mobile captures, actual browser-download results, anonymous response checks, hyperlink checks and the separate privacy audit are retained privately outside the repository. External access restrictions are reported as unverified. No history rewriting or historical deployment changes are part of this stage.
