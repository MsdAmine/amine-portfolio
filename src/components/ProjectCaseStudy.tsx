import { ChevronDown } from "lucide-react";
import type { FeaturedProject } from "../data/projects";

function ProjectCaseStudy({ project }: { project: FeaturedProject }) {
  const study = project.caseStudy;
  return (
    <details className="project-case-study mt-8 border-t border-border">
      <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-sm font-medium text-ink">
        <span>Engineering case study <span className="text-muted">— {project.title}</span></span>
        <ChevronDown size={18} aria-hidden="true" className="project-disclosure-icon shrink-0" />
      </summary>
      <div className="pb-8 pt-3">
        <div className="project-case-intro">
          <div>
            <h4 className="project-case-heading">Context</h4>
            <p>{study.context}</p>
          </div>
          <div>
            <h4 className="project-case-heading">The problem</h4>
            <p>{study.problem}</p>
          </div>
        </div>
        <div className="project-case-intro mt-8 border-t border-border pt-6">
          <div>
            <h4 className="project-case-heading">Architecture & decisions</h4>
            {study.architecture.map((paragraph) => <p key={paragraph} className="mt-3">{paragraph}</p>)}
          </div>
          <div>
            <h4 className="project-case-heading">Technical challenges</h4>
            {study.challenges.map((paragraph) => <p key={paragraph} className="mt-3">{paragraph}</p>)}
          </div>
        </div>
        <div className="project-case-intro mt-8 border-t border-border pt-6">
          <div>
            <h4 className="project-case-heading">Implemented</h4>
            <ul className="mt-3 list-disc space-y-2 pl-4 marker:text-accent">
              {study.implemented.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="project-case-heading">Current status</h4>
            <p className="mt-3">{study.currentStatus}</p>
            {study.planned && (
              <div className="mt-5 border-l-2 border-border-strong pl-4">
                <h5 className="text-sm font-medium text-ink">Planned · not implemented</h5>
                <ul className="mt-2 space-y-2">
                  {study.planned.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-5 text-xs">
          {project.evidence.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-accent-hover">
              Source: {source.supports}
            </a>
          ))}
        </div>
      </div>
    </details>
  );
}
export default ProjectCaseStudy;
