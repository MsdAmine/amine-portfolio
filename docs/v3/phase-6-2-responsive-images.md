# Stage 6.2 — Responsive screenshot delivery

The 26 approved originals remain unchanged. Their source metadata, credits, hashes and full-resolution links remain authoritative. Delivery previews live separately under `/exhibition/projects/responsive/`; the new manifest records each original SHA-256, approval manifest, derivative dimensions, encoding and payload hash. Filenames include both source and payload fingerprints.

The generator uses existing local Python/Pillow tooling, with no application dependency changes:

```text
python scripts/v3-responsive-screenshots.py --check
python scripts/v3-responsive-screenshots.py
```

Initial planning accepts `--layouts <browser-layout-inventory.json>`. Subsequent generation uses the manifest's planned widths without private capture evidence. Pillow and libwebp versions are recorded for reproducibility. Unexpected output files stop generation for review; the tool never removes files or rewrites originals.

Widths follow measured screenshot slots and DPR demand. There is no cropping or upscaling. Near-source widths and candidates without meaningful byte savings are omitted. Lossless resized pixels are preferred when their cost is comparable; otherwise high-quality WebP previews must satisfy the recorded error bounds against the resized original. Full-size originals remain the largest `srcset` candidates and the fallback `src`.

`screenshotSizes.ts` mirrors the approved grid, frame margins, padding and responsive breakpoints. Explicit `sizes` avoids source-selection changes when readiness temporarily promotes a lazy image to eager loading. Keep these hints synchronized with any future approved layout changes. Original width/height attributes and an explicit original aspect ratio preserve layout despite rounded derivative dimensions. Loading remains lazy and decoding remains asynchronous.

Responsive selection may abort an in-flight `decode()` during viewport or DPR changes. Readiness retries a changed selection, propagates unchanged genuine failures, and restores the declared loading attribute. Existing entrance checkpoints, recovery, route transitions and motion timings remain in charge.

Private browser comparisons, transfer measurements and verification reports are retained outside the repository. Network savings and additional source storage are reported separately. The 15 covers / 45 variants, V2, CV files and all approved provenance records are unchanged.
