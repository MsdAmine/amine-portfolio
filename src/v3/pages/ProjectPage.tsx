import { ArrowLeft } from "lucide-react";
import { useLoaderData, useLocation } from "react-router";
import { featuredProjects } from "../../data/projects";
import ProjectArtwork from "../artwork/ProjectArtwork";
import { Action, Dot, PageFooter } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import type { ProjectRouteData } from "../app/loaders";

export default function ProjectDetail() {
  const { selected } = useLoaderData<ProjectRouteData>();
  const location = useLocation();
  const from = (location.state as { from?: unknown } | null)?.from;
  const archiveHref = typeof from === "string" && /^\/work(?:\?|$)/.test(from) ? from : "/work";
  const source = featuredProjects.find((item) => item.id === selected.id);
  const isCkd = selected.id === "ckd";
  const inProgress = selected.status === "In progress";
  return <main className="detail-page"><SiteLink className="back-link" href={archiveHref}><ArrowLeft size={17} strokeWidth={1} />Back to the archive</SiteLink><div className="detail-heading"><p className="technical-label">{selected.category} / {selected.status ?? "Project study"}</p><h1 className="exhibition-display">{selected.title}<Dot /></h1></div><div className="detail-masthead"><div className="detail-cover"><ProjectArtwork kind={selected.art} label={`Editorial cover for ${selected.title}`} /></div><div className="detail-summary"><p className="technical-label">The project</p><p>{selected.description ?? source?.description ?? (isCkd ? "An academic machine learning project exploring chronic kidney disease classification using the UCI dataset." : "A visual study from the project collection. Detailed case-study content will be verified in the next phase.")}</p><div className="detail-meta"><div><span>Discipline</span><strong>{selected.category}</strong></div><div><span>Status</span><strong>{selected.status ?? "Repository implementation"}</strong></div></div>{selected.repository && <Action href={`https://github.com/MsdAmine/${selected.repository}`} outline>Explore the source</Action>}</div></div>{source && !inProgress && <><div className="detail-narrative"><p className="technical-label">The challenge</p><div><h2>{source.caseStudy.problem}</h2><p>{source.caseStudy.context}</p></div></div><div className="detail-facts"><div><p className="technical-label">Implemented</p>{source.caseStudy.implemented.map((item) => <p key={item}>{item}</p>)}</div><div><p className="technical-label">In the making</p>{(source.caseStudy.planned ?? [source.caseStudy.currentStatus]).map((item) => <p key={item}>{item}</p>)}</div></div></>}{isCkd && !inProgress && <div className="detail-narrative"><p className="technical-label">An educational experiment</p><div><h2>From imperfect data<br />to a considered prediction.</h2><p>Preprocessing, model comparison, final evaluation and a local Streamlit interface. The educational interface is not presented as a clinically validated diagnostic tool.</p></div></div>}<PageFooter /></main>;
}
