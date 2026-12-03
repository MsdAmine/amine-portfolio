export type GalleryProject = {
  id: string;
  title: string;
  category: "Distributed" | "Web" | "Mobile" | "Data & AI";
  art: "volumes" | "ribbons" | "leaf" | "data";
  repository: string;
  status?: string;
};

// Public repositories only. Original authorship is not inferred from ownership.
// Detailed claim verification and production project pages belong to phase 4.
export const gallery: GalleryProject[] = [
  { id: "ecommerce", title: "E-commerce Microservices", category: "Distributed", art: "volumes", repository: "ecommerce-microservices", status: "In progress" },
  { id: "cspj", title: "CSPJ Mini-Mail", category: "Web", art: "ribbons", repository: "cspj-mini-mail" },
  { id: "ckd", title: "CKD Prediction", category: "Data & AI", art: "data", repository: "chronic-kidney-disease-ml", status: "Academic project" },
  { id: "nutrisafe", title: "NutriSafe / SafeBite", category: "Mobile", art: "leaf", repository: "SafeBite" },
  { id: "learnova", title: "Learnova", category: "Web", art: "ribbons", repository: "learnova-platform" },
  { id: "artisan", title: "Artisan Marketplace", category: "Web", art: "volumes", repository: "artisan-marketplace" },
  { id: "recruitment", title: "E-Recruitment", category: "Web", art: "volumes", repository: "e-recrutement-system" },
  { id: "library", title: "Library Management", category: "Web", art: "ribbons", repository: "Library-management-system" },
  { id: "medical", title: "Medical Office Management", category: "Web", art: "data", repository: "Medical-Office-Management" },
  { id: "carwash", title: "Car Wash Management", category: "Web", art: "volumes", repository: "Car-Wash-Management-System" },
  { id: "events", title: "Event Delivery Platform", category: "Distributed", art: "data", repository: "event-delivery-platform", status: "Architecture / planned" },
  { id: "javascript", title: "JavaScript / Firebase", category: "Web", art: "volumes", repository: "Javascript_website" },
  { id: "nutrisafe-web", title: "NutriSafe Website", category: "Web", art: "leaf", repository: "nutrisafe_website" },
  { id: "portfolio", title: "The Portfolio", category: "Web", art: "ribbons", repository: "amine-portfolio" },
];

export const supportingWork = [
  { repository: "mcommerce-config-repo", label: "Microservice configuration", kind: "Configuration" },
  { repository: "coursera", label: "Shell guessing game", kind: "Coursework" },
  { repository: "MsdAmine", label: "GitHub profile", kind: "Profile" },
  { repository: "github-readme-stats", label: "GitHub Readme Stats", kind: "Fork of anuraghazra/github-readme-stats" },
  { repository: "github-readme-streak-stats", label: "GitHub Readme Streak Stats", kind: "Fork of DenverCoder1/github-readme-streak-stats" },
];
