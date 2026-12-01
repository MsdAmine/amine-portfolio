import { profile } from "../data/profile";

function About() {
  return (
    <section id="about" className="section-space">
      <div className="page-container grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
        <div>
          <p className="mb-3 font-medium text-accent">About</p>
          <h2 className="heading-section">{profile.heading}</h2>
        </div>
        <div className="reading-copy space-y-5 text-lead text-muted">
          {profile.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="border-t border-border pt-5 text-base font-medium text-ink">{profile.availability}</p>
        </div>
      </div>
    </section>
  );
}

export default About;
