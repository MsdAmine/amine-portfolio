import { ArrowUpRight } from "lucide-react";
import { useLocation, useSearchParams } from "react-router";
import ProjectArtwork from "../artwork/ProjectArtwork";
import { Dot, PageFooter } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import { compositionHref } from "../app/paths";
import { gallery, supportingWork } from "../data/gallery";

export default function Work() {
  const [params] = useSearchParams();
  const location = useLocation();
  const category = params.get("category") ?? "All";
  const cards = category === "All" ? gallery : gallery.filter((item) => item.category === category);
  return <main className="archive-page"><div className="archive-heading"><h1 className="exhibition-display">The archive<Dot /></h1><p className="technical-label">Systems, applications,<br />and experiments.</p></div><nav className="archive-filters" aria-label="Project categories">{["All", "Distributed", "Web", "Mobile", "Data & AI"].map((name) => <SiteLink preventScrollReset key={name} className={category === name ? "active" : ""} href={compositionHref("work", `&category=${encodeURIComponent(name)}`)} aria-current={category === name ? "true" : undefined}>{name}</SiteLink>)}</nav><div className="archive-grid">{cards.map((project, i) => <SiteLink state={{ from: location.pathname + location.search }} key={project.id} className={`archive-card ${params.get("overlay") === project.id ? "show-overlay" : ""}`} href={compositionHref("project", `&project=${project.id}`)}><div className="card-image"><ProjectArtwork kind={project.art} label={`Abstract editorial artwork for ${project.title}`} /><span className="card-index">{String(i + 1).padStart(2, "0")} / {project.category}</span><div className="card-overlay"><span>View<br />project <ArrowUpRight size={25} strokeWidth={1} /></span></div></div><div className="card-caption"><h2>{project.title}</h2><ArrowUpRight size={21} strokeWidth={1} /></div><p className="card-category">{project.status ?? project.category}</p></SiteLink>)}</div><div className="supporting-work"><p className="technical-label">Also in the collection</p>{supportingWork.map((item) => <SiteLink key={item.repository} href={`https://github.com/MsdAmine/${item.repository}`} target="_blank" rel="noreferrer"><span>{item.label}</span><small>{item.kind}</small><ArrowUpRight size={17} strokeWidth={1} /></SiteLink>)}</div><PageFooter /></main>;
}
