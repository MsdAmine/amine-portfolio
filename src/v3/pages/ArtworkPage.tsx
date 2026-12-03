import { Play } from "lucide-react";
import { useSearchParams } from "react-router";
import EngineeringSculpture from "../artwork/EngineeringSculpture";
import { Dot, DraftAnnotations } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import { compositionHref } from "../app/paths";

export default function ArtworkStudy() {
  const [params] = useSearchParams();
  const motion = params.get("motion") === "1";
  return <main className="artwork-study"><div className="artwork-study-heading"><p className="technical-label">Engineering study / 001</p><h1>A study in<br />balance<Dot /></h1><p>Segmented annulus.<br />Section planes. Orbital mechanics.</p><SiteLink className="text-link" href={compositionHref("artwork", `&motion=${motion ? "0" : "1"}`)}><Play size={14} />{motion ? "Still composition" : "Play motion study"}</SiteLink></div><div className="artwork-study-scene"><EngineeringSculpture motion={motion} closeup /><DraftAnnotations /></div><p className="technical-label artwork-materials">Ivory / Graphite / Signal orange<br />Orthographic construction</p></main>;
}
