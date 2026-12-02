import MotionHeading from "./MotionHeading";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { featuredProjects, otherProjects } from "../data/projects";
import type { FeaturedProject, Project } from "../data/projects";
import ProjectVisual from "./ProjectVisual";
import ProjectPreview from "./ProjectPreview";
import ProjectCaseStudy from "./ProjectCaseStudy";

function ProjectStatus({ project }: { project: Project }) {
  return project.status === "in-progress" ? (
    <span className="project-status"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />In progress</span>
  ) : null;
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
      <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="inline-flex min-h-11 items-center gap-2 hover:text-accent-hover">
        GitHub <ArrowUpRight className="micro-icon micro-icon-diagonal" size={15} aria-hidden="true" />
      </a>
      {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-hover">Live project <ExternalLink className="micro-icon micro-icon-diagonal" size={15} aria-hidden="true" /></a>}
    </div>
  );
}

function ProjectStack({ project }: { project: Project }) {
  return <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1" aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology} className="tech-label">{technology}</li>)}</ul>;
}

const projects = [...featuredProjects, ...otherProjects];

function ProjectRow({ project, index, featured }: { project: Project; index: number; featured?: FeaturedProject }) {
  return (
    <article data-motion-reveal aria-labelledby={`${project.id}-title`} className="project-editorial-row">
      <div className="project-row-main" data-project-preview={project.id}>
        <div className="project-row-copy">
          <p className="project-row-index">{String(index + 1).padStart(2, "0")} / {project.category}</p>
          <div className="project-row-title-line">
            <h3 id={`${project.id}-title`} className="project-row-title">{project.title}</h3>
            <ArrowUpRight className="project-row-arrow" size={28} aria-hidden="true" />
          </div>
          <ProjectStatus project={project} />
          {project.achievement && <p className="mt-4 text-sm font-medium text-accent">{project.achievement}</p>}
          <p className="mt-6 max-w-intro text-lead text-muted">{project.description}</p>
          <ProjectStack project={project} />
          <ul className="mt-6 space-y-2 text-sm text-muted">
            {project.highlights.map((highlight) => <li key={highlight} className="flex items-baseline gap-3"><span aria-hidden="true" className="text-accent">{"\u2014"}</span>{highlight}</li>)}
          </ul>
          <ProjectLinks project={project} />
        </div>
        <div className={`project-row-media ${project.media?.kind === "architecture" ? "project-row-media-architecture" : ""}`}>
          <ProjectVisual project={project} />
        </div>
      </div>
      {featured && <ProjectCaseStudy project={featured} />}
    </article>
  );
}

function Projects() {
  return (
    <section data-motion-group id="projects" className="section-space">
      <div className="page-container">
        <div className="section-intro">
          <p data-motion-reveal className="mb-3 font-medium text-accent">Selected work</p>
          <MotionHeading className="heading-section mb-6">{"Engineering in practice."}</MotionHeading>
          <p data-motion-reveal className="text-lead text-muted">Selected projects exploring backend systems, secure applications, and full-stack development.</p>
        </div>
        <div className="project-editorial-list">
          {featuredProjects.map((project, index) => <ProjectRow key={project.id} project={project} index={index} featured={project} />)}
        </div>
        <div className="mt-16 lg:mt-24">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h3 className="heading-item">More work</h3>
            <a href="https://github.com/MsdAmine" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-accent-hover">View GitHub <ArrowUpRight className="micro-icon micro-icon-diagonal" size={15} aria-hidden="true" /></a>
          </div>
          <div className="project-editorial-list">
            {otherProjects.map((project, index) => <ProjectRow key={project.id} project={project} index={index + featuredProjects.length} />)}
          </div>
        </div>
      </div>
      <ProjectPreview projects={projects} />
    </section>
  );
}
export default Projects;
