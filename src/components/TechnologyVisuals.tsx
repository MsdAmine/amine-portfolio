import { ActionLink } from "./Action";
import { useState } from "react";
import { skillCategories } from "../data/profile";

const orbitNames = ["Java 17/21", "Spring Boot 3/4", "React", "PostgreSQL", "Docker"];
const orbitSkills = orbitNames.map((name) => skillCategories.flatMap((category) => category.groups.flatMap((group) => group.skills)).find((skill) => skill.name === name)!);
const orbitPositions = [[50, 10], [88, 38], [74, 82], [26, 82], [12, 38]];

export function TechnologyOrbit() {
  const [selected, setSelected] = useState(0);
  const skill = orbitSkills[selected];
  const category = skillCategories.find((item) => item.groups.some((group) => group.skills.some((entry) => entry.id === skill.id)))!;
  return (
    <figure className="technology-orbit" aria-label="Interactive technology toolkit">
      <div className="orbit-stage">
        <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />
        <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />
        <div className="orbit-core" aria-live="polite" aria-atomic="true">
          <span className="studio-eyebrow">Engineering toolkit</span>
          <strong>{skill.name}</strong>
          <span>{category.title}</span>
        </div>
        {orbitSkills.map((item, index) => (
          <button key={item.id} type="button" className="orbit-node" style={{ left: `${orbitPositions[index][0]}%`, top: `${orbitPositions[index][1]}%` }} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <span className="orbit-logo"><img src={item.icon} width={32} height={32} alt="" /></span>
            <span>{item.name.replace(" 17/21", "").replace(" 3/4", "")}</span>
          </button>
        ))}
      </div>
      <figcaption><span className="studio-eyebrow">01 / Technology orbit</span><span>Select a technology to explore the toolkit.</span></figcaption>
    </figure>
  );
}

export function TechnologyConstellation({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const category = skillCategories.find((item) => item.id === selected)!;
  const labels = ["Backend", "Testing & Quality", "Architecture", "Frontend", "Persistence", "DevOps"];
  return (
    <div className="technology-constellation">
      <div className="constellation-map" aria-label="Technology categories">
        <svg viewBox="0 0 600 260" preserveAspectRatio="none" aria-hidden="true"><path d="M100 50H300V130H500M100 210H300V130M500 50H300M500 210H300M300 50V210" /></svg>
        <div className="constellation-nodes">
          {skillCategories.map((item, index) => (
            <button key={item.id} type="button" className="constellation-node" aria-pressed={selected === item.id} onClick={() => onSelect(item.id)}>
              <img src={item.groups[0].skills[0].icon} alt="" width={24} height={24} /><span>{labels[index]}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="constellation-detail" aria-live="polite">
        <div><p className="studio-eyebrow">Connected by discipline</p><h3>{category.title}</h3><p>Connections represent skill categories, not project integrations.</p></div>
        <ActionLink href={`#skills-${category.id}`}>Explore category <span aria-hidden="true">↗</span></ActionLink>
      </div>
    </div>
  );
}
