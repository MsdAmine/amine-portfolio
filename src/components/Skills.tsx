import {
  Database,
  GitBranch,
  Layers3,
  Monitor,
  Server,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Backend Development",
    description: "APIs, application logic, and backend architecture.",
    icon: Server,
    skills: [
      "Java",
      "Spring Boot",
      "C#",
      "ASP.NET Core",
      "Node.js",
      "Django",
      "Laravel",
    ],
  },
  {
    title: "Frontend Development",
    description: "Modern interfaces and responsive web applications.",
    icon: Monitor,
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Databases & Data",
    description: "Relational, document, graph, and caching technologies.",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Neo4j", "Redis"],
  },
  {
    title: "Tools & Engineering",
    description: "Development tools and practices used across projects.",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Maven",
      "Postman",
      "Docker",
      "REST APIs",
      "JWT",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section-space">
      <div className="page-container">
        {/* Section heading */}
        <div className="section-intro">
          <p className="text-accent font-medium mb-3">Technical Stack</p>

          <h2 className="heading-section mb-6">
            Skills & Technologies
          </h2>

          <p className="text-muted text-lead">
            A practical overview of the technologies I use to design, build,
            and maintain modern software applications.
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid md:grid-cols-2 gap-5">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                className="border-t border-border py-6"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center text-accent">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>

                    <div>
                      <h3 className="heading-item">
                        {group.title}
                      </h3>

                      <p className="text-sm text-muted mt-1">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-muted">
                    0{index + 1}
                  </span>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="tech-label"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Engineering focus */}
        <div className="mt-8 border-t border-border pt-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center text-accent">
              <Layers3 size={20} strokeWidth={1.8} />
            </div>

            <div className="flex-1">
              <h3 className="heading-item mb-2">
                Engineering Focus
              </h3>

              <p className="text-sm md:text-base leading-relaxed text-muted">
                I&apos;m particularly interested in backend development,
                software architecture, REST APIs, authentication, databases,
                and building reliable full-stack applications.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted">
              <GitBranch size={16} />
              <span>Continuous learning</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;