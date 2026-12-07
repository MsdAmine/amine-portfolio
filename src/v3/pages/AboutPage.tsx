import { ArrowUpRight, Download } from "lucide-react";
import { certifications, education, experiences, profile } from "../../data/profile";
import { philosophy } from "../data/practice";
import { Action, Dot, PageFooter } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import "../styles/practice-pages.css";

const experienceHeadings: Record<string, { name: string; heading: string }> = {
  cspj: { name: "CSPJ", heading: "Building a common thread" },
  snrt: { name: "SNRT", heading: "Listening to the infrastructure" },
  inra: { name: "INRA", heading: "Working close to the system" },
};

export default function About() {
  return <main className="practice-page biography-page">
    <header className="biography-hero">
      <div className="biography-hero__copy"><p className="technical-label">Amine Moussaid / Software engineering</p><h1>Curiosity.<br />Made practical<Dot /></h1><p className="practice-hero-note">Java & Spring at the core.<br />A wider view of how systems work.</p></div>
      <figure className="biography-plate"><img src="/exhibition/practice/open-assembly-1440.webp" srcSet="/exhibition/practice/open-assembly-768.webp 768w, /exhibition/practice/open-assembly-1440.webp 1440w, /exhibition/practice/open-assembly-2400.webp 2400w" sizes="(min-width: 1600px) 900px, (min-width: 640px) 63vw, 105vw" width={2400} height={1800} alt="Original cutaway engineering assembly with machined frames, layered ribs, exposed orange conduit, bolted connections and technical construction planes." fetchPriority="high" decoding="async" /><figcaption><span>PLATE A / An open assembly</span><span>Original static engineering artwork</span></figcaption></figure>
    </header>
    <section className="biography-context" aria-labelledby="biography-introduction">
      <p className="technical-label">01 / The person behind the work</p>
      <div><h2 id="biography-introduction">Software engineering,<br />with quality built in<Dot /></h2>{profile.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      <aside className="biography-availability"><span className="technical-label">The next chapter / PFE</span><p>{profile.availability}</p><SiteLink href="/contact">Let’s talk <ArrowUpRight size={16} /></SiteLink></aside>
    </section>
    <section className="practice-philosophy" aria-labelledby="practice-philosophy-title">
      <div className="practice-section-heading"><p className="technical-label">02 / A way of working</p><h2 id="practice-philosophy-title">Think in systems.<br />Care for the details<Dot /></h2></div>
      <div className="practice-philosophy__statements">{philosophy.map(item => <article key={item.number}><span className="practice-section-number" aria-hidden="true">{item.number}</span><div><p className="technical-label">{item.context}</p><h3>{item.title}<Dot /></h3><p>{item.text}</p></div></article>)}</div>
    </section>
    <section className="biography-experience" aria-labelledby="biography-experience-title">
      <div className="practice-section-heading"><p className="technical-label">03 / Experience in practice</p><h2 id="biography-experience-title">Three settings.<br />A broader perspective<Dot /></h2></div>
      <div className="biography-experience__chapters">{experiences.map((experience, index) => <article className={`biography-chapter biography-chapter--${experience.id}`} key={experience.id}>
        <div className="biography-chapter__date"><span className="practice-section-number">{experience.start.slice(0, 4)}</span><p><time dateTime={experience.start}>{experience.startLabel}</time> — <time dateTime={experience.end}>{experience.endLabel}</time></p></div>
        <div className="biography-chapter__story"><p className="technical-label">Chapter {String(index + 1).padStart(2, "0")} / {experienceHeadings[experience.id].name}</p><h3>{experienceHeadings[experience.id].heading}<Dot /></h3><p className="biography-chapter__organization">{experience.organization}</p><p className="biography-chapter__role">{experience.role}</p><p>{experience.description}</p>{experience.id === "cspj" && <SiteLink className="practice-text-link" href="/work/cspj">Explore CSPJ Mini-Mail <ArrowUpRight size={16} /></SiteLink>}</div>
      </article>)}</div>
    </section>
    <section className="biography-education" aria-labelledby="biography-education-title">
      <div className="biography-education__record"><p className="technical-label">04 / Foundations</p><h2 id="biography-education-title">Still learning.<br />Always building<Dot /></h2><h3>{education.institution}</h3><p>{education.fullName}</p><p>{education.program}<br />{education.specialization}</p><p className="biography-education__dates"><time dateTime={education.start}>{education.startLabel}</time> — Present / {education.studyYear}</p></div>
      <div className="biography-education__year"><p className="technical-label">Expected graduation</p><span>{education.expectedGraduation}</span><p>Engineering in progress.<br />The next chapter ahead.</p></div>
      <div className="biography-credentials"><p className="technical-label">Credentials / Continuing the practice</p>{certifications.map(certification => <article key={certification.id}><h3>{certification.title}</h3><p>{certification.issuer}</p></article>)}</div>
    </section>
    <div className="practice-closing"><p className="technical-label">A little more context</p><SiteLink className="practice-text-link" href="/cv/Amine-Moussaid-CV.pdf" download>Download my CV <Download size={16} /></SiteLink><Action href="/toolkit" outline>Explore the toolkit</Action></div>
    <PageFooter />
  </main>;
}
