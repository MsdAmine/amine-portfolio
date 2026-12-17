import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { useRef } from "react";
import { useLocation } from "react-router";
import EngineeringSculpture from "../artwork/EngineeringSculpture";
import ProjectArtwork from "../artwork/ProjectArtwork";
import { Action, Dot, DraftAnnotations } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import { compositionHref } from "../app/paths";
import useHomepageMotion, { homeChapters } from "../motion/useHomepageMotion";
import "../styles/homepage-motion.css";

function Crosshairs() {
  return <div className="crosshairs" aria-hidden="true"><Plus /><Plus /><Plus /><Plus /></div>;
}

function ChapterFooter({ chapter = 0 }: { chapter?: number }) {
  const chapters = ["home", "selected", "practice", "invitation"];
  const { search } = useLocation();
  const chapterHref = (index: number) => {
    const query = new URLSearchParams(search);
    if (index === 0) query.delete("panel"); else query.set("panel", chapters[index]);
    return `/${query.size ? `?${query}` : ""}`;
  };
  return <footer className="chapter-footer"><span className="chapter-count">0{chapter + 1}<span>—</span>04</span><div className="chapter-lines" role="group" aria-label="Exhibition panels">{chapters.map((name, i) => <SiteLink key={name} href={chapterHref(i)} preventScrollReset state={{ homeChapterControl: true }} aria-label={`Panel ${i + 1}`} aria-current={chapter === i ? "step" : undefined} />)}</div><SiteLink className="explore-direction" href={chapterHref((chapter + 1) % 4)} preventScrollReset state={{ homeChapterControl: true }}><span>Scroll to explore</span><ArrowRight size={25} strokeWidth={1} /></SiteLink></footer>;
}

function HomePanel({ chapter = 0 }: { chapter?: number }) {
  const Heading = chapter === 0 ? "h1" : "h2";
  return <section className={`home-panel chapter-${chapter}`} aria-labelledby={`home-scene-${chapter}`}><Crosshairs />
    {chapter === 0 ? <>
      <div className="hero-copy"><Heading id={`home-scene-${chapter}`} className="exhibition-display">Ideas.<br />Engineered<Dot /></Heading><div className="orange-rule" /><p className="technical-label hero-description">Software engineer<br />based in Morocco.</p><p className="technical-label hero-availability">Available for PFE<br />February 2027.</p><Action href={compositionHref("work")}>Explore my work</Action></div>
      <div className="hero-art"><EngineeringSculpture motion choreography /><DraftAnnotations /></div>
    </> : chapter === 1 ? <>
      <div className="hero-copy"><p className="technical-label chapter-eyebrow">Selected work / 2026</p><Heading id={`home-scene-${chapter}`} className="exhibition-display">Systems.<br />Considered<Dot /></Heading><div className="orange-rule" /><Action href={compositionHref("work")} outline>Enter the archive</Action></div>
      <div className="selected-art"><ProjectArtwork kind="volumes" label="Architectural arrangement of orange, cream and charcoal modular volumes" /><SiteLink className="selected-caption" href={compositionHref("project")}><span>E-commerce<br />Microservices</span><ArrowUpRight size={23} strokeWidth={1} /></SiteLink></div>
    </> : chapter === 2 ? <>
      <div className="hero-copy"><p className="technical-label chapter-eyebrow">The person behind the practice</p><Heading id={`home-scene-${chapter}`} className="exhibition-display">Built with<br />intention<Dot /></Heading><div className="orange-rule" /><p className="technical-label hero-description">Engineering × Design<br />Curiosity in motion.</p><Action href={compositionHref("about")} outline>A little about me</Action></div>
      <div className="practice-art"><ProjectArtwork kind="data" label="Fine orange and charcoal mathematical surface drawing" /><p className="technical-label">Precision, with a human point of view.</p></div>
    </> : <>
      <div className="hero-copy invitation-copy"><p className="technical-label chapter-eyebrow">Every collaboration begins somewhere.</p><Heading id={`home-scene-${chapter}`} className="exhibition-display">A good idea.<br />A conversation<Dot /></Heading><div className="orange-rule" /><Action href={compositionHref("contact")}>Let’s talk</Action></div>
      <div className="invitation-orbit" aria-hidden="true"><span /><span /><i /></div>
    </>}
    <ChapterFooter chapter={chapter} />
  </section>;
}

export default function HomePage() {
  const host = useRef<HTMLDivElement>(null);
  useHomepageMotion(host);
  return <div ref={host} role="main" className="homepage-viewport" aria-label="Four exhibition scenes"><div className="homepage-track">{homeChapters.map((name, index) => <HomePanel key={name} chapter={index} />)}</div><span className="route-status" aria-live="polite" aria-atomic="true" /></div>;
}
