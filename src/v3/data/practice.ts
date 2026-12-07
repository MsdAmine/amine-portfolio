export type TechnologyTerritory = {
  id: string;
  number: string;
  name: string;
  heading: string;
  summary: string;
  technologies: string[];
  evidence: { source: string; supports: string }[];
  projects: { label: string; href: string }[];
};

// V3-only editorial selection. Evidence describes bounded project experience,
// not proficiency, production readiness or completion of unfinished projects.
export const territories: TechnologyTerritory[] = [
  {
    id: "services", number: "01", name: "Services & APIs", heading: "Java at the core.",
    summary: "My primary focus is Java and Spring: organizing application responsibilities, exposing APIs and connecting services. ASP.NET Core, Node.js and Python broaden the ways I approach a backend.",
    technologies: ["Java 17 / 21", "Spring Boot", "Spring Security", "Spring Data JPA / Hibernate", "REST APIs", "Eureka / OpenFeign", "C# / ASP.NET Core", "Node.js / Express", "Python"],
    evidence: [
      { source: "src/data/profile.ts", supports: "Java/backend focus and declared technical background" },
      { source: "docs/v3/inventory.md", supports: "Learnova Spring APIs, CSPJ ASP.NET Core, Artisan Express, CKD Python and ongoing Java service work" },
    ],
    projects: [{ label: "Learnova", href: "/work/learnova" }, { label: "CSPJ Mini-Mail", href: "/work/cspj" }, { label: "Artisan Marketplace", href: "/work/artisan" }],
  },
  {
    id: "interfaces", number: "02", name: "Interfaces", heading: "Where a system meets someone.",
    summary: "React and TypeScript connect application behavior to readable interfaces. Native Android and the NutriSafe website add mobile and web-presentation contexts to that practice.",
    technologies: ["React", "TypeScript / JavaScript", "HTML / CSS", "Tailwind CSS", "Native Android / Java", "Next.js"],
    evidence: [
      { source: "docs/v3/phase-4-2-safebite-android-visuals.md", supports: "Native Java Android home/profile execution only; no barcode/OCR validation claim" },
      { source: "docs/v3/phase-4-2-nutrisafe-website-visuals.md", supports: "Actual Next.js website and collaborative presentation work" },
      { source: "docs/v3/inventory.md", supports: "React/TypeScript applications" },
    ],
    projects: [{ label: "Learnova", href: "/work/learnova" }, { label: "SafeBite / Android", href: "/work/nutrisafe" }, { label: "NutriSafe Website", href: "/work/nutrisafe-web" }],
  },
  {
    id: "data", number: "03", name: "Data & persistence", heading: "Give information a structure.",
    summary: "Relational persistence, document storage and graph relationships serve different needs. My project experience also includes an educational machine-learning workflow, kept separate from clinical or production-performance claims.",
    technologies: ["PostgreSQL", "SQL Server / EF Core", "MongoDB", "Redis", "Neo4j", "Firebase / Firestore", "Pandas / scikit-learn", "Streamlit"],
    evidence: [
      { source: "docs/v3/inventory.md", supports: "Verified persistence integrations and academic CKD workflow" },
      { source: "docs/v3/phase-4-2-javascript-visuals.md", supports: "Firestore reads, stock/sale writes and local Auth execution" },
    ],
    projects: [{ label: "Artisan Marketplace", href: "/work/artisan" }, { label: "Inventory & Sales", href: "/work/javascript" }, { label: "CKD Prediction", href: "/work/ckd" }],
  },
  {
    id: "quality", number: "04", name: "Quality & verification", heading: "Make behavior inspectable.",
    summary: "Tests belong alongside implementation: focused unit checks, API and integration tests, and frontend interaction checks. They provide evidence about specific behavior; they do not establish that an entire system is defect-free.",
    technologies: ["JUnit 5", "Mockito / AssertJ", "Spring Boot Test / MockMvc", "Testcontainers", "Vitest", "React Testing Library", "ESLint"],
    evidence: [
      { source: "Public Java service test sources", supports: "JUnit, Mockito, AssertJ and MockMvc imports in the inspected order-service tests" },
      { source: "Public Library backend pom.xml and isolated database tests", supports: "Testcontainers dependencies and imports in actual database test sources; not a completed project claim" },
      { source: "Public recyclable-waste frontend test sources", supports: "Vitest and React Testing Library test imports; no model evaluation or completion claim" },
    ],
    projects: [],
  },
  {
    id: "delivery", number: "05", name: "Delivery & tooling", heading: "Keep the work reproducible.",
    summary: "Version control, repeatable builds and automated checks support the development loop. Containerized local services have also been used to isolate demonstration environments; that is distinct from claiming a production deployment architecture.",
    technologies: ["Git / GitHub", "Maven", "GitHub Actions", "Docker · local service isolation"],
    evidence: [
      { source: "Public Library .github/workflows/checks.yml", supports: "Actual backend/frontend check workflow; no production deployment claim" },
      { source: "docs/v3/phase-4-2-artisan-visuals.md", supports: "Isolated local containerized service capture environment" },
      { source: "src/data/profile.ts", supports: "Git, Maven and development tooling" },
    ],
    projects: [],
  },
];

export const philosophy = [
  { number: "01", title: "Clear responsibilities", text: "Give each part of an application a reason to exist. Separate interface, business behavior and persistence so their relationships stay understandable.", context: "Services / boundaries" },
  { number: "02", title: "Considered connections", text: "Treat an API as a connection between people, interfaces and data. Authentication, input handling and error states deserve the same attention as the successful path.", context: "Interfaces / contracts" },
  { number: "03", title: "Verifiable behavior", text: "Use tests and explicit validation limits to describe what has actually been checked. Prefer a precise account of behavior to a broad promise of reliability.", context: "Quality / evidence" },
];

export const exposure = ["Angular", "Django", "Laravel", "Bootstrap"];
export const exploration = {
  title: "Event-driven communication",
  technology: "Kafka",
  text: "A documented next step in the E-commerce roadmap. Planned exploration, separate from implemented service communication and verified experience.",
  evidence: "src/data/projects.ts / ecommerce.caseStudy.planned",
};
