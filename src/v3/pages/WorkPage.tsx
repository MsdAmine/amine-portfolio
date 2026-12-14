import { ArrowUpRight } from "lucide-react";
import { Navigate, useLocation, useSearchParams } from "react-router";
import { Dot, PageFooter } from "../components/ExhibitionPrimitives";
import ProjectCover from "../components/ProjectCover";
import SiteLink from "../components/SiteLink";
import { gallery, supportingWork } from "../data/gallery";
import "../styles/work-gallery.css";

const categories = ["All", "Distributed", "Web", "Mobile", "Data & AI"] as const;
const columnRhythm = [7, 5, 4, 8, 6, 6];

export default function Work() {
  const [params] = useSearchParams();
  const location = useLocation();
  const requestedCategory = params.get("category") ?? "All";
  const category = categories.find((item) => item === requestedCategory);
  if (!category) {
    const normalized = new URLSearchParams(params);
    normalized.delete("category");
    return <Navigate replace to={`/work${normalized.size ? `?${normalized}` : ""}`} />;
  }

  const projects = category === "All" ? gallery : gallery.filter((item) => item.category === category);
  const filterHref = (name: string) => {
    const next = new URLSearchParams(params);
    next.delete("overlay");
    if (name === "All") next.delete("category");
    else next.set("category", name);
    return `/work${next.size ? `?${next}` : ""}`;
  };

  return <main className="work-gallery" data-gallery-view={category}>
    <header className="work-gallery__intro">
      <p className="technical-label work-gallery__eyebrow">The interactive exhibition <span>Collection / 01—15</span></p>
      <div className="work-gallery__heading">
        <h1 className="exhibition-display">The archive<Dot /></h1>
        <p>Systems, applications<br />{" "}and experiments.<span>A collection in progress.</span></p>
      </div>
    </header>
    <div className="work-gallery__index">
      <nav className="work-gallery__filters" aria-label="Project categories">{categories.map((name) => {
        const count = name === "All" ? gallery.length : gallery.filter((item) => item.category === name).length;
        return <SiteLink key={name} href={filterHref(name)} preventScrollReset aria-current={category === name ? "true" : undefined} aria-label={`${name}, ${count} projects`}>
          {name}<sup aria-hidden="true">{String(count).padStart(2, "0")}</sup>
        </SiteLink>;
      })}</nav>
      <p className="work-gallery__count" role="status" aria-live="polite" aria-atomic="true">{String(projects.length).padStart(2, "0")} of 15 <span>projects</span></p>
    </div>
    <div className="work-gallery__grid" data-count={projects.length}>{projects.map((project, index) => {
      const catalogueNumber = gallery.findIndex((item) => item.id === project.id) + 1;
      const isClosing = projects.length > 1 && projects.length % 2 === 1 && index === projects.length - 1;
      const columns = projects.length === 1 || isClosing ? 8 : columnRhythm[index % columnRhythm.length];
      const titleId = `work-title-${project.id}`;
      return <article className={`work-project${isClosing ? " work-project--closing" : ""}${params.get("overlay") === project.id ? " is-emphasized" : ""}`} key={project.id} data-project-id={project.id} data-columns={columns} data-position={index % columnRhythm.length} data-motion-section="project">
        <SiteLink className="work-project__link" href={`/work/${project.id}`} state={{ from: location.pathname + location.search }} aria-labelledby={titleId}>
          <div className="work-project__annotation" aria-hidden="true"><span>{String(catalogueNumber).padStart(2, "0")} <i /> {project.category}</span><span className="work-project__registration">+<span>AM / {String(catalogueNumber).padStart(2, "0")}</span></span></div>
          <ProjectCover projectId={project.id} columns={columns} priority={index < 2} tabletWide={isClosing || projects.length === 1} unfinished={project.status === "In progress"} />
          <div className="work-project__caption"><h2 id={titleId}>{project.title}<span className="work-project__title-dot" aria-hidden="true">.</span></h2><span className="work-project__arrow" aria-hidden="true"><ArrowUpRight size={25} strokeWidth={1.2} /></span></div>
          <div className="work-project__notes"><span>{project.status ?? project.category}</span><span>{project.status === "In progress" ? "Project overview" : "View project"} <span aria-hidden="true">↗</span></span></div>
        </SiteLink>
      </article>;
    })}</div>
    <section className="work-gallery__supporting" aria-labelledby="supporting-title">
      <div><p className="technical-label">Beyond the exhibition</p><h2 id="supporting-title">Also in the<br />collection<Dot /></h2></div>
      <div className="work-gallery__supporting-list">{supportingWork.map((item) => <SiteLink key={item.repository} href={`https://github.com/MsdAmine/${item.repository}`} target="_blank" rel="noreferrer"><span>{item.label}<small>{item.kind}</small></span><ArrowUpRight size={21} strokeWidth={1.2} /></SiteLink>)}</div>
    </section>
    <PageFooter />
  </main>;
}
