import { Download } from "lucide-react";
import { cvVersions } from "../data/cv";
import SiteLink from "./SiteLink";
import "../styles/cv-downloads.css";

export default function CvDownloads({ placement }: { placement: "about" | "contact" }) {
  return <div className={`cv-downloads cv-downloads--${placement}`} role="group" aria-label="Download CV — choose a language">
    <p className="cv-downloads__label">{placement === "contact" ? "03 / CV — Experience & education" : "Download my CV"}</p>
    <div className="cv-downloads__options">
      {cvVersions.map(version => <SiteLink className="cv-download" key={version.language} href={version.href} hrefLang={version.language} type="application/pdf" download={version.filename} aria-label={`Download CV in ${version.language === "en" ? "English" : "French"} (PDF)`} data-cv-language={version.language}>
        <span><span lang={version.language}>{version.label}</span><small>PDF / {version.language.toUpperCase()}</small></span><Download size={18} strokeWidth={1.2} aria-hidden="true" />
      </SiteLink>)}
    </div>
  </div>;
}
