import { skillCategories } from "../../data/profile";
import { Dot, PageFooter } from "../components/ExhibitionPrimitives";

export default function Toolkit() {
  return <main className="editorial-page toolkit-page"><p className="technical-label">Tools of the practice</p><h1 className="exhibition-display">The toolkit<Dot /></h1><p className="editorial-lead toolkit-lead">The right tools.<br />Thoughtfully put together.</p><div className="toolkit-list">{skillCategories.map((category, i) => <article key={category.id}><span className="technical-label">0{i + 1}</span><h2>{category.title}</h2><div>{category.groups.flatMap((group) => group.skills).map((skill) => <span key={skill.id}>{skill.name}</span>)}</div></article>)}</div><PageFooter /></main>;
}
