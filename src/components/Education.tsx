import { certifications, education } from "../data/profile";

function Education() {
  return (
    <section id="education" className="section-space">
      <div className="page-container">
        <div className="section-intro">
          <p className="mb-3 font-medium text-accent">Education</p>
          <h2 className="heading-section">Education &amp; certifications.</h2>
        </div>
        <div className="grid gap-8 border-t border-border pt-7 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          <article className="education-record">
            <h3 className="heading-item">{education.institution}</h3>
            <p className="mt-2 text-sm text-muted">{education.fullName}</p>
            <p className="mt-5 font-medium text-ink">{education.program}</p>
            <p className="mt-2 text-muted">Specialization: {education.specialization}</p>
            <p className="mt-5 text-sm text-muted"><time dateTime={education.start}>{education.startLabel}</time> – Present · {education.studyYear}</p>
            <p className="mt-2 text-sm font-medium text-ink">Expected graduation: {education.expectedGraduation}</p>
          </article>
          <div>
            <h3 className="mb-5 text-sm font-medium text-muted">Certifications</h3>
            <ul className="credential-list">
              {certifications.map((certification, index) => (
                <li key={certification.id} className={`credential-card ${index === 0 ? "credential-primary" : ""}`}>
                  <h4 className={`font-semibold leading-relaxed ${index === 0 ? "text-lg text-ink" : "text-base text-ink"}`}>{certification.title}</h4>
                  <p className="mt-2 text-sm text-muted">{certification.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
