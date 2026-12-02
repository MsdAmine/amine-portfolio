import MotionHeading from "./MotionHeading";
import { useState } from "react";
import { TechnologyConstellation } from "./TechnologyVisuals";
import { secondaryExposure, skillCategories } from "../data/profile";
import type { TechnologySkill } from "../data/profile";

function TechnologyTile({ skill }: { skill: TechnologySkill }) {
  return (
    <li className="skill-tile">
      <span className="skill-logo" aria-hidden="true">
        <img src={skill.icon} alt="" width={24} height={24} loading="lazy" decoding="async" />
      </span>
      <span>{skill.name}</span>
    </li>
  );
}

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("backend");
  return (
    <section data-motion-group id="skills" className="section-space">
      <div className="page-container">
        <div className="section-intro">
          <p data-motion-reveal className="mb-3 font-medium text-accent">Skills &amp; Technologies</p>
          <MotionHeading className="heading-section mb-5">{"Development, architecture & software quality."}</MotionHeading>
          <p data-motion-reveal className="text-muted">A practical toolkit across internships and projects, centered on Java/backend development and software quality.</p>
        </div>
        <TechnologyConstellation selected={selectedCategory} onSelect={setSelectedCategory} />
        <div>
          {skillCategories.map((category, index) => (
            <article data-motion-reveal key={category.id} aria-labelledby={`skills-${category.id}`} data-highlighted={selectedCategory === category.id} className="skill-category">
              <h3 id={`skills-${category.id}`} className={`text-lg font-semibold leading-snug ${index < 2 ? "text-accent" : "text-ink"}`}>{category.title}</h3>
              <div className={category.id === "quality" ? "skill-testing-groups" : "min-w-0"}>
                {category.groups.map((group) => (
                  <div key={group.label ?? category.id} className="min-w-0">
                    {group.label && <h4 className="mb-2 text-sm font-medium text-ink">{group.label}</h4>}
                    <ul aria-label={group.label ?? category.title} className="skill-tiles">
                      {group.skills.map((skill) => <TechnologyTile key={skill.id} skill={skill} />)}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
          <div className="skill-category">
            <h3 className="text-sm font-medium text-muted">Additional exposure</h3>
            <ul aria-label="Additional exposure" className="skill-tiles">
              {secondaryExposure.map((skill) => <TechnologyTile key={skill.id} skill={skill} />)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
