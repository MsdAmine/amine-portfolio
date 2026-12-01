import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

function Hero() {
  return (
    <section id="home" className="pt-16">
      <div className="page-container section-space">
        <div className="hero-composition">
          <div className="min-w-0">
            <p className="flex items-start gap-3 text-sm font-medium text-muted mb-8">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>Available for a 6-month graduation internship (PFE) · February 2027</span>
            </p>

            <h1 className="heading-display hero-headline">
              Building <span className="text-accent">reliable</span> software systems.
            </h1>

            <div className="mt-8">
              <p className="heading-item text-ink">Amine Moussaid</p>
              <p className="mt-2 text-lead text-muted">
                Final-year software engineering student at EMSI.
              </p>
            </div>
            <p className="mt-4 max-w-intro text-lead text-muted">
              Focused on backend development with Java and Spring Boot, with a
              particular interest in distributed systems and secure applications.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#projects" className="action-primary">
                Explore My Work
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a href="/cv/Amine-Moussaid-CV.pdf" download className="action-secondary">
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted">
              <a href="https://github.com/MsdAmine" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-hover">
                GitHub <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/in/amine-msd/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-hover">
                LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="hero-architecture">
            <svg
              viewBox="0 0 360 352"
              role="img"
              aria-labelledby="architecture-title architecture-description"
              className="hero-diagram"
            >
              <title id="architecture-title">Conceptual system architecture</title>
              <desc id="architecture-description">
                An illustrative client connects to a secure API, which branches to
                two conceptual business services, each with an independent data store.
                This is not the architecture of an implemented project.
              </desc>
              <g className="hero-diagram-guides" aria-hidden="true">
                <path d="M0 12h360 M0 340h360 M12 0v352 M348 0v352" />
              </g>
              <g className="hero-diagram-connectors" aria-hidden="true">
                <path d="M180 72v36 M180 160v24 H85v28 M180 184h95v28 M85 260v32 M275 260v32" />
                <circle cx="180" cy="184" r="3" className="fill-accent stroke-accent" />
              </g>
              <g className="hero-diagram-node">
                <rect x="120" y="28" width="120" height="44" rx="4" />
                <text x="180" y="55">Client</text>
              </g>
              <g className="hero-diagram-node hero-diagram-api">
                <rect x="100" y="108" width="160" height="52" rx="4" />
                <text x="180" y="140">Secure API</text>
              </g>
              <g className="hero-diagram-node">
                <rect x="10" y="212" width="150" height="48" rx="4" />
                <rect x="200" y="212" width="150" height="48" rx="4" />
                <text x="85" y="241">Service A</text>
                <text x="275" y="241">Service B</text>
                <rect x="20" y="292" width="130" height="40" rx="4" />
                <rect x="210" y="292" width="130" height="40" rx="4" />
                <text x="85" y="317">Data store A</text>
                <text x="275" y="317">Data store B</text>
              </g>
            </svg>
            <figcaption className="mt-5 border-t border-border pt-4 text-xs font-mono text-muted">
              Conceptual system architecture.
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 lg:mt-12 border-t border-border pt-5 flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8">
          <p className="text-xs font-medium text-muted">Primary stack</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink" aria-label="Primary technology stack">
            {["Java", "Spring Boot", "React", "PostgreSQL", "Docker"].map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
