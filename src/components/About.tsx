import MotionHeading from "./MotionHeading";
import { profile } from "../data/profile";

function About() {
  return (
    <section data-motion-group id="about" className="section-space">
      <div className="page-container about-composition grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
        <div>
          <p data-motion-reveal className="mb-3 font-medium text-accent">About</p>
          <MotionHeading className="heading-section">{profile.heading}</MotionHeading>
        </div>
        <div data-motion-reveal className="reading-copy space-y-5 text-lead text-muted">
          {profile.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="border-t border-border pt-5 text-base font-medium text-ink">{profile.availability}</p>
        </div>
        <dl data-motion-reveal className="profile-highlights">
          <div><dt>Practical experience</dt><dd>Three internships</dd></div>
          <div><dt>Java certification</dt><dd>Oracle Certified Professional</dd></div>
          <div><dt>Expected graduation</dt><dd>2027</dd></div>
          <div><dt>NutriSafe hackathon</dt><dd>Team · 3rd place</dd></div>
        </dl>
      </div>
    </section>
  );
}

export default About;
