export type ProfessionalProfile = {
  heading: string;
  paragraphs: string[];
  availability: string;
};

export type ExperienceEntry = {
  id: string;
  organization: string;
  role: string;
  start: string;
  end: string;
  startLabel: string;
  endLabel: string;
  description: string;
  projectLink?: { label: string; href: string };
};

export type TechnologySkill = {
  id: string;
  name: string;
  icon: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  groups: { label?: string; skills: TechnologySkill[] }[];
};

export type EducationEntry = {
  institution: string;
  fullName: string;
  program: string;
  specialization: string;
  start: string;
  startLabel: string;
  studyYear: string;
  expectedGraduation: number;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
};

export const profile: ProfessionalProfile = {
  heading: "Software engineering, with quality built in.",
  paragraphs: [
    "I’m a final-year software engineering student at EMSI Rabat, specializing in Développement Digital & Systèmes d’Information. My focus is Java and Spring Boot, backend development, distributed systems, and secure full-stack applications.",
    "Through three internships and collaborative projects, I’ve gained practical experience in application development and technical infrastructure. I also value automated testing, software quality and CI/CD as essential parts of building reliable and maintainable applications.",
  ],
  availability: "Seeking a six-month graduation internship (PFE) starting February 2027.",
};

export const experiences: ExperienceEntry[] = [
  {
    id: "cspj",
    organization: "Conseil Supérieur du Pouvoir Judiciaire",
    role: "Software Engineering Intern",
    start: "2026-07",
    end: "2026-09",
    startLabel: "July 2026",
    endLabel: "September 2026",
    description: "Developed an institutional messaging application supporting internal communication and administrative workflows. Built REST APIs and a React frontend with ASP.NET Core and SQL Server, including JWT authentication, TOTP verification, and role-based authorization.",
    projectLink: { label: "Explore CSPJ Mini-Mail", href: "#cspj-title" },
  },
  {
    id: "snrt",
    organization: "SNRT",
    role: "Systems & Software Tools Intern",
    start: "2025-07",
    end: "2025-08",
    startLabel: "July 2025",
    endLabel: "August 2025",
    description: "Worked on Audio over IP infrastructure optimization for national radio studios. Participated in network configuration and troubleshooting with Dante, Dante Controller, and Cisco/Dell equipment, including VLAN configuration, QoS and IGMP Snooping.",
  },
  {
    id: "inra",
    organization: "INRA",
    role: "IT Intern",
    start: "2024-09",
    end: "2024-10",
    startLabel: "September 2024",
    endLabel: "October 2024",
    description: "Participated in software project activities using C# and Angular, alongside technical and IT support.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend Development",
    groups: [{ skills: [{ id: "java-17-21", name: "Java 17/21", icon: "/technology-icons/java.svg" }, { id: "spring-boot-3-4", name: "Spring Boot 3/4", icon: "/technology-icons/spring.svg" }, { id: "spring-security", name: "Spring Security", icon: "/technology-icons/spring.svg" }, { id: "spring-data-jpa", name: "Spring Data JPA", icon: "/technology-icons/spring.svg" }, { id: "hibernate", name: "Hibernate", icon: "/technology-icons/hibernate.svg" }, { id: "c", name: "C#", icon: "/technology-icons/csharp.svg" }, { id: "asp-net-core", name: "ASP.NET Core", icon: "/technology-icons/dotnetcore.svg" }, { id: "node-js", name: "Node.js", icon: "/technology-icons/nodejs.svg" }, { id: "python", name: "Python", icon: "/technology-icons/python.svg" }] }],
  },
  {
    id: "quality",
    title: "Testing & Software Quality",
    groups: [
      { label: "Unit testing", skills: [{ id: "junit-5", name: "JUnit 5", icon: "/technology-icons/junit.svg" }, { id: "python-unittest", name: "Python unittest", icon: "/technology-icons/python.svg" }] },
      { label: "Mocking & assertions", skills: [{ id: "mockito", name: "Mockito", icon: "/technology-icons/testing.svg" }, { id: "assertj", name: "AssertJ", icon: "/technology-icons/testing.svg" }, { id: "hamcrest", name: "Hamcrest", icon: "/technology-icons/testing.svg" }] },
      { label: "Integration & security testing", skills: [{ id: "spring-boot-test", name: "Spring Boot Test", icon: "/technology-icons/spring.svg" }, { id: "mockmvc", name: "MockMvc", icon: "/technology-icons/spring.svg" }, { id: "testcontainers", name: "Testcontainers", icon: "/technology-icons/docker.svg" }, { id: "spring-security-test", name: "Spring Security Test", icon: "/technology-icons/spring.svg" }] },
      { label: "Frontend testing", skills: [{ id: "vitest", name: "Vitest", icon: "/technology-icons/vitest.svg" }, { id: "react-testing-library", name: "React Testing Library", icon: "/technology-icons/react.svg" }] },
      { label: "API testing", skills: [{ id: "postman", name: "Postman", icon: "/technology-icons/postman.svg" }] },
      { label: "Static analysis", skills: [{ id: "eslint", name: "ESLint", icon: "/technology-icons/eslint.svg" }] },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & APIs",
    groups: [{ skills: [{ id: "microservices", name: "Microservices", icon: "/technology-icons/architecture.svg" }, { id: "rest-apis", name: "REST APIs", icon: "/technology-icons/api.svg" }, { id: "spring-cloud", name: "Spring Cloud", icon: "/technology-icons/spring.svg" }, { id: "eureka", name: "Eureka", icon: "/technology-icons/spring.svg" }, { id: "openfeign", name: "OpenFeign", icon: "/technology-icons/spring.svg" }, { id: "jwt", name: "JWT", icon: "/technology-icons/jwt.svg" }, { id: "swagger-openapi", name: "Swagger / OpenAPI", icon: "/technology-icons/swagger.svg" }] }],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    groups: [{ skills: [{ id: "react", name: "React", icon: "/technology-icons/react.svg" }, { id: "typescript", name: "TypeScript", icon: "/technology-icons/typescript.svg" }, { id: "javascript", name: "JavaScript", icon: "/technology-icons/javascript.svg" }, { id: "html-css", name: "HTML/CSS", icon: "/technology-icons/html5.svg" }, { id: "tailwind-css", name: "Tailwind CSS", icon: "/technology-icons/tailwindcss.svg" }, { id: "android", name: "Android", icon: "/technology-icons/android.svg" }] }],
  },
  {
    id: "persistence",
    title: "Databases & Persistence",
    groups: [{ skills: [{ id: "postgresql", name: "PostgreSQL", icon: "/technology-icons/postgresql.svg" }, { id: "mysql", name: "MySQL", icon: "/technology-icons/mysql.svg" }, { id: "sql-server", name: "SQL Server", icon: "/technology-icons/microsoftsqlserver.svg" }, { id: "h2", name: "H2", icon: "/technology-icons/database.svg" }, { id: "mongodb", name: "MongoDB", icon: "/technology-icons/mongodb.svg" }, { id: "redis", name: "Redis", icon: "/technology-icons/redis.svg" }, { id: "neo4j", name: "Neo4j", icon: "/technology-icons/neo4j.svg" }, { id: "flyway", name: "Flyway", icon: "/technology-icons/flyway.svg" }] }],
  },
  {
    id: "tools",
    title: "DevOps & Development Tools",
    groups: [{ skills: [{ id: "git", name: "Git", icon: "/technology-icons/git.svg" }, { id: "github", name: "GitHub", icon: "/technology-icons/github.svg" }, { id: "github-actions", name: "GitHub Actions", icon: "/technology-icons/githubactions.svg" }, { id: "docker", name: "Docker", icon: "/technology-icons/docker.svg" }, { id: "docker-compose", name: "Docker Compose", icon: "/technology-icons/docker.svg" }, { id: "maven", name: "Maven", icon: "/technology-icons/maven.svg" }, { id: "linux", name: "Linux", icon: "/technology-icons/linux.svg" }] }],
  },
];

export const secondaryExposure: TechnologySkill[] = [{ id: "angular", name: "Angular", icon: "/technology-icons/angular.svg" }, { id: "django", name: "Django", icon: "/technology-icons/django.svg" }, { id: "laravel", name: "Laravel", icon: "/technology-icons/laravel.svg" }, { id: "bootstrap", name: "Bootstrap", icon: "/technology-icons/bootstrap.svg" }];

export const education: EducationEntry = {
  institution: "EMSI Rabat",
  fullName: "École Marocaine des Sciences de l’Ingénieur",
  program: "Ingénierie Informatique et Réseaux",
  specialization: "Développement Digital & Systèmes d’Information",
  start: "2022-10",
  startLabel: "October 2022",
  studyYear: "Fifth year",
  expectedGraduation: 2027,
};

export const certifications: Certification[] = [
  { id: "oracle-java", title: "Oracle Certified Professional, Java SE 17 Developer", issuer: "Oracle" },
  { id: "ef-set", title: "EF SET English C2", issuer: "EF SET" },
];
