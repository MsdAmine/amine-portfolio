import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { GalleryProject } from "../data/gallery";
import { gallery } from "../data/gallery";
import { getProjectCover } from "../data/projectCovers";
import { cspjStudy, safeBiteStudy } from "../data/projectStudies";
import type { StudyImage } from "../data/projectStudies";
import { editorialStudies, studyTitles } from "../data/projectStudyCatalog";
import type { EditorialStudy } from "../data/projectStudyCatalog";
import { Action, Dot, PageFooter } from "./ExhibitionPrimitives";
import { screenshotSrcSet } from "../data/responsiveScreenshots";
import { screenshotSizes, type ScreenshotSlot } from "../data/screenshotSizes";
import SiteLink from "./SiteLink";
import "../styles/project-study.css";

function Capture({ image, number, portrait = false, slot = "full" }: { image: StudyImage; number: string; portrait?: boolean; slot?: ScreenshotSlot }) {
  return <figure className={`study-capture${portrait ? " study-capture--portrait" : ""}`}>
    <div className="study-capture__index"><span>Fig. {number}</span><span>{portrait ? "Native Android" : "Browser capture"} / {image.width} × {image.height}</span></div>
    <a className="study-capture__image" href={image.src} target="_blank" rel="noreferrer" aria-label={`Open full-resolution image in a new tab: ${image.alt}`}>
      <img src={image.src} srcSet={screenshotSrcSet(image)} sizes={screenshotSizes(slot)} width={image.width} height={image.height} style={{ aspectRatio: `${image.width} / ${image.height}` }} alt={image.alt} loading="lazy" decoding="async" />
    </a>
    <figcaption><p>{image.caption}</p><a href={image.src} target="_blank" rel="noreferrer">Full resolution <ArrowUpRight size={13} /><span className="study-sr-only"> (opens in a new tab)</span></a></figcaption>
  </figure>;
}

function CspjContent() {
  return <>
    <section className="study-introduction" aria-labelledby="cspj-introduction">
      <p className="technical-label">01 / The context</p>
      <div><h2 id="cspj-introduction">A shared thread.<br />A considered structure<Dot /></h2><p>{cspjStudy.overview}</p></div>
      <p className="study-margin-note">INTERNSHIP PROJECT<br /><span>Messaging & administration</span></p>
    </section>
    <div className="study-technology" role="group" aria-label="Project technologies">{cspjStudy.technologies.map(item => <span key={item}>{item}</span>)}</div>
    <section className="study-desktop-exhibit" aria-label="Administration interface">
      <Capture image={cspjStudy.administration} number="01" />
    </section>
    <section className="study-inbox" aria-labelledby="cspj-threads">
      <div className="study-section-copy"><p className="technical-label">02 / The conversation</p><h2 id="cspj-threads">Within<br />the thread<Dot /></h2><p>Direct and group threads bring participants and attachments into one messaging workflow. Password and TOTP authentication precede access to the application.</p><p>The staff inbox and administration dashboard are two views of the same locally running application.</p></div>
      <Capture image={cspjStudy.inbox} number="02" slot="inbox" />
    </section>
    <aside className="study-provenance" aria-label="Capture provenance"><p className="technical-label">About these images</p><p>Actual browser captures from an isolated SQL Server demo database. All accounts and messages are fictional. Outbound notifications were disabled. The application interface was preserved; images retain their approved, uncropped dimensions.</p></aside>
  </>;
}

function SafeBiteContent() {
  return <>
    <section className="study-introduction" aria-labelledby="safebite-introduction">
      <p className="technical-label">01 / The collaboration</p>
      <div><h2 id="safebite-introduction">A personal space.<br />A collective effort<Dot /></h2><p>{safeBiteStudy.overview}</p></div>
      <p className="study-margin-note">EMSI TECH HACKATHON<br /><span>Team achievement / Third place</span></p>
    </section>
    <div className="study-technology" role="group" aria-label="Technologies used in the captured workflows">{safeBiteStudy.technologies.map(item => <span key={item}>{item}</span>)}</div>
    <section className="study-mobile-exhibit" aria-labelledby="safebite-interfaces">
      <div className="study-section-copy"><p className="technical-label">02 / The native interface</p><h2 id="safebite-interfaces">At home.<br />In profile<Dot /></h2><p>Sign-in, home/profile navigation and preference persistence were exercised against local Firebase emulators. A preference was added through the native UI and its stored value independently checked.</p><span className="study-exhibit-mark" aria-hidden="true">02<span>VIEWS / ANDROID</span></span></div>
      <div className="study-mobile-exhibit__home"><Capture image={safeBiteStudy.home} number="01" portrait slot="android" /></div>
      <div className="study-mobile-exhibit__profile"><Capture image={safeBiteStudy.profile} number="02" portrait slot="android" /></div>
    </section>
    <section className="study-credits" aria-labelledby="safebite-credits"><p className="technical-label">03 / Credits & scope</p><div><h2 id="safebite-credits">Made together<Dot /></h2><p>EMSI Tech Hackathon team: Amine Moussaid, Mohamed Baghdad and Mouna El Mokhtari. Third place is a team achievement.</p><p>The showcased repository is a fork of <a href="https://github.com/MohamedMBG/SafeBite">MohamedMBG/SafeBite <ArrowUpRight size={14} /></a>. No individual contributor roles are inferred.</p></div><div className="study-credits__scope"><p>Captured on an isolated Android emulator with synthetic records. Neutral demo wording and seven original vector icons were substituted in the capture copy only; native layouts and workflow handlers were preserved.</p><p>Barcode/OCR, product results and medical effectiveness were not validated. Native scanner labels visible in the home image do not establish those capabilities.</p><p>Original vectors replace the unverified glyphs; no license is asserted for those earlier icons or the collaborative app source. Screenshot reuse is owner-approved. Native Android/Material components retain their own attribution.</p></div></section>
  </>;
}

function EditorialContent({ study, projectId }: { study: EditorialStudy; projectId: string }) {
  let figure = 0;
  const slot = (layout: EditorialStudy["sections"][number]["layout"], section: number, image: number): ScreenshotSlot => {
    if (section === study.sections.length - 1) {
      if (projectId === "artisan" || projectId === "medical") return "seven";
      if (projectId === "nutrisafe-web") return "nine";
    }
    if (layout === "pair") return image === 0 ? "pair-first" : "pair-last";
    if (layout === "desktop-mobile") return image === 0 ? "desktop-first" : "desktop-last";
    if (layout === "wide") return projectId === "recruitment" ? "eleven" : "full";
    return "standard";
  };
  return <>
    <section className="study-introduction" aria-labelledby={`${projectId}-introduction`}>
      <p className="technical-label">The project / Context</p>
      <div><h2 className="study-line-heading" id={`${projectId}-introduction`}>{study.heading.replace(/\.$/, "")}<Dot /></h2><p>{study.overview}</p></div>
      <p className="study-margin-note">{study.note}</p>
    </section>
    <div className="study-technology" role="group" aria-label="Project technologies">{study.technologies.map(item => <span key={item}>{item}</span>)}</div>
    <div className="study-sequence">
      {study.sections.map((section, index) => <section className={`study-plate study-plate--${section.layout}`} key={section.label} aria-labelledby={`${projectId}-section-${index}`}>
        <div className="study-section-copy"><p className="technical-label">{section.label}</p><h2 id={`${projectId}-section-${index}`}>{section.heading.replace(/\.$/, "")}<Dot /></h2><p>{section.text}</p></div>
        <div className="study-plate__images">{section.images.map((image, imageIndex) => <Capture key={image.src} image={image} number={String(++figure).padStart(2, "0")} slot={slot(section.layout, index, imageIndex)} />)}</div>
      </section>)}
    </div>
    <aside className="study-provenance study-provenance--extended" aria-label="Credits and capture provenance"><p className="technical-label">Credits & capture scope</p><div><p>{study.provenance}</p><div className="study-credit-links">{study.creditLinks.map(link => <SiteLink href={link.href} key={link.href}>{link.label}<ArrowUpRight size={13} /></SiteLink>)}</div></div></aside>
  </>;
}

export default function ProjectStudy({ selected, archiveHref }: { selected: GalleryProject; archiveHref: string }) {
  const cover = getProjectCover(selected.id)!;
  const unfinished = selected.status === "In progress";
  const mobile = selected.id === "nutrisafe";
  const title = studyTitles[selected.id];
  const number = String(gallery.findIndex(project => project.id === selected.id) + 1).padStart(2, "0");
  return <main className={`project-study project-study--${selected.id}${title.compact ? " project-study--compact" : ""}`} data-project-study={selected.id}>
    <div className="study-topline"><SiteLink href={archiveHref}><ArrowLeft size={15} strokeWidth={1.3} />Back to the archive</SiteLink><span className="technical-label">Selected work / {number}</span></div>
    <header className="study-hero">
      <div className="study-hero__copy"><p className="technical-label">{selected.category} / {title.subject}</p><h1>{title.lines.map((line, index) => <span className="study-title-line" key={line}>{line}{index === title.lines.length - 1 && <Dot />}</span>)}</h1><p className="study-hero__caption">{title.caption}</p></div>
      <figure className="study-hero__art"><img src={cover.src} srcSet={cover.srcSet} sizes="(min-width: 1600px) 820px, (min-width: 640px) 58vw, 95vw" width={cover.width} height={cover.height} alt={cover.alt} fetchPriority="high" /><figcaption><span>PLATE {number} / {title.plate}</span><span>Original engineering artwork</span></figcaption></figure>
    </header>
    {unfinished ? <section className="study-unfinished" aria-label="Project summary"><p className="technical-label">Work in progress</p><div><p>{selected.description}</p><p className="study-unfinished__note">Screenshots and the detailed project study are deferred until completion. The abstract cover is an artistic interpretation.</p>{selected.repository && <Action href={`https://github.com/MsdAmine/${selected.repository}`} outline>Explore the source</Action>}</div></section> : <>
      {mobile ? <SafeBiteContent /> : selected.id === "cspj" ? <CspjContent /> : <EditorialContent study={editorialStudies[selected.id]} projectId={selected.id} />}
      <div className="study-source"><p className="technical-label">Continue exploring</p><Action href={`https://github.com/MsdAmine/${selected.repository}`} outline>Explore the source</Action><SiteLink href={archiveHref}>Return to the collection <ArrowUpRight size={17} /></SiteLink></div>
    </>}
    <PageFooter />
  </main>;
}
