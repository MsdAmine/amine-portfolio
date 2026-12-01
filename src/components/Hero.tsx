import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="pt-16"
    >
      <div className="page-container section-space">
        <div className="max-w-4xl">

          {/* Availability */}
          <div className="flex items-center gap-3 mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>

            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Open to opportunities
            </span>
          </div>

          {/* Main heading */}
          <h1 className="heading-display">
            Amine
            <span className="text-accent"> Moussaid</span>
          </h1>

          <h2 className="mt-6 heading-subtitle">
            Software Engineer & Full-Stack Developer
          </h2>

          {/* Description */}
          <p className="mt-8 max-w-intro text-lead text-muted">
            Final-year Software Engineering student at EMSI focused on
            building modern web applications, backend systems, and reliable
            software solutions for real-world problems.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-4 mt-10">
            <a
              href="#projects"
              className="action-primary"
            >
              View My Work
              <ArrowDown size={16} />
            </a>

            <a
              href="/cv/Amine-Moussaid-CV.pdf"
              download
              className="action-secondary"
            >
              <Download size={16} />
              Resume
            </a>

            <a
              href="https://github.com/MsdAmine"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-accent-hover"
            >
              GitHub
              <ArrowUpRight size={15} />
            </a>

            <a
              href="https://www.linkedin.com/in/amine-msd/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-accent-hover"
            >
              LinkedIn
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Technical stack */}
          <div className="mt-14 pt-6 border-t border-border max-w-reading">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted mb-4">
              Core technologies
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>React</span>
              <span>TypeScript</span>
              <span>ASP.NET Core</span>
              <span>Node.js</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;