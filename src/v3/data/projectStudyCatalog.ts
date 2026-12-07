import { studyImages } from "./studyImages";
import type { StudyImage } from "./projectStudies";

export type StudySection = {
  heading: string;
  label: string;
  text: string;
  layout: "wide" | "left" | "right" | "pair" | "desktop-mobile";
  images: StudyImage[];
};
export type EditorialStudy = {
  heading: string;
  overview: string;
  technologies: string[];
  note: string;
  sections: StudySection[];
  provenance: string;
  creditLinks: { label: string; href: string }[];
};
export const studyTitles: Record<string, { lines: string[]; caption: string; subject: string; plate: string; compact?: boolean }> = {
  ecommerce: { lines: ["E-commerce", "Microservices"], caption: "A distributed system, taking shape.", subject: "In progress", plate: "EXPLODED ASSEMBLY" },
  cspj: { lines: ["CSPJ", "Mini-Mail"], caption: "Communication, with a common thread.", subject: "Institutional messaging", plate: "INTERLEAVED RIBBONS" },
  ckd: { lines: ["CKD", "Prediction"], caption: "From measured inputs to a considered experiment.", subject: "Academic machine learning", plate: "SAMPLING SURFACES" },
  nutrisafe: { lines: ["NutriSafe /", "SafeBite"], caption: "Personal preferences. Shared ambition.", subject: "Collaborative Android project", plate: "BOTANICAL SHELL" },
  learnova: { lines: ["Learnova"], caption: "From building a lesson to finding a rhythm.", subject: "Learning platform", plate: "FOLDED SHEETS / EXPOSED SPINE", compact: true },
  artisan: { lines: ["Artisan", "Marketplace"], caption: "Objects, discovery and the path to a cart.", subject: "Full-stack marketplace", plate: "SUSPENDED VESSELS", compact: true },
  recruitment: { lines: ["E-Recruitment"], caption: "An interface for the recruitment workflow.", subject: "Recruiter workspace", plate: "SELECTIVE AXIS", compact: true },
  library: { lines: ["Library", "Management"], caption: "A collection, still being assembled.", subject: "In progress", plate: "INDEXED LEAVES", compact: true },
  medical: { lines: ["Medical Office", "Management"], caption: "A working view of everyday administration.", subject: "Practice administration", plate: "SECTIONED INSTRUMENT DRAWER", compact: true },
  carwash: { lines: ["Car Wash", "Management"], caption: "One service. Several working perspectives.", subject: "Service operations", plate: "SEGMENTED FLOW HOUSINGS", compact: true },
  events: { lines: ["Event Delivery", "Platform"], caption: "A delivery architecture, under consideration.", subject: "In progress", plate: "RELAY CHAMBERS", compact: true },
  "recyclable-waste": { lines: ["Recyclable Waste", "Classification"], caption: "An academic exploration of material categories.", subject: "In progress", plate: "SORTING ARCHITECTURE", compact: true },
  "grand-taxi": { lines: ["Grand Taxi"], caption: "A project in motion. A study to follow.", subject: "In progress", plate: "LAYERED ROUTE DECKS", compact: true },
  javascript: { lines: ["Inventory & Sales", "Management", "System"], caption: "Stock, sales and a shared working picture.", subject: "Team project", plate: "CANTILEVER INVENTORY TERRACES", compact: true },
  "nutrisafe-web": { lines: ["NutriSafe", "Website"], caption: "An introduction to a collaborative idea.", subject: "Collaborative project website", plate: "TRIANGULATED CANOPY" },
};

// Technical narratives follow the verified inventory and capture records. They
// describe source/captured behavior, without turning screenshots into evidence
// of production readiness, performance or untested end-to-end functionality.
export const editorialStudies: Record<string, EditorialStudy> = {
  ckd: {
    heading: "An experiment.\nAn explicit boundary.",
    overview: "An academic binary-classification project using the UCI Chronic Kidney Disease dataset. The educational Streamlit interface collects inputs and presents a class prediction; the captured examples use synthetic values.",
    technologies: ["Python", "Streamlit", "scikit-learn", "Pandas"],
    note: "Academic team project / Educational use",
    sections: [
      { label: "01 / The input", heading: "Before the result.", text: "The form makes input completeness visible before prediction. Missing values and data preparation belong to the experiment, rather than being hidden behind a medical-looking verdict.", layout: "right", images: [studyImages.ckd[0]] },
      { label: "02 / The interpretation", heading: "A class, not a diagnosis.", text: "Desktop and mobile captures show the same educational interface with synthetic inputs. These views demonstrate presentation, not clinical validation or model performance. The trained models and evaluation results were preserved during capture.", layout: "desktop-mobile", images: [studyImages.ckd[1], studyImages.ckd[2]] },
    ],
    provenance: "Actual local Streamlit captures with synthetic inputs; no real patient information. This is a collaborative academic study, not a diagnostic tool. Dataset: L. Rubini, P. Soundarapandian and P. Eswaran, Chronic Kidney Disease (2015), UCI Machine Learning Repository, DOI 10.24432/C5G020; CC BY 4.0. The screenshots do not display patient rows or establish accuracy. No retraining or reevaluation was performed for this showcase.",
    creditLinks: [{ label: "Dataset attribution", href: "https://doi.org/10.24432/C5G020" }, { label: "Dataset license · CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" }, { label: "Capture provenance", href: "/exhibition/projects/ckd/selected-screenshots.json" }],
  },
  learnova: {
    heading: "Two sides of\na learning experience.",
    overview: "A learning platform connecting learner enrollment and course content with instructor authoring. A React and TypeScript client communicates with Spring APIs; the selected views follow the learner workspace, lesson creation and the course player.",
    technologies: ["React / TypeScript", "Spring Boot", "REST APIs", "Role-based workflows"],
    note: "Learner & instructor / Four interface studies",
    sections: [
      { label: "01 / The learner", heading: "A place to return to.", text: "Enrolled courses anchor the learner dashboard. The retained desktop and mobile captures show how the same workspace reorganizes across screen sizes.", layout: "desktop-mobile", images: [studyImages.learnova[0], studyImages.learnova[3]] },
      { label: "02 / The instructor", heading: "Give a lesson its structure.", text: "The content builder organizes sections and lessons. The verified current-state record documents instructor editing and learner content APIs; this screenshot illustrates the authoring interface with demo lessons.", layout: "left", images: [studyImages.learnova[1]] },
      { label: "03 / The lesson", heading: "From structure to study.", text: "The player brings course content into the learner's reading space. This is a retained demo-course view, not a claim about learning outcomes or course completion rates.", layout: "right", images: [studyImages.learnova[2]] },
    ],
    provenance: "Four owner-approved existing application captures, including one mobile dashboard. The source capture inventory documents local execution with demo enrollments and lessons. Asset revision 682fa74 records provenance; it does not independently prove the exact application revision at capture time. No new Learnova runtime validation is claimed by this page.",
    creditLinks: [{ label: "Approved asset provenance", href: "/exhibition/projects/approved-assets.json" }],
  },
  artisan: {
    heading: "Discovery, with\na tangible next step.",
    overview: "A full-stack marketplace for product discovery and ordering. React and TypeScript sit in front of an Express API with MongoDB persistence, Redis caching and Neo4j graph-based recommendations. Graph recommendations are not described as machine learning.",
    technologies: ["React / TypeScript", "Express / MongoDB", "Neo4j", "Redis"],
    note: "Fictional marketplace / Actual persisted cart actions",
    sections: [
      { label: "01 / Discovery", heading: "Objects in the open.", text: "The catalog reads four fictional listings through the real local API. Museum-object photographs illustrate the demo inventory; no object is represented as for sale or made by these fictional artisans.", layout: "left", images: [studyImages.artisan[0]] },
      { label: "02 / A closer look", heading: "Stay with the object.", text: "The actual product-details modal keeps listing information in context. Descriptions and accounts are fictional; the visible imagery disclaimer belongs to the captured application.", layout: "right", images: [studyImages.artisan[1]] },
      { label: "03 / The cart", heading: "From browsing to a basket.", text: "Two add-to-cart actions and a quantity update produced this persisted cart. Totals are synthetic. No order or payment was submitted during capture.", layout: "left", images: [studyImages.artisan[2]] },
    ],
    provenance: "Actual unchanged application, captured against isolated MongoDB, Redis and Neo4j services. All listings and accounts are fictional. Images courtesy of The Metropolitan Museum of Art, Open Access / CC0 1.0; object-specific titles and credit lines are retained in the linked image credits. These are museum-object illustrations, with no claim of museum endorsement, sale or fictional artisan authorship.",
    creditLinks: [{ label: "The Met · object credits", href: "/exhibition/projects/artisan/image-credits.json" }, { label: "Capture provenance", href: "/exhibition/projects/artisan/selected-screenshots.json" }],
  },
  recruitment: {
    heading: "A working view\nof recruitment.",
    overview: "A recruitment project pairing a recruiter-facing interface with a Spring Boot API for candidate, recruiter, job-offer and application workflows. The retained dashboard provides one focused view of the frontend, rather than an invented end-to-end case study.",
    technologies: ["React", "Spring Boot", "Spring Data JPA", "PostgreSQL"],
    note: "Recruiter interface / Retained demo capture",
    sections: [
      { label: "01 / The workspace", heading: "See the work at a glance.", text: "The recruiter dashboard groups the visible recruitment information into a working overview. Counts and charts belong to fictional demo data; they are not hiring results or performance metrics.", layout: "wide", images: studyImages.recruitment },
    ],
    provenance: "Existing owner-approved portfolio screenshot with fictional demo data. Git records the asset revision, not the original browser session or exact application revision at capture time. This showcase does not claim that every recruitment, notification or hiring workflow was exercised. The verified API and current frontend are distinguished from older README plans.",
    creditLinks: [{ label: "Retained screenshot provenance", href: "/exhibition/projects/approved-assets.json" }],
  },
  medical: {
    heading: "Time, stock\nand a shared overview.",
    overview: "An internal medical-office application built with ASP.NET Core MVC, Razor views, Entity Framework and SQL Server. The study follows three administrative perspectives: an overview, the appointment calendar and inventory management.",
    technologies: ["ASP.NET Core MVC", "Razor", "Entity Framework", "SQL Server"],
    note: "Administrative interfaces / Entirely fictional records",
    sections: [
      { label: "01 / The overview", heading: "Bring the day into view.", text: "The administration page reads synthetic accounts, appointments and inventory through the application's database queries. Displayed totals describe the disposable fixture alone.", layout: "wide", images: [studyImages.medical[0]] },
      { label: "02 / The schedule", heading: "Give time a structure.", text: "The native appointment calendar was navigated through normal scrolling and event selection. Every patient and appointment in the capture is fictional.", layout: "left", images: [studyImages.medical[1]] },
      { label: "03 / The inventory", heading: "Keep resources in sight.", text: "Inventory management completes the operational view. It is presented as an administrative interface, without claims about clinical outcomes, real transactions or production readiness.", layout: "right", images: [studyImages.medical[2]] },
    ],
    provenance: "Authentic MVC/Razor captures using a disposable SQL Server database and fictional records. An external capture launcher blocked SMTP and reminders without editing application source. No patient photos or real medical histories were used. An existing shared-layout script issue limited validation; the selected interfaces rendered, but the full application is not represented as error-free. Font Awesome Free, Inter, FullCalendar Standard and Tailwind credits are retained. The source license template has unresolved placeholders; no author is invented.",
    creditLinks: [{ label: "Interface credits", href: "/exhibition/projects/medical/interface-credits.json" }, { label: "Capture provenance", href: "/exhibition/projects/medical/selected-screenshots.json" }],
  },
  carwash: {
    heading: "From a booking\nto a working day.",
    overview: "A service-management application with booking, administration and staff interfaces. React presents the workflows over a Spring backend and PostgreSQL. The selected views connect a customer's service choice with the staff's started-job state.",
    technologies: ["React", "Spring Boot", "PostgreSQL", "Role-based workflows"],
    note: "Three perspectives / Fictional service operation",
    sections: [
      { label: "01 / Administration", heading: "The operational picture.", text: "The dashboard gathers the demo bookings and synthetic ledger into an administration view. It does not represent a real business or revenue record.", layout: "right", images: [studyImages.carwash[0]] },
      { label: "02 / Booking", heading: "Choose a service.", text: "The actual booking interface presents the fictional service catalog. A demo booking was submitted through the native application and confirmed in the isolated database.", layout: "left", images: [studyImages.carwash[1]] },
      { label: "03 / The staff workflow", heading: "Move the job forward.", text: "A staff member's Start wash action produced the selected started-job state. This is the recorded workflow boundary; later completion or payment behavior is not inferred.", layout: "right", images: [studyImages.carwash[2]] },
    ],
    provenance: "Captured with fictional accounts, vehicles, services and ledger data in an isolated database. Twelve original programmatic demo illustrations replaced avatars and service/vehicle photos only in the capture copy. Components, layout and handlers were preserved; these are not original production photographs. No real customer, vehicle or business is depicted. Existing UI limitations remain; full workflow completion is not asserted.",
    creditLinks: [{ label: "Original demo illustration provenance", href: "/exhibition/projects/carwash/demo-illustrations.json" }, { label: "Capture provenance", href: "/exhibition/projects/carwash/selected-screenshots.json" }],
  },
  javascript: {
    heading: "An inventory.\nA record of movement.",
    overview: "A team-built inventory and sales interface using JavaScript with Firebase Authentication and Cloud Firestore. The dashboard, product list and sales history describe different views of the same synthetic warehouse fixture.",
    technologies: ["JavaScript", "Firebase Auth", "Cloud Firestore", "HTML / CSS"],
    note: "Team project / Fictional warehouse records",
    sections: [
      { label: "01 / The warehouse", heading: "Start with the whole picture.", text: "The dashboard summarizes fictional products, suppliers and sales. Welcome Amine! is an approved capture-only greeting substitution; it does not imply sole authorship or alter the team's attribution.", layout: "wide", images: [studyImages.javascript[0]] },
      { label: "02 / Stock & sales", heading: "Two sides of a sale.", text: "The product capture precedes a native demo sale; sales history follows it. Emulator reads verified the stock change and persisted sale. Displayed amounts are synthetic, not commercial results.", layout: "pair", images: [studyImages.javascript[1], studyImages.javascript[2]] },
    ],
    provenance: "Owner-confirmed team project. Individual contributor roles are not inferred. Real local Firebase Auth/Firestore emulators backed sign-in, reads and sale/stock writes; production data was not accessed. Original profile/navigation illustrations and the greeting were substituted only in the isolated capture environment. Source feature code and layout were preserved. Native chart, icon and font credits remain in the linked record; no broader license grant is inferred from screenshot approval.",
    creditLinks: [{ label: "Team & image credits", href: "/exhibition/projects/javascript/credits.json" }, { label: "Capture provenance", href: "/exhibition/projects/javascript/selected-screenshots.json" }],
  },
  "nutrisafe-web": {
    heading: "An idea,\nintroduced with care.",
    overview: "A collaborative Next.js project website introducing NutriSafe. This study concerns website presentation and navigation. Its illustrated phone concepts are separate from the actual Android interfaces shown in the SafeBite project study.",
    technologies: ["Next.js", "React", "CSS / SVG artwork", "Lucide"],
    note: "Collaborative website / Illustrative phone concepts",
    sections: [
      { label: "01 / The introduction", heading: "Let the idea breathe.", text: "The approved revision separates the headline and phone artwork. Neutral wording describes the website concept, while the visible label identifies the phone mockups as illustrations rather than Android screenshots.", layout: "wide", images: [studyImages["nutrisafe-web"][0]] },
      { label: "02 / The features section", heading: "Describe the concept clearly.", text: "The native Features link leads to this section. Its category descriptions concern presentation and illustrative concepts; they do not establish live scanning, AI inference, allergy matching or medical safety.", layout: "right", images: [studyImages["nutrisafe-web"][1]] },
    ],
    provenance: "Collaborative source-history contributors: MsdAmine and MohamedMBG; no individual roles or sole authorship inferred. Showcase permission and revision 02 are owner-approved. The actual local Next.js application was captured after capture-only neutral copy, phone-content labels and headline/artwork separation. Original repositories were preserved. Phone artwork is illustrative. Lucide Contributors / Cole Bemis, Inter and Outfit credits and license notices are retained; screenshot permission is not a repository-wide license grant. The excluded mobile website capture is not used.",
    creditLinks: [{ label: "Collaborative & artwork credits", href: "/exhibition/projects/nutrisafe-web/credits.json" }, { label: "Capture provenance", href: "/exhibition/projects/nutrisafe-web/selected-screenshots.json" }],
  },
};
