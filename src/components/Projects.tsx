import MotionHeading from "./MotionHeading";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { featuredProjects, otherProjects } from "../data/projects";
import type { Project } from "../data/projects";
import ProjectArchitecture from "./ProjectArchitecture";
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
        GitHub <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-hover">Live project <ExternalLink size={15} aria-hidden="true" /></a>}
    </div>
  );
}

function ProjectStack({ project }: { project: Project }) {
  return <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1" aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology} className="tech-label">{technology}</li>)}</ul>;
}

function ProjectScreenshots({ project }: { project: Project }) {
  if (project.media?.kind !== "screenshots") return null;
  return (
    <div className={`project-previews ${project.media.images.length > 1 ? "project-previews-portrait" : ""}`}>
      {project.media.images.map((image) => <img key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />)}
    </div>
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

        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <article data-motion-reveal key={project.id} aria-labelledby={`${project.id}-title`} className={`featured-project featured-project-${index + 1}`}>
              <div className="project-feature-layout">
                <div className="min-w-0">
                  <p className="mb-4 text-xs font-mono text-muted">0{index + 1} / {project.category}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                    <h3 id={`${project.id}-title`} className="project-feature-title">{project.title}</h3>
                    <ProjectStatus project={project} />
                  </div>
                  <p className="mt-5 max-w-intro text-lead text-muted">{project.description}</p>
                  <ProjectStack project={project} />
                  <ul className="mt-6 space-y-2 text-sm text-muted">
                    {project.highlights.map((highlight) => <li key={highlight} className="flex items-baseline gap-3"><span aria-hidden="true" className="text-accent">—</span>{highlight}</li>)}
                  </ul>
                  <ProjectLinks project={project} />
                </div>
                {project.media.kind === "architecture" ? <ProjectArchitecture diagram={project.media.diagram} /> : <div className="mt-8"><ProjectScreenshots project={project} /></div>}
              </div>
              <ProjectCaseStudy project={project} />
            </article>
          ))}
        </div>

        <div className="mt-12 lg:mt-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h3 className="heading-item">More work</h3>
            <a href="https://github.com/MsdAmine" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-accent-hover">View GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="project-secondary-grid">
            {otherProjects.map((project) => (
              <article data-motion-reveal key={project.id} aria-labelledby={`${project.id}-title`} className="secondary-project min-w-0">
                <p className="mb-3 text-xs text-muted">{project.category}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <h4 id={`${project.id}-title`} className="heading-item">{project.title}</h4>
                  <ProjectStatus project={project} />
                </div>
                {project.achievement && <p className="mt-3 text-sm font-medium text-accent">{project.achievement}</p>}
                {project.media && <div className="mt-5"><ProjectScreenshots project={project} /></div>}
                <p className="mt-5 text-sm leading-relaxed text-muted">{project.description}</p>
                <ProjectStack project={project} />
                <ProjectLinks project={project} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default Projects;
