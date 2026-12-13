import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Copy, Download } from "lucide-react";
import { profile } from "../../data/profile";
import { contact, contactEmailHref } from "../data/contact";
import { Dot } from "../components/ExhibitionPrimitives";
import SiteLink from "../components/SiteLink";
import "../styles/contact-finale.css";

export default function Contact() {
  const [copying, setCopying] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [name, domain] = contact.email.split("@");

  async function copyEmail() {
    if (copying) return;
    setCopying(true);
    setCopyStatus("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus("Email copied.");
    } catch {
      setCopyStatus("Couldn’t copy. Please select the email address.");
    } finally {
      setCopying(false);
    }
  }

  return <main className="contact-finale" data-motion-section="contact-finale">
    <div className="finale-composition">
      <header className="finale-heading" data-motion-group="contact-heading">
        <p className="technical-label">The interactive exhibition / Contact</p>
        <h1><span data-motion-line="contact-next">The next</span><span data-motion-line="contact-chapter">chapter<Dot /></span></h1>
        <p className="finale-introduction">Software engineering.<br />Java, Spring & a considered approach to quality.</p>
      </header>
      <section className="finale-availability" aria-labelledby="finale-availability-title" data-motion-group="contact-availability">
        <h2 id="finale-availability-title" className="technical-label">Graduation internship / PFE</h2>
        <time dateTime={contact.start}><span>{contact.month}</span><strong>{contact.year}<Dot /></strong></time>
        <p>{profile.availability}</p>
      </section>
      <section className="finale-direct" aria-labelledby="finale-direct-title" data-motion-group="contact-channels">
        <h2 id="finale-direct-title" className="technical-label">Start a conversation</h2>
        <a className="finale-email" href={contactEmailHref} aria-label={`Email ${contact.email}`}><span>{name}<wbr />@{domain}</span><ArrowUpRight size={27} strokeWidth={1.2} aria-hidden="true" /></a>
        <div className="finale-direct__actions">
          <a className="finale-action finale-action--primary" href={contactEmailHref}>Email me <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
          <button className="finale-action finale-action--copy" type="button" onClick={() => void copyEmail()} disabled={copying}><Copy size={15} strokeWidth={1.4} aria-hidden="true" />{copying ? "Copying…" : "Copy email"}</button>
        </div>
        <p className="finale-copy-status" role="status" aria-live="polite" aria-atomic="true">{copyStatus}</p>
      </section>
      <figure className="finale-connector" data-motion-group="contact-connector">
        <img src="/exhibition/contact/open-connector.svg" width={760} height={500} alt="" aria-hidden="true" decoding="async" />
        <figcaption><span>PLATE C / Open connection</span><span>Original connector study</span></figcaption>
      </figure>
    </div>
    <section className="finale-professional" aria-labelledby="finale-professional-title" data-motion-group="contact-professional">
      <div><p className="technical-label">Continue the conversation</p><h2 id="finale-professional-title">A little more<br />context<Dot /></h2></div>
      <div className="finale-professional__links">
        <SiteLink href={contact.linkedIn} target="_blank" rel="noreferrer"><span><small>01 / Professional profile</small>LinkedIn</span><ArrowUpRight size={24} strokeWidth={1} aria-hidden="true" /><span className="finale-sr-only"> (opens in a new tab)</span></SiteLink>
        <SiteLink href={contact.github} target="_blank" rel="noreferrer"><span><small>02 / Code & projects</small>GitHub</span><ArrowUpRight size={24} strokeWidth={1} aria-hidden="true" /><span className="finale-sr-only"> (opens in a new tab)</span></SiteLink>
        <SiteLink href={contact.cv} download><span><small>03 / Experience & education</small>Download CV</span><Download size={21} strokeWidth={1} aria-hidden="true" /></SiteLink>
      </div>
    </section>
    <footer className="finale-signature" data-motion-group="contact-signature"><SiteLink className="monogram" href="/" aria-label="Amine Moussaid — exhibition home">AM.</SiteLink><p className="technical-label">Engineering × Design × Motion</p><SiteLink href="/"><ArrowLeft size={16} strokeWidth={1.2} aria-hidden="true" />Return to the exhibition</SiteLink></footer>
  </main>;
}
