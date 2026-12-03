# Phase 4.1 — routing and independent pages

Implemented in the current checkout on `feature/v3-interactive-exhibition`, starting from checkpoint `39e8dda`. No additional worktree, commit, push or deployment was created.

## Local entries

- V3 development: `npm run dev:v3 -- --port 5193 --strictPort`, then open `http://127.0.0.1:5193/`.
- V3 production preview: run `npm run build:v3`, then `npm run preview:v3 -- --port 5194 --strictPort`.
- V2 remains available through its existing `npm run dev` and `npm run build` commands and original `index.html` entry. Its source, normal Vite configuration and Vercel configuration are unchanged.

The V3-only Vite middleware serves `exhibition.html` for HTML navigations to clean URLs in development and production preview. Script, image, font, CV and other file requests retain their normal handling. This middleware is not added to the ordinary V2 configuration.

## Routes

| URL | Behavior |
| --- | --- |
| `/` | Approved homepage composition |
| `/?panel=selected`, `/?panel=practice`, `/?panel=invitation` | Existing additional homepage panels; no horizontal-scroll journey added |
| `/work` | Existing archive composition and query-based category filtering |
| `/work/:slug` | Existing project composition, resolved using the current local project ID |
| `/about` | About page |
| `/toolkit` | Toolkit page |
| `/contact` | Contact page |
| `/studies/entrance` | Existing static entrance study |
| `/studies/artwork` | Existing engineering artwork study; motion query preserved |
| `/review` | Existing composition index |
| Unmatched route or unknown project | Recoverable not-found page |

Old `/exhibition.html?view=...` links redirect to their canonical routes. Project, category, panel and artwork-motion parameters are preserved. Unknown old composition names produce a not-found page rather than silently displaying the homepage.

## Implementation

React Router 8.5.3 is installed through `react-router`; the existing Node 24 environment satisfies its Node requirement. Page modules use route-level lazy loading. The engineering scene is shared by the Home and Artwork route chunks and is not requested by a cold direct visit to About.

`ExhibitionLayout` owns the unchanged visual frame, traditional navigation, route announcements, title/focus updates and scroll restoration. `SiteLink` uses router links for internal page navigation while retaining native file downloads, hash links, mail and external links. `NavLink` keeps Work active on project detail pages.

Gallery filters are URL state. Filter changes retain keyboard focus and prevent an unnecessary scroll reset. The project archive link carries the originating filter; gallery scroll is keyed by its path and query. Browser Back/Forward restores both URL state and scroll position.

Unknown projects no longer fall back to the first project. Loader, render and lazy-import failures are handled by the route error boundary; a root boundary covers layout failures. Error pages offer home/archive recovery, or a full reload for failed modules. Error messages do not expose internal exception details.

## Preservation and boundaries

The original monolithic composition file was separated into page and shared-component modules. Existing composition markup and content were retained, with internal anchors connected to the router. Approved typography remains in the existing stylesheet; only screen-reader loading status and error-page spacing rules were added.

Hash checks confirm that artwork modules, project data, font files, posters and public assets are unchanged. V2's HTML, React entry, App, components, hooks, data, stylesheet, original Vite configuration and Vercel settings match checkpoint `39e8dda`.

No project inventory review, project expansion, new project claims, asset acquisition or screenshot preparation was performed. No screenshots were captured. Existing project detail copy remains the foundation content, pending Phase 4.2.

No deployment or hosting settings were changed. When V3 is eventually hosted independently, its host must serve the built `exhibition.html` for HTML route navigations, while serving existing static files normally. A client-side not-found screen does not itself set a hosting server's HTTP 404 status. Production V3 rewrite/CSP configuration remains a separate hosting task; the existing V2 configuration is preserved.

## Verification

- `npm run lint`: passed.
- `npm run build:v3`: passed; independent page chunks emitted. The main entry is approximately 333 kB minified; the separately loaded engineering chunk is approximately 643 kB. The latter retains the existing large-chunk warning; these sizes are build observations, not runtime-performance scores.
- `npm run build`: passed, including the unchanged V2 CSP hash checks.
- `npm run test:security`: both existing tests passed.
- `npm audit --audit-level=low`: zero vulnerabilities.
- `git diff --check`: passed.
- `node scripts/v3-routing-check.mjs`: 56 checks passed on the V3 development server.
- `node scripts/v3-routing-check.mjs preview`: the same 56 checks passed on the built V3 preview server.

The browser checks cover direct visits and refreshes, client-side and keyboard navigation, active links, focus, titles, category URLs, Back/Forward and scroll restoration, project return links, unknown routes/projects, legacy redirects, static assets and CV semantics, a browser-blocked lazy page followed by successful reload recovery, mobile navigation and the preserved V2 entry. No fault-injection code was added to the application.

To reproduce, start V2 on port 5191, V3 development on 5193, and the V3 build preview on 5194. The helper uses the host's installed Chrome through DevTools; `V3_CHROME` can override its executable path. It writes JSON reports under ignored `artifacts/v3/phase-4-1/` and explicitly records zero screenshots. Coverage is Chromium on Windows, not other browsers or physical devices.

Stop here. Phase 4.2 and all commits, pushes and deployments remain outside the authorized scope.
