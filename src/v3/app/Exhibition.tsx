import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, Play, Plus } from "lucide-react";
import { featuredProjects } from "../../data/projects";
import { certifications, education, experiences, profile, skillCategories } from "../../data/profile";
import EngineeringSculpture from "../artwork/EngineeringSculpture";
import ProjectArtwork from "../artwork/ProjectArtwork";
import { gallery, supportingWork } from "../data/gallery";

const params = new URLSearchParams(window.location.search);
const view = params.get("view") ?? "home";
const preview = (name: string, extra = "") => `/exhibition.html?view=${name}${extra}`;

function Dot() { return <span className="orange-dot">.</span>; }
function Action({ children, href, outline = false }: { children: React.ReactNode; href: string; outline?: boolean }) {
  return <a className={`exhibition-action ${outline ? "outline" : ""}`} href={href}><span>{children}</span><ArrowUpRight size={17} strokeWidth={1.4} /></a>;
}

function Navigation() {
  return <header className="exhibition-header"><a href={preview("home")} className="monogram" aria-label="Amine Moussaid, home">AM.</a><span className="header-tick" aria-hidden="true" /><nav aria-label="Main navigation">{["Work", "About", "Toolkit", "Contact"].map((name) => <a key={name} href={preview(name.toLowerCase())} aria-current={view === name.toLowerCase() || (view === "project" && name === "Work") ? "page" : undefined}>{name}</a>)}</nav></header>;
}

function Crosshairs() {
  return <div className="crosshairs" aria-hidden="true"><Plus /><Plus /><Plus /><Plus /></div>;
}

function ChapterFooter({ chapter = 0 }: { chapter?: number }) {
  const chapters = ["home", "selected", "practice", "invitation"];
  return <footer className="chapter-footer"><span className="chapter-count">0{chapter + 1}<span>—</span>04</span><div className="chapter-lines" aria-label="Exhibition panels">{chapters.map((name, i) => <a key={name} href={preview(name)} aria-label={`Panel ${i + 1}`} aria-current={chapter === i ? "step" : undefined} />)}</div><a className="explore-direction" href={preview(chapters[(chapter + 1) % 4])}><span>Scroll to explore</span><ArrowRight size={25} strokeWidth={1} /></a></footer>;
}

function DraftAnnotations() {
  return <svg className="draft-annotations" viewBox="0 0 800 700" aria-hidden="true"><g fill="none" stroke="#867b68" strokeWidth="0.7"><path d="M194 135H239L303 177" /><path d="M636 287H692L731 250" /><path d="M586 503L644 542H683" /><path d="M200 569V618M188 606H212" /><path d="M535 88V122M525 106H546" /></g><g fill="#28241d" fontFamily="Georgia,serif" fontStyle="italic" fontSize="17"><text x="196" y="125">01</text><text x="716" y="239">02</text><text x="666" y="531">03</text></g><circle cx="303" cy="177" r="3" fill="#ff5a00" /><circle cx="586" cy="503" r="2" fill="#353027" /></svg>;
}

function HomePanel({ chapter = 0 }: { chapter?: number }) {
  return <div className={`home-panel chapter-${chapter}`}><Crosshairs />
    {chapter === 0 ? <>
      <div className="hero-copy"><h1 className="exhibition-display">Ideas.<br />Engineered<Dot /></h1><div className="orange-rule" /><p className="technical-label hero-description">Software engineer<br />based in Morocco.</p><p className="technical-label hero-availability">Available for PFE<br />February 2027.</p><Action href={preview("work")}>Explore my work</Action></div>
      <div className="hero-art"><EngineeringSculpture /><DraftAnnotations /></div>
    </> : chapter === 1 ? <>
      <div className="hero-copy"><p className="technical-label chapter-eyebrow">Selected work / 2026</p><h1 className="exhibition-display">Systems.<br />Considered<Dot /></h1><div className="orange-rule" /><Action href={preview("work")} outline>Enter the archive</Action></div>
      <div className="selected-art"><ProjectArtwork kind="volumes" label="Architectural arrangement of orange, cream and charcoal modular volumes" /><a className="selected-caption" href={preview("project")}><span>E-commerce<br />Microservices</span><ArrowUpRight size={23} strokeWidth={1} /></a></div>
    </> : chapter === 2 ? <>
      <div className="hero-copy"><p className="technical-label chapter-eyebrow">The person behind the practice</p><h1 className="exhibition-display">Built with<br />intention<Dot /></h1><div className="orange-rule" /><p className="technical-label hero-description">Engineering × Design<br />Curiosity in motion.</p><Action href={preview("about")} outline>A little about me</Action></div>
      <div className="practice-art"><ProjectArtwork kind="data" label="Fine orange and charcoal mathematical surface drawing" /><p className="technical-label">Precision, with a human point of view.</p></div>
    </> : <>
      <div className="hero-copy invitation-copy"><p className="technical-label chapter-eyebrow">Every collaboration begins somewhere.</p><h1 className="exhibition-display">A good idea.<br />A conversation<Dot /></h1><div className="orange-rule" /><Action href={preview("contact")}>Let’s talk</Action></div>
      <div className="invitation-orbit" aria-hidden="true"><span /><span /><i /></div>
    </>}
    <ChapterFooter chapter={chapter} />
  </div>;
}

function Entrance() {
  const percentage = Math.min(100, Math.max(0, Number(params.get("progress") ?? 63)));
  return <div className="entrance-composition"><div className="entrance-orbit" aria-hidden="true" /><div className="entrance-drafting" aria-hidden="true"><span /><span /><i /><b /></div><p className="technical-label entrance-caption">The<br />interactive<br />exhibition<span /></p><div className="entrance-name"><h1>Amine<br />Moussaid</h1><p className="technical-label">Portfolio / 2027</p></div><div className="entrance-progress"><span>{percentage}%</span><div><i style={{ width: `${percentage}%` }} /></div></div><span className="entrance-bottom-tick" aria-hidden="true" /></div>;
}

function Work() {
  const category = params.get("category") ?? "All";
  const cards = category === "All" ? gallery : gallery.filter((item) => item.category === category);
  return <main className="archive-page"><div className="archive-heading"><h1 className="exhibition-display">The archive<Dot /></h1><p className="technical-label">Systems, applications,<br />and experiments.</p></div><nav className="archive-filters" aria-label="Project categories">{["All", "Distributed", "Web", "Mobile", "Data & AI"].map((name) => <a key={name} className={category === name ? "active" : ""} href={preview("work", `&category=${encodeURIComponent(name)}`)} aria-current={category === name ? "true" : undefined}>{name}</a>)}</nav><div className="archive-grid">{cards.map((project, i) => <a key={project.id} className={`archive-card ${params.get("overlay") === project.id ? "show-overlay" : ""}`} href={preview("project", `&project=${project.id}`)}><div className="card-image"><ProjectArtwork kind={project.art} label={`Abstract editorial artwork for ${project.title}`} /><span className="card-index">{String(i + 1).padStart(2, "0")} / {project.category}</span><div className="card-overlay"><span>View<br />project <ArrowUpRight size={25} strokeWidth={1} /></span></div></div><div className="card-caption"><h2>{project.title}</h2><ArrowUpRight size={21} strokeWidth={1} /></div><p className="card-category">{project.status ?? project.category}</p></a>)}</div><div className="supporting-work"><p className="technical-label">Also in the collection</p>{supportingWork.map((item) => <a key={item.repository} href={`https://github.com/MsdAmine/${item.repository}`} target="_blank" rel="noreferrer"><span>{item.label}</span><small>{item.kind}</small><ArrowUpRight size={17} strokeWidth={1} /></a>)}</div><PageFooter /></main>;
}

function ProjectDetail() {
  const selected = gallery.find((item) => item.id === params.get("project")) ?? gallery[0];
  const source = featuredProjects.find((item) => item.id === selected.id);
  const isCkd = selected.id === "ckd";
  return <main className="detail-page"><a className="back-link" href={preview("work")}><ArrowLeft size={17} strokeWidth={1} />Back to the archive</a><div className="detail-heading"><p className="technical-label">{selected.category} / {selected.status ?? "Project study"}</p><h1 className="exhibition-display">{selected.title}<Dot /></h1></div><div className="detail-masthead"><div className="detail-cover"><ProjectArtwork kind={selected.art} label={`Editorial cover for ${selected.title}`} /></div><div className="detail-summary"><p className="technical-label">The project</p><p>{source?.description ?? (isCkd ? "An academic machine learning project exploring chronic kidney disease classification using the UCI dataset." : "A visual study from the project collection. Detailed case-study content will be verified in the next phase.")}</p><div className="detail-meta"><div><span>Discipline</span><strong>{selected.category}</strong></div><div><span>Status</span><strong>{selected.status ?? "Repository implementation"}</strong></div></div><Action href={`https://github.com/MsdAmine/${selected.repository}`} outline>Explore the source</Action></div></div>{source && <><div className="detail-narrative"><p className="technical-label">The challenge</p><div><h2>{source.caseStudy.problem}</h2><p>{source.caseStudy.context}</p></div></div><div className="detail-facts"><div><p className="technical-label">Implemented</p>{source.caseStudy.implemented.map((item) => <p key={item}>{item}</p>)}</div><div><p className="technical-label">In the making</p>{(source.caseStudy.planned ?? [source.caseStudy.currentStatus]).map((item) => <p key={item}>{item}</p>)}</div></div></>}{isCkd && <div className="detail-narrative"><p className="technical-label">An educational experiment</p><div><h2>From imperfect data<br />to a considered prediction.</h2><p>Preprocessing, model comparison, final evaluation and a local Streamlit interface. The educational interface is not presented as a clinically validated diagnostic tool.</p></div></div>}<PageFooter /></main>;
}

function About() {
  return <main className="editorial-page"><p className="technical-label">A little context</p><h1 className="exhibition-display">Curiosity.<br />Made practical<Dot /></h1><div className="about-intro"><span className="editorial-initials" aria-hidden="true">AM.</span><div><p className="editorial-lead">{profile.heading}</p>{profile.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<a className="text-link" href="/cv/Amine-Moussaid-CV.pdf" download>Download my CV <Download size={16} strokeWidth={1} /></a></div></div><div className="experience-list"><p className="technical-label">Experience</p>{experiences.map((experience) => <article key={experience.id}><span>{experience.startLabel} — {experience.endLabel}</span><h2>{experience.organization}</h2><p>{experience.role}</p></article>)}</div><div className="education-line"><p className="technical-label">Education & credentials</p><h2>{education.institution} / {education.expectedGraduation}</h2><p>{education.specialization}</p>{certifications.map((item) => <p key={item.id}>{item.title}</p>)}</div><PageFooter /></main>;
}

function Toolkit() {
  return <main className="editorial-page toolkit-page"><p className="technical-label">Tools of the practice</p><h1 className="exhibition-display">The toolkit<Dot /></h1><p className="editorial-lead toolkit-lead">The right tools.<br />Thoughtfully put together.</p><div className="toolkit-list">{skillCategories.map((category, i) => <article key={category.id}><span className="technical-label">0{i + 1}</span><h2>{category.title}</h2><div>{category.groups.flatMap((group) => group.skills).map((skill) => <span key={skill.id}>{skill.name}</span>)}</div></article>)}</div><PageFooter /></main>;
}

function Contact() {
  return <main className="contact-page"><div className="contact-intro"><p className="technical-label">Open to what comes next.</p><h1 className="exhibition-display">Let’s make<br />something<br />matter<Dot /></h1><div className="orange-rule" /><p className="contact-availability">{profile.availability}</p><Action href="mailto:moussaid.amine19@gmail.com">Start a conversation</Action></div><div className="contact-address"><p className="technical-label">You can find me here</p><a className="email-address" href="mailto:moussaid.amine19@gmail.com">moussaid.amine19<br />@gmail.com <ArrowUpRight size={30} strokeWidth={1} /></a><div className="contact-links"><a href="https://github.com/MsdAmine">GitHub <ArrowUpRight size={16} /></a><a href="https://www.linkedin.com/in/amine-msd/">LinkedIn <ArrowUpRight size={16} /></a><a href="/cv/Amine-Moussaid-CV.pdf" download>Download CV <Download size={16} /></a></div><span className="contact-sun" aria-hidden="true" /></div><PageFooter /></main>;
}

function ArtworkStudy() {
  const motion = params.get("motion") === "1";
  return <main className="artwork-study"><div className="artwork-study-heading"><p className="technical-label">Engineering study / 001</p><h1>A study in<br />balance<Dot /></h1><p>Segmented annulus.<br />Section planes. Orbital mechanics.</p><a className="text-link" href={preview("artwork", `&motion=${motion ? "0" : "1"}`)}><Play size={14} />{motion ? "Still composition" : "Play motion study"}</a></div><div className="artwork-study-scene"><EngineeringSculpture motion={motion} closeup /><DraftAnnotations /></div><p className="technical-label artwork-materials">Ivory / Graphite / Signal orange<br />Orthographic construction</p></main>;
}

function PageFooter() {
  return <footer className="page-footer"><a className="monogram" href={preview("home")}>AM.</a><p className="technical-label">Engineering × Design × Motion</p><a href={preview("contact")}>Start a conversation <ArrowUpRight size={17} strokeWidth={1} /></a></footer>;
}

const reviewScenes = [
  ["entrance", "01", "The entrance"], ["home", "02", "Ideas. Engineered."], ["selected", "03", "Selected work"], ["practice", "04", "The practice"], ["invitation", "05", "The invitation"], ["work", "06", "The archive"], ["project", "07", "Project study"], ["about", "08", "About"], ["toolkit", "09", "Toolkit"], ["contact", "10", "Contact"], ["artwork", "11", "Engineering sculpture"], ["artwork&motion=1", "12", "Motion study"],
];

function ReviewIndex() {
  return <main className="review-page"><p className="technical-label">Visual approval / Phases 1–3</p><h1 className="exhibition-display">The interactive<br />exhibition<Dot /></h1><p className="review-intro">Static compositions and an engineering artwork prototype.<br />Choose a composition to review at full size.</p><div className="review-scenes">{reviewScenes.map(([scene, number, title]) => <a href={preview(scene)} key={scene}><span className="technical-label">{number}</span><h2>{title}</h2><ArrowUpRight strokeWidth={1} /></a>)}</div><p className="review-note">Production routes, horizontal scrolling, the typed entrance and circular page transitions are reserved for the next approved phase. This prototype does not deploy or publish anything.</p></main>;
}

export default function Exhibition() {
  let composition;
  switch (view) {
    case "entrance": composition = <Entrance />; break;
    case "selected": composition = <HomePanel chapter={1} />; break;
    case "practice": composition = <HomePanel chapter={2} />; break;
    case "invitation": composition = <HomePanel chapter={3} />; break;
    case "work": composition = <Work />; break;
    case "project": composition = <ProjectDetail />; break;
    case "about": composition = <About />; break;
    case "toolkit": composition = <Toolkit />; break;
    case "contact": composition = <Contact />; break;
    case "artwork": composition = <ArtworkStudy />; break;
    case "review": composition = <ReviewIndex />; break;
    default: composition = <HomePanel />;
  }
  return <><a className="skip-link" href="#composition">Skip to content</a><div className={`exhibition-frame view-${view}`}><Navigation /><div id="composition" tabIndex={-1}>{composition}</div></div>{view !== "review" && <a className="review-return" href={preview("review")} aria-label="Return to visual review index"><ArrowDown size={12} />Composition index</a>}</>;
}
