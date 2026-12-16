import { gallery } from "../data/gallery.ts";

export type PageMetadata = {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  public: boolean;
};

const homeImage = "/exhibition/sculpture-home.png";
const summary: Record<string, string> = {
  cspj: "An internship messaging project with a React client, ASP.NET Core API and SQL Server. Explore fictional-data administration and inbox captures.",
  ckd: "An academic CKD classification experiment with an educational Streamlit interface. Synthetic examples illustrate the interface, not clinical validation.",
  nutrisafe: "A collaborative Java and Firebase Android hackathon project. Explore home and profile studies, fictional data and the team's third-place achievement.",
  learnova: "A React, TypeScript and Spring learning platform. Explore learner enrollment, instructor authoring and course-player interface studies.",
  artisan: "A full-stack artisan marketplace. Explore catalog, product details and cart captures with fictional demo data and documented image credits.",
  recruitment: "Explore the E-Recruitment recruiter workspace through an approved application screenshot and verified project context.",
  medical: "Explore administration, appointment-calendar and inventory interfaces from Medical Office Management, captured with entirely fictional records.",
  carwash: "Explore Car Wash Management administration, booking and staff workflows using fictional records and original demo illustrations.",
  javascript: "A collaborative inventory and sales project using JavaScript and Firebase. Explore dashboard, stock and sales interfaces captured in isolation.",
  "nutrisafe-web": "A collaborative NutriSafe project website. Explore landing and features captures with illustrative phone artwork and documented capture-only revisions.",
};

function page(path: string, title: string, description: string, image = homeImage, imageAlt = "Original engineering sculpture in orange, ivory and charcoal", isPublic = true): PageMetadata {
  return { path, title: `${title} — Amine Moussaid`, description, image, imageAlt, public: isPublic };
}

export const publicPages: PageMetadata[] = [
  page("/", "The Interactive Exhibition", "Amine Moussaid's software engineering portfolio. Explore Java and Spring systems, web applications and academic experiments through an interactive exhibition."),
  page("/work", "Work", "Explore 15 software projects, original engineering artwork and verified interface studies. Work in progress is clearly distinguished from completed projects."),
  page("/about", "About", "Meet Amine Moussaid: software engineering, Java and Spring project experience, education, internships and an engineering approach shaped by curiosity."),
  page("/toolkit", "Toolkit", "Explore a project-backed engineering ecosystem spanning Java, Spring, frontend development, data and software quality, with planned exploration kept separate."),
  page("/contact", "Contact", "Start a professional conversation with Amine Moussaid. Available for a PFE internship from February 2027, with email, professional profiles and English/French CVs."),
  ...gallery.map(project => page(`/work/${project.id}`, project.title, project.description ?? summary[project.id], `/exhibition/covers/${project.id}-1440.webp`, `Original engineering cover for ${project.title}`)),
];

export const privatePages: PageMetadata[] = [
  page("/review", "Composition index", "Local composition review index.", homeImage, "Engineering sculpture", false),
  page("/studies/entrance", "Entrance study", "Local entrance motion study.", homeImage, "Engineering sculpture", false),
  page("/studies/artwork", "Engineering study", "Local sculpture study.", homeImage, "Engineering sculpture", false),
  page("/exhibition.html", "The Interactive Exhibition", "Legacy preview entry for the Interactive Exhibition.", homeImage, "Engineering sculpture", false),
];

export function metadataForPath(pathname: string, error?: "404" | "500"): PageMetadata {
  if (!error) {
    const known = [...publicPages, ...privatePages].find(item => item.path === pathname);
    if (known) return known;
  }
  return page(pathname, error === "500" ? "Page unavailable" : "Page not found", "This page is unavailable. Return to the exhibition or explore the project archive.", homeImage, "Engineering sculpture", false);
}
