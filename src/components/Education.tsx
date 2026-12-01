import { ArrowUpRight, GraduationCap } from "lucide-react";

function Education() {
  return (
    <section id="education" className="section-space">
      <div className="page-container">
        {/* Section heading */}
        <div className="section-intro">
          <p className="text-accent font-medium mb-3">Education</p>

          <h2 className="heading-section mb-6">
            Academic Background
          </h2>

          <p className="text-muted text-lead">
            Building a strong foundation in software engineering while
            developing practical experience through projects and internships.
          </p>
        </div>

        {/* Education card */}
        <article className="border-t border-border">
          <div className="pt-6 md:pt-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              {/* Main information */}
              <div className="flex gap-5">
                <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center text-accent">
                  <GraduationCap size={22} strokeWidth={1.8} />
                </div>

                <div>
                  <p className="text-sm font-medium text-accent mb-2">
                    Ingénierie Informatique et Réseaux
                  </p>

                  <h3 className="heading-item mb-3">
                    École Marocaine des Sciences de l&apos;Ingénieur
                  </h3>

                  <p className="text-muted">
                    Specialization:{" "}
                    <span className="text-ink">
                      Développement Digital &amp; Systèmes d&apos;Information
                    </span>
                  </p>
                </div>
              </div>

              {/* Dates */}
              <div className="shrink-0">
                <p className="font-mono text-sm text-muted">
                  Oct 2022 — Present
                </p>

                <p className="mt-2 text-sm text-muted">
                  Expected graduation: 2027
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="my-8 border-t border-border" />

            {/* Details */}
            <div className="grid sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted mb-2">
                  Current Level
                </p>

                <p className="text-sm font-medium text-ink">
                  5th Year
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted mb-2">
                  Field
                </p>

                <p className="text-sm font-medium text-ink">
                  Software Engineering
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted mb-2">
                  Focus
                </p>

                <p className="text-sm font-medium text-ink">
                  Digital Development &amp; Information Systems
                </p>
              </div>
            </div>

            {/* Bottom note */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-border pt-6">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-accent" />

                <p className="text-sm text-muted">
                  Currently completing my final year of engineering studies.
                </p>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-accent-hover"
              >
                Get in touch
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Education;