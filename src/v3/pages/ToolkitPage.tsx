import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "react-router";
import { territories, exposure, exploration } from "../data/practice";
import { Action, Dot, PageFooter } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import "../styles/practice-pages.css";

export default function Toolkit() {
  const { hash } = useLocation();
  useEffect(() => {
    const territory = territories.find(item => hash === `#toolkit-${item.id}`);
    if (!territory) return;
    // Settle local font metrics and parent route focus before locating a fragment.
    let current = true;
    void document.fonts.ready.then(() => {
      if (!current) return;
      const target = document.getElementById(`toolkit-${territory.id}`);
      target?.scrollIntoView({ block: "start", behavior: "instant" });
      target?.focus({ preventScroll: true });
    });
    return () => { current = false; };
  }, [hash]);
  return <main className="practice-page engineering-toolkit">
    <header className="toolkit-masthead"><div><p className="technical-label">The toolkit / An engineering field guide</p><h1>Tools,<br />in concert<Dot /></h1></div><div className="toolkit-masthead__note"><p>Java at the core.<br />Engineering across the system.</p><span>Tools acquire meaning<br />through the work they support.</span></div></header>
    <section className="ecosystem" aria-labelledby="ecosystem-title"><div className="ecosystem__label"><h2 id="ecosystem-title" className="technical-label">A map of responsibilities</h2><p>Five connected territories / Used in projects</p></div>
      <div className="ecosystem__field"><svg className="ecosystem__construction" viewBox="0 0 1200 570" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="ecosystem-grid" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" fill="none" stroke="#b5a48b" strokeWidth=".5" opacity=".35" /></pattern></defs><rect width="1200" height="570" fill="url(#ecosystem-grid)" opacity=".5" /><g fill="none" stroke="#a6957d" strokeWidth=".8"><path d="M305 165H395M825 165H905M600 260V330M600 330H265V380M600 330H970V380" /><path d="M100 80V55H1100V80M120 510H1080" strokeDasharray="4 7" /></g><path d="M600 270V330H970V380" stroke="#ff5900" strokeWidth="1.3" fill="none" /><g fill="#ff5900"><circle cx="600" cy="330" r="4" /><circle cx="970" cy="380" r="3" /></g><g stroke="#726651" strokeWidth=".7"><path d="M85 75h18m-9-9v18M1095 75h18m-9-9v18M85 510h18m-9-9v18M1095 510h18m-9-9v18" /></g></svg>
        {territories.map(territory => <SiteLink className={`ecosystem-node ecosystem-node--${territory.id}`} href={`/toolkit#toolkit-${territory.id}`} key={territory.id}><p className="technical-label">{territory.number} / {territory.name}</p><h3>{territory.id === "services" ? <>Java /<br />Spring</> : territory.id === "interfaces" ? "Interfaces" : territory.id === "data" ? "Data" : territory.id === "quality" ? "Verification" : "Delivery"}<Dot /></h3><span>{territory.id === "services" ? "Responsibilities, APIs & connections" : territory.id === "interfaces" ? "Web & native Android" : territory.id === "data" ? "Persistence & educational ML" : territory.id === "quality" ? "Behavior supported by evidence" : "A reproducible development loop"}<ArrowDown size={14} /></span></SiteLink>)}
      </div><p className="ecosystem__footnote">A map of the practice, rather than the architecture of a single application.</p>
    </section>
    <div className="toolkit-territories">{territories.map(territory => <section className={`toolkit-territory toolkit-territory--${territory.id}`} key={territory.id} id={`toolkit-${territory.id}`} tabIndex={-1} aria-labelledby={`territory-${territory.id}`}>
      <div className="toolkit-territory__heading"><p className="technical-label">{territory.number} / {territory.name}</p><h2 id={`territory-${territory.id}`}>{territory.heading.replace(/\.$/, "")}<Dot /></h2></div>
      <div className="toolkit-territory__body"><p>{territory.summary}</p><ul aria-label={`${territory.name}: verified project experience`} className="toolkit-technology-list">{territory.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul><div className="toolkit-territory__evidence"><span className="technical-label">Used in projects</span>{territory.projects.length > 0 ? <div>{territory.projects.map(project => <SiteLink href={project.href} key={project.href}>{project.label}<ArrowUpRight size={13} /></SiteLink>)}</div> : <p>{territory.id === "quality" ? "Public Java service tests and frontend test sources. The evidence is specific to tested behavior; ongoing projects remain in progress." : "Versioned build and check workflows, with local service isolation. No production deployment claim."}</p>}</div></div>
    </section>)}</div>
    <section className="toolkit-horizons" aria-labelledby="toolkit-horizons-title"><div><p className="technical-label">Beyond the core</p><h2 id="toolkit-horizons-title">Room to<br />keep learning<Dot /></h2></div><div className="toolkit-exposure"><p className="technical-label">Additional exposure</p><p>{exposure.join(" / ")}</p><span>Broader exposure, kept separate from the project-backed toolkit above.</span></div><div className="toolkit-exploration"><p className="technical-label">Planned exploration</p><h3>{exploration.technology}<Dot /></h3><p>{exploration.title}</p><span>{exploration.text}</span></div></section>
    <div className="practice-closing"><p className="technical-label">Tools become work</p><SiteLink className="practice-text-link" href="/about">About the practice <ArrowUpRight size={16} /></SiteLink><Action href="/work" outline>Explore the collection</Action></div>
    <PageFooter />
  </main>;
}
