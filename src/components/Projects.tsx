import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { featuredProjects, otherProjects } from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="section-space">
      <div className="page-container">
        {/* Section heading */}
        <div className="section-intro">
          <p className="text-accent font-medium mb-3">Selected Work</p>

          <h2 className="heading-section mb-6">
            Projects I&apos;ve Built
          </h2>

          <p className="text-muted text-lead">
            A selection of projects where I&apos;ve worked across backend
            development, full-stack applications, system design, and real-world
            problem solving.
          </p>
        </div>

        {/* Featured projects */}
        <div className="space-y-8">
          {featuredProjects.map((project, index) => (
            <article
              key={project.title}
              className="border-t border-border pt-8"
            >
              <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
                {/* Project screenshot */}
                <div className="relative min-w-0">

                  <div className="relative flex h-full flex-col justify-between">
                    {/* Project number */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs tracking-[0.2em] text-muted">
                        PROJECT / 0{index + 1}
                      </span>

                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </div>

                    {/* Image */}
                    <div className="relative flex flex-1 items-center justify-center">
                      <div
                        className={`w-full overflow-hidden rounded-panel border border-border bg-canvas ${project.title === "NutriSafe"
                            ? "flex justify-center"
                            : ""
                          }`}
                      >
                        {project.images ? (
                          <div className="grid grid-cols-2 gap-3 w-full">
                            {project.images.map((image, imageIndex) => (
                              <img
                                key={image}
                                src={image}
                                alt={`${project.title} project screenshot ${imageIndex + 1}`}
                                className="block w-full max-h-[360px] rounded-control object-contain"
                              />
                            ))}
                          </div>
                        ) : (
                          <img
                            src={project.image}
                            alt={`${project.title} project screenshot`}
                            className="block w-full object-cover"
                          />
                        )}
                      </div>
                    </div>

                    {/* Project type */}
                    <p className="font-mono text-xs text-muted mt-4">
                      Full-stack / Software Engineering
                    </p>
                  </div>
                </div>

                {/* Project information */}
                <div className="pt-6 lg:pt-0 lg:pl-8">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="text-sm font-medium text-accent">
                      {project.category}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-border" />

                    <span className="font-mono text-xs text-muted">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="heading-item mb-6">
                    {project.title}
                  </h3>

                  <p className="text-muted leading-relaxed mb-6 max-w-xl">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="tech-label"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="border-t border-border pt-7">
                    <p className="text-sm font-medium text-ink mb-4">
                      Key Features
                    </p>

                    <ul className="space-y-3">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-5 mt-8">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-accent-hover"
                    >
                      <FaGithub size={17} />
                      View Code
                      <ArrowUpRight size={15} />
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-accent-hover"
                      >
                        <ExternalLink size={16} />
                        Live Project
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Other projects */}
        <div className="mt-12 md:mt-16">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-accent font-medium mb-2">More Work</p>

              <h3 className="heading-item">
                Other Projects
              </h3>
            </div>

            <a
              href="https://github.com/MsdAmine"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 text-sm text-muted transition-colors duration-150 hover:text-accent-hover"
            >
              View GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {otherProjects.map((project) => (
              <article
                key={project.title}
                className="border-t border-border py-6"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs font-medium text-accent mb-2">
                      {project.category}
                    </p>

                    <h4 className="heading-item">
                      {project.title}
                    </h4>
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="text-muted transition-colors duration-150 hover:text-accent-hover"
                  >
                    <FaGithub size={19} />
                  </a>
                </div>

                <p className="text-sm leading-relaxed text-muted mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="tech-label"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <a
            href="https://github.com/MsdAmine"
            target="_blank"
            rel="noreferrer"
            className="sm:hidden inline-flex items-center gap-2 mt-6 text-sm text-muted transition-colors duration-150 hover:text-accent-hover"
          >
            View all projects on GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
