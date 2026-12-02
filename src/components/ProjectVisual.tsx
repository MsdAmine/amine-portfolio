import type { Project } from "../data/projects";
import ProjectArchitecture from "./ProjectArchitecture";

export default function ProjectVisual({ project }: { project: Project }) {
  if (project.media?.kind === "architecture") return <ProjectArchitecture diagram={project.media.diagram} />;
  if (project.media?.kind !== "screenshots") return null;
  return (
    <div className={`project-row-images ${project.media.images.length > 1 ? "project-row-images-portrait" : ""}`}>
      {project.media.images.map((image) => (
        <img key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
      ))}
    </div>
  );
}
