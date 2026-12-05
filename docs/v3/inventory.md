# V3 repository inventory

Updated 2026-12-05 for Phase 4.2. The refreshed connection returned 21 owned repositories: 20 public and one private. The private owned repository remains omitted. Amine Portfolio remains in the source inventory but is explicitly excluded from the public gallery. Grand Taxi is a separately requested collaborator project: only its user-authorized name, in-progress status and artistic cover are public; no private source link or source-derived details are included. No repository was published or had its visibility changed.

Categories describe repository purpose; they do not certify runtime behavior, completion, or deployment. In-progress projects publish artistic covers and short verified descriptions only. Screenshots, architecture illustrations and detailed case studies are deferred until completion. This supersedes earlier capture priorities for E-commerce, Event Delivery, Library, Recyclable Waste Classification and Grand Taxi.

| Public repository | Category | Evidence reviewed | Treatment |
| --- | --- | --- | --- |
| ecommerce-microservices | Distributed | README.md; existing revision-linked portfolio evidence | In progress; artistic cover and verified summary only; screenshots/diagrams/case study deferred |
| event-delivery-platform | Distributed | README.md, docs/roadmap.md, complete source tree at 430943cf7d1d606d7c5f0719d8c3e00916d9dd2d | In progress; summary explicitly identifies documentation scaffold, not an implemented API/worker; cover only |
| cspj-mini-mail | Web | README.md; source d2736ac63bc1723a8d81ac341ab8fdae26514397; API-backed fictional-database browser captures | Approved desktop administration primary + desktop inbox supporting; WebPs and provenance retained in V3; other captures private; old screenshot blocked; defects/security findings documented without source fixes |
| artisan-marketplace | Web | README.md; existing revision-linked portfolio evidence | Marketplace application; do not re-label graph recommendations as machine learning |
| e-recrutement-system | Web | README.md; existing revision-linked portfolio evidence | Preserve existing verified frontend/screenshot evidence; README alone understates current scope |
| Library-management-system | Web | README.md; existing issue-review screenshots | In progress; cover and summary only; retain screenshots privately, including previously accepted review evidence |
| Medical-Office-Management | Web | README.md; complete source tree at 5b3a02410a53764d0d0860cf7ca65989ea6445a4 | ASP.NET MVC application; README current-state claims need reconciliation with source before detailed copy |
| learnova-platform | Web | README.md, CURRENT_STATE.md; source tree at 682fa74e61e93a623fc6fcc3007d5ebbeae3587f | Learning platform; current-state document distinguishes implemented integrations from older README plans |
| Car-Wash-Management-System | Web | README.md; source tree at f1c2921f5516b9423a01cdbaeaff04494d306286 | React/Spring application; completion not inferred from MVP scope |
| Javascript_website | Web | Readme.md; root source listing | JavaScript/Firebase website |
| nutrisafe_website | Web | README.md | Related Next.js landing website; associate with NutriSafe without conflating web and Android stacks |
| amine-portfolio | Excluded | README.md and local source | Excluded from the public gallery by user instruction; keep V2 functional |
| SafeBite | Mobile | readme.md; Java/Gradle source tree at 138c6aea25cb4eccfd1221e23a32b4513b4c4c2c | Android team project; preserve attribution; do not repeat unverified AI marketing claims |
| chronic-kidney-disease-ml | Data & AI | README.md, src/inference.py, source tree; approved synthetic-input Streamlit captures | Academic binary classification; selected screenshots desktop-01, desktop-04 and mobile-02 retained losslessly; models/results unchanged; no clinical-validation claim |
| recyclable-waste-classification | Data & AI | Public visibility checked 2026-12-05; README.md; local revision 54d66ef1f12fd354299abad06836d40d1f7ffcdf | In progress; TrashNet image-classification summary only; no screenshots, evaluation figures, metrics or case study until completion |
| mcommerce-config-repo | Supporting / configuration | Root contains eurekaserver.properties, microservice-produits.properties, zuul-server.properties | Configuration collection; not a standalone implemented application |
| coursera | Supporting / coursework | README.md | Shell guessing-game coursework |
| MsdAmine | Supporting / profile | README.md | GitHub profile; not a standalone application |
| github-readme-stats | Supporting / upstream fork | readme.md and GitHub parent metadata | Attribute anuraghazra/github-readme-stats; do not imply original authorship |
| github-readme-streak-stats | Supporting / upstream fork | README.md and GitHub parent metadata | Attribute DenverCoder1/github-readme-streak-stats; do not imply original authorship |

Public repository links use https://github.com/MsdAmine/<repository>. Supporting work is rendered separately from the application gallery. Fourteen gallery records link to public owned repositories; five public supporting records and one excluded public portfolio account for all twenty public owned repositories. The fifteenth gallery record is the user-requested Grand Taxi project name/status with no repository link. It does not publish that repository or assert that its source is public.

The five unfinished entries are E-commerce Microservices, Event Delivery Platform, Library Management System, Recyclable Waste Classification and Grand Taxi. Grand Taxi's Web grouping is a broad gallery placement, not a claim that its planned interfaces are implemented. No private-source technical description is published.

Reusable screenshot approval includes V082 (E-Recruitment), V016/V005/V018/V048 (Learnova), three selected CKD screenshots, and CSPJ desktop administration (primary) / desktop inbox (supporting). Library evidence and all unselected captures remain local and private. The approved assets are prepared under `public/exhibition/projects/`, with selection metadata, native dimensions, source hashes and captions. Gallery cards retain the approved artistic covers.

Coverage is limited to repositories returned by the current GitHub connection. An inaccessible repository is not represented as verified or silently inferred from historical local information.
