export type GalleryProject = {
  id: string;
  title: string;
  category: "Distributed" | "Web" | "Mobile" | "Data & AI";
  art: "volumes" | "ribbons" | "leaf" | "data";
  repository?: string;
  description?: string;
  status?: string;
};

// Repository links are public only. Grand Taxi's name/status were requested by
// the user; its private source and details are deliberately not published.
// In-progress records publish artwork and verified summaries, never case studies.
export const gallery: GalleryProject[] = [
  { id: "ecommerce", title: "E-commerce Microservices", category: "Distributed", art: "volumes", repository: "ecommerce-microservices", status: "In progress", description: "An in-progress Spring microservices project with service discovery, gateway routing, product and order services, and synchronous OpenFeign communication." },
  { id: "cspj", title: "CSPJ Mini-Mail", category: "Web", art: "ribbons", repository: "cspj-mini-mail" },
  { id: "ckd", title: "CKD Prediction", category: "Data & AI", art: "data", repository: "chronic-kidney-disease-ml", status: "Academic project" },
  { id: "nutrisafe", title: "NutriSafe / SafeBite", category: "Mobile", art: "leaf", repository: "SafeBite" },
  { id: "learnova", title: "Learnova", category: "Web", art: "ribbons", repository: "learnova-platform" },
  { id: "artisan", title: "Artisan Marketplace", category: "Web", art: "volumes", repository: "artisan-marketplace" },
  { id: "recruitment", title: "E-Recruitment", category: "Web", art: "volumes", repository: "e-recrutement-system" },
  { id: "library", title: "Library Management System", category: "Web", art: "ribbons", repository: "Library-management-system", status: "In progress", description: "An in-progress React and Spring application for library catalog, borrowing and reservation workflows." },
  { id: "medical", title: "Medical Office Management", category: "Web", art: "data", repository: "Medical-Office-Management" },
  { id: "carwash", title: "Car Wash Management", category: "Web", art: "volumes", repository: "Car-Wash-Management-System" },
  { id: "events", title: "Event Delivery Platform", category: "Distributed", art: "data", repository: "event-delivery-platform", status: "In progress", description: "An in-progress event-delivery project with an architecture and roadmap scaffold. The API and worker are not yet implemented." },
  { id: "recyclable-waste", title: "Recyclable Waste Classification", category: "Data & AI", art: "leaf", repository: "recyclable-waste-classification", status: "In progress", description: "An in-progress academic image-classification project using TrashNet, a custom CNN and MobileNetV2 transfer learning." },
  { id: "grand-taxi", title: "Grand Taxi", category: "Web", art: "volumes", status: "In progress", description: "Grand Taxi is in progress. Screenshots and the detailed project study are deferred until completion." },
  { id: "javascript", title: "Inventory & Sales Management System", category: "Web", art: "volumes", repository: "Javascript_website" },
  { id: "nutrisafe-web", title: "NutriSafe Website", category: "Web", art: "leaf", repository: "nutrisafe_website" },
];

export const supportingWork = [
  { repository: "mcommerce-config-repo", label: "Microservice configuration", kind: "Configuration" },
  { repository: "coursera", label: "Shell guessing game", kind: "Coursework" },
  { repository: "MsdAmine", label: "GitHub profile", kind: "Profile" },
  { repository: "github-readme-stats", label: "GitHub Readme Stats", kind: "Fork of anuraghazra/github-readme-stats" },
  { repository: "github-readme-streak-stats", label: "GitHub Readme Streak Stats", kind: "Fork of DenverCoder1/github-readme-streak-stats" },
];
