import { ArrowUpRight, BriefcaseBusiness, CalendarDays } from "lucide-react";

const experiences = [
  {
    period: "Jul 2026 — Sep 2026",
    company: "Conseil Supérieur du Pouvoir Judiciaire",
    role: "Software Engineering Intern",
    type: "Internship",
    description:
      "Developed a secure institutional messaging platform designed for internal communication and administrative workflows.",
    technologies: [
      "ASP.NET Core 10",
      ".NET 10",
      "React",
      "SQL Server",
      "JWT",
      "TOTP 2FA",
    ],
    highlights: [
      "Built REST APIs and a React-based frontend",
      "Implemented JWT authentication and TOTP-based two-factor authentication",
      "Developed messaging, conversations, attachments, and group workflows",
      "Applied security measures including XSS/IDOR protection, rate limiting, and audit logging",
      "Implemented bilingual Arabic/French support with RTL interface handling",
    ],
    featured: true,
  },
  {
    period: "Jul 2025 — Aug 2025",
    company: "SNRT",
    role: "Systems & Software Tools Intern",
    type: "Internship",
    description:
      "Worked with the technical department on Audio over IP infrastructure and network equipment configuration.",
    technologies: [
      "Dante",
      "Dante Controller",
      "Cisco",
      "Dell CLI",
      "Networking",
    ],
    highlights: [
      "Worked with Dante-based Audio over IP infrastructure",
      "Configured and standardized network equipment",
      "Used Dante Controller and Cisco/Dell command-line interfaces",
      "Participated in technical infrastructure operations",
    ],
    featured: false,
  },
  {
    period: "Sep 2024 — Oct 2024",
    company: "INRA",
    role: "IT Intern",
    type: "Internship",
    description:
      "Participated in software project activities while gaining practical experience in application development and technical support.",
    technologies: ["C#", "Angular", "IT Support"],
    highlights: [
      "Contributed to software project management activities",
      "Worked with C# and Angular",
      "Provided technical and IT support",
    ],
    featured: false,
  },
];

function Experience() {
  return (
    <section id="experience" className="section-space">
      <div className="page-container">
        {/* Section heading */}
        <div className="section-intro">
          <p className="text-accent font-medium mb-3">Experience</p>

          <h2 className="heading-section mb-6">
            Where I&apos;ve Worked
          </h2>

          <p className="text-muted text-lead">
            Practical experience across software development, IT systems, and
            technical infrastructure.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 hidden md:block w-px bg-border" />

          <div className="space-y-10">
            {experiences.map((experience, index) => (
              <article
                key={`${experience.company}-${experience.period}`}
                className="relative md:pl-12"
              >
                {/* Timeline marker */}
                <div className="absolute left-0 top-2 hidden md:flex h-4 w-4 items-center justify-center rounded-full border border-accent bg-canvas">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      experience.featured ? "bg-accent" : "bg-border"
                    }`}
                  />
                </div>

                <div
                  className="border-t border-border pt-6"
                >
                  {/* Top information */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5 mb-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="text-sm font-medium text-accent">
                          {experience.role}
                        </span>

                        {experience.featured && (
                          <>
                            <span className="h-1 w-1 rounded-full bg-border" />

                            <span className="text-xs font-medium text-accent">
                              Latest Experience
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="heading-item">
                        {experience.company}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted shrink-0">
                      <CalendarDays size={16} />
                      <span>{experience.period}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="max-w-reading text-muted leading-relaxed mb-6">
                    {experience.description}
                  </p>

                  <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
                    {/* Technologies */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted mb-4">
                        Technologies
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="tech-label"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Highlights */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted mb-4">
                        What I Worked On
                      </p>

                      <ul className="space-y-3">
                        {experience.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex gap-3 text-sm leading-relaxed text-muted"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-border" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Featured project connection */}
                  {experience.featured && (
                    <div className="mt-8 border-t border-border pt-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-3 text-sm text-muted">
                          <BriefcaseBusiness size={17} className="text-accent" />
                          <span>
                            Full-stack development & secure software engineering
                          </span>
                        </div>

                        <a
                          href="https://github.com/MsdAmine/cspj-mini-mail"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-accent-hover"
                        >
                          View Project
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile index */}
                <span className="md:hidden block mt-3 font-mono text-xs text-muted">
                  EXPERIENCE / 0{index + 1}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;