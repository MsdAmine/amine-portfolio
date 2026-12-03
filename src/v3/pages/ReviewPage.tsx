import { ArrowUpRight } from "lucide-react";
import { Dot } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import { compositionHref } from "../app/paths";

const reviewScenes = [
  ["entrance", "01", "The entrance"], ["home", "02", "Ideas. Engineered."], ["selected", "03", "Selected work"], ["practice", "04", "The practice"], ["invitation", "05", "The invitation"], ["work", "06", "The archive"], ["project", "07", "Project study"], ["about", "08", "About"], ["toolkit", "09", "Toolkit"], ["contact", "10", "Contact"], ["artwork", "11", "Engineering sculpture"], ["artwork&motion=1", "12", "Motion study"],
];

export default function ReviewIndex() {
  return <main className="review-page"><p className="technical-label">Visual approval / Phases 1–3</p><h1 className="exhibition-display">The interactive<br />exhibition<Dot /></h1><p className="review-intro">Static compositions and an engineering artwork prototype.<br />Choose a composition to review at full size.</p><div className="review-scenes">{reviewScenes.map(([scene, number, title]) => <SiteLink href={compositionHref(scene)} key={scene}><span className="technical-label">{number}</span><h2>{title}</h2><ArrowUpRight strokeWidth={1} /></SiteLink>)}</div><p className="review-note">Page routing is available. Horizontal scrolling, the typed entrance and circular page transitions remain for later approved phases. This prototype does not deploy or publish anything.</p></main>;
}
