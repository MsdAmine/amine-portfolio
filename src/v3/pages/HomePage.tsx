import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { useSearchParams } from "react-router";
import EngineeringSculpture from "../artwork/EngineeringSculpture";
import ProjectArtwork from "../artwork/ProjectArtwork";
import { Action, Dot, DraftAnnotations } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import { compositionHref } from "../app/paths";

function Crosshairs() {
  return <div className="crosshairs" aria-hidden="true"><Plus /><Plus /><Plus /><Plus /></div>;
}

function ChapterFooter({ chapter = 0 }: { chapter?: number }) {
  const chapters = ["home", "selected", "practice", "invitation"];
  return <footer className="chapter-footer"><span className="chapter-count">0{chapter + 1}<span>—</span>04</span><div className="chapter-lines" aria-label="Exhibition panels">{chapters.map((name, i) => <SiteLink key={name} href={compositionHref(name)} aria-label={`Panel ${i + 1}`} aria-current={chapter === i ? "step" : undefined} />)}</div><SiteLink className="explore-direction" href={compositionHref(chapters[(chapter + 1) % 4])}><span>Scroll to explore</span><ArrowRight size={25} strokeWidth={1} /></SiteLink></footer>;
}

function HomePanel({ chapter = 0 }: { chapter?: number }) {
  return <div className={`home-panel chapter-${chapter}`}><Crosshairs />
    {chapter === 0 ? <>
      <div className="hero-copy"><h1 className="exhibition-display">Ideas.<br />Engineered<Dot /></h1><div className="orange-rule" /><p className="technical-label hero-description">Software engineer<br />based in Morocco.</p><p className="technical-label hero-availability">Available for PFE<br />February 2027.</p><Action href={compositionHref("work")}>Explore my work</Action></div>
      <div className="hero-art"><EngineeringSculpture /><DraftAnnotations /></div>
    </> : chapter === 1 ? <>
      <div className="hero-copy"><p className="technical-label chapter-eyebrow">Selected work / 2026</p><h1 className="exhibition-display">Systems.<br />Considered<Dot /></h1><div className="orange-rule" /><Action href={compositionHref("work")} outline>Enter the archive</Action></div>
      <div className="selected-art"><ProjectArtwork kind="volumes" label="Architectural arrangement of orange, cream and charcoal modular volumes" /><SiteLink className="selected-caption" href={compositionHref("project")}><span>E-commerce<br />Microservices</span><ArrowUpRight size={23} strokeWidth={1} /></SiteLink></div>
    </> : chapter === 2 ? <>
      <div className="hero-copy"><p className="technical-label chapter-eyebrow">The person behind the practice</p><h1 className="exhibition-display">Built with<br />intention<Dot /></h1><div className="orange-rule" /><p className="technical-label hero-description">Engineering × Design<br />Curiosity in motion.</p><Action href={compositionHref("about")} outline>A little about me</Action></div>
      <div className="practice-art"><ProjectArtwork kind="data" label="Fine orange and charcoal mathematical surface drawing" /><p className="technical-label">Precision, with a human point of view.</p></div>
    </> : <>
      <div className="hero-copy invitation-copy"><p className="technical-label chapter-eyebrow">Every collaboration begins somewhere.</p><h1 className="exhibition-display">A good idea.<br />A conversation<Dot /></h1><div className="orange-rule" /><Action href={compositionHref("contact")}>Let’s talk</Action></div>
      <div className="invitation-orbit" aria-hidden="true"><span /><span /><i /></div>
    </>}
    <ChapterFooter chapter={chapter} />
  </div>;
}

export default function HomePage() {
  const [params] = useSearchParams();
  const chapter = Math.max(0, ["home", "selected", "practice", "invitation"].indexOf(params.get("panel") ?? "home"));
  return <HomePanel chapter={chapter} />;
}
