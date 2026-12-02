import { ActionLink } from "./Action";
import { TechnologyOrbit } from "./TechnologyVisuals";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

function Hero() {
  return (
    <section id="home" className="pt-16">
      <div className="page-container section-space">
        <div className="hero-composition">
          <div className="min-w-0">
            <p className="flex items-start gap-3 text-sm font-medium text-muted mb-8" data-hero-reveal="eyebrow">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>Available for a 6-month graduation internship (PFE) · February 2027</span>
            </p>

            <h1 className="heading-display hero-headline">
              {["Building", "reliable", "software", "systems."].map((word, index) => (
                <span key={word}>
                  <span className="hero-text-mask"><span className={index === 1 ? "hero-text-reveal text-accent" : "hero-text-reveal"}>{word}</span></span>
                  {index < 3 ? " " : null}
                </span>
              ))}
            </h1>

            <div className="mt-8" data-hero-reveal="identity">
              <p className="heading-item text-ink">Amine Moussaid</p>
              <p className="mt-2 text-lead text-muted">
                Final-year software engineering student at EMSI.
              </p>
            </div>
            <p className="mt-6 max-w-[42ch] text-lead text-muted" data-hero-reveal="copy">
              Focused on backend development with Java and Spring Boot, with a
              particular interest in distributed systems and secure applications.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3" data-hero-reveal="actions">
              <ActionLink href="#projects" variant="primary" magnetic>
                Explore My Work
                <ArrowDown className="micro-icon micro-icon-down" size={16} aria-hidden="true" />
              </ActionLink>
              <ActionLink href="/cv/Amine-Moussaid-CV.pdf" download>
                <Download className="micro-icon micro-icon-down" size={16} aria-hidden="true" />
                Download CV
              </ActionLink>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted" data-hero-reveal="links">
              <a href="https://github.com/MsdAmine" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-hover">
                GitHub <ArrowUpRight className="micro-icon micro-icon-diagonal" size={15} aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/in/amine-msd/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-hover">
                LinkedIn <ArrowUpRight className="micro-icon micro-icon-diagonal" size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-w-0" data-hero-reveal="orbit"><TechnologyOrbit /></div>
        </div>

        <div data-hero-reveal="stack" className="mt-10 lg:mt-12 border-t border-border pt-5 flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8">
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
