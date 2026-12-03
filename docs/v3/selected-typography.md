# Selected V3 typography

Amine selected option C and authorized its application before Phase 4. The display typeface is now the default; the typography experiment is no longer part of the production entry.

| Role | Family | Style | Weight |
| --- | --- | --- | --- |
| Editorial headings, project titles, display copy | Playfair Display | Genuine italic | 500 |
| AM monogram and larger About signature | Playfair Display | Genuine italic | 600 |
| Navigation, buttons, gallery filter controls, loading percentage | Inter | Normal | 500 |
| Body copy | Inter | Normal | 400 |

The selected hero and entrance tracking is -0.055em. Existing font sizes, line heights, layout rules, artwork placement and responsive compositions are retained. The approved cream/orange/black palette is unchanged. Kerning and standard ligatures are enabled on the editorial type, and font synthesis remains disabled.

## Production cleanup and evidence

The public font directory now contains only `playfair-display-italic.woff2`, `inter-latin.woff2`, their OFL licenses and attribution. Playfair's variable italic file supplies both 500 and 600; the new Inter variable Latin file supplies genuine 400/500 weights. No dependencies were added.

The former Bodoni/Cormorant fonts, old Inter file, unused licenses and Playfair proof filename were moved to the ignored `artifacts/v3/font-selection/source-fonts/` directory. The original proof entry and stylesheet are archived under its `source/` directory. The application no longer imports proof CSS or interprets the `typeface` query parameter.

The complete earlier comparison evidence remains at `artifacts/v3/typography/` and in `artifacts/v3-typography-review.zip`. Do not regenerate the old candidate composition captures against the selected application: those modes of the old capture helper now stop explicitly. The native-text stroke specimen and recorded comparisons remain available as historical review evidence.

## Final captures and checks

Open `artifacts/v3/font-selection/review.html`. The `selected` mode of `scripts/v3-capture.mjs` records the current default typography without candidate parameters and validates the CSS font roles and actual browser custom-font use. Captures cover all static compositions at 1440 × 900 and 390 × 844, plus 320px entrance/home/archive/contact views. The browser report contains 56 checks, with zero runtime errors, failed responses, clipped headings or role mismatches.

`npm run lint`, `npm run build:v3`, and `npm run build` passed. The ordinary build still verifies the preserved V2 CSP hashes. Inspection of `dist-v3/` confirms that no Bodoni, Cormorant, proof-font asset, proof stylesheet or candidate-selector code remains in its font assets or application bundles.

Hash checks confirm that artwork code, posters, grain, project data and component content remain unchanged. The original V2 checkout remains clean on `main`. V3 remains on `feature/v3-interactive-exhibition` at base commit `766b40d`, with no staged changes or new commits.

Browser evidence is Chromium on Windows, using emulated viewports. Cross-browser and physical-device validation remain for later approved work. The existing prototype bundle-size warning remains a production-optimization task; this typography change does not implement Phase 4.

Stop for visual review. No Phase 4 implementation, commits, pushes or deployments are authorized by this task.
