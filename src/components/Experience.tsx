import MotionHeading from "./MotionHeading";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "../data/profile";

function Experience() {
  return (
    <section data-motion-group id="experience" className="section-space">
      <div className="page-container">
        <div className="section-intro">
          <p data-motion-reveal className="mb-3 font-medium text-accent">Experience</p>
          <MotionHeading className="heading-section">{"Professional experience."}</MotionHeading>
        </div>
        <ol className="experience-timeline">
          {experiences.map((experience) => (
            <li data-motion-reveal key={experience.id} className="grid gap-4 border-t border-border py-7 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
              <p className="text-sm text-muted md:pt-1">
                <time dateTime={experience.start}>{experience.startLabel}</time>
                <span> – </span>
                <time dateTime={experience.end}>{experience.endLabel}</time>
              </p>
              <article className="experience-entry min-w-0">
                <p className="mb-2 text-sm font-medium text-accent">{experience.role}</p>
                <h3 className="heading-item">{experience.organization}</h3>
                <p className="mt-4 max-w-reading text-muted">{experience.description}</p>
                {experience.projectLink && (
                  <a href={experience.projectLink.href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 hover:text-accent-hover">
                    {experience.projectLink.label}<ArrowUpRight className="micro-icon micro-icon-diagonal" size={16} aria-hidden="true" />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
