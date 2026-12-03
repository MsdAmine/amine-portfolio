import { Download } from "lucide-react";
import { certifications, education, experiences, profile } from "../../data/profile";
import { Dot, PageFooter } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";

export default function About() {
  return <main className="editorial-page"><p className="technical-label">A little context</p><h1 className="exhibition-display">Curiosity.<br />Made practical<Dot /></h1><div className="about-intro"><span className="editorial-initials" aria-hidden="true">AM.</span><div><p className="editorial-lead">{profile.heading}</p>{profile.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<SiteLink className="text-link" href="/cv/Amine-Moussaid-CV.pdf" download>Download my CV <Download size={16} strokeWidth={1} /></SiteLink></div></div><div className="experience-list"><p className="technical-label">Experience</p>{experiences.map((experience) => <article key={experience.id}><span>{experience.startLabel} — {experience.endLabel}</span><h2>{experience.organization}</h2><p>{experience.role}</p></article>)}</div><div className="education-line"><p className="technical-label">Education & credentials</p><h2>{education.institution} / {education.expectedGraduation}</h2><p>{education.specialization}</p>{certifications.map((item) => <p key={item.id}>{item.title}</p>)}</div><PageFooter /></main>;
}
