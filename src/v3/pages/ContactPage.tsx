import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "../../data/profile";
import { Action, Dot, PageFooter } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";

export default function Contact() {
  return <main className="contact-page"><div className="contact-intro"><p className="technical-label">Open to what comes next.</p><h1 className="exhibition-display">Let’s make<br />something<br />matter<Dot /></h1><div className="orange-rule" /><p className="contact-availability">{profile.availability}</p><Action href="mailto:moussaid.amine19@gmail.com">Start a conversation</Action></div><div className="contact-address"><p className="technical-label">You can find me here</p><SiteLink className="email-address" href="mailto:moussaid.amine19@gmail.com">moussaid.amine19<br />@gmail.com <ArrowUpRight size={30} strokeWidth={1} /></SiteLink><div className="contact-links"><SiteLink href="https://github.com/MsdAmine">GitHub <ArrowUpRight size={16} /></SiteLink><SiteLink href="https://www.linkedin.com/in/amine-msd/">LinkedIn <ArrowUpRight size={16} /></SiteLink><SiteLink href="/cv/Amine-Moussaid-CV.pdf" download>Download CV <Download size={16} /></SiteLink></div><span className="contact-sun" aria-hidden="true" /></div><PageFooter /></main>;
}
