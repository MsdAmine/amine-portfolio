import { useLoaderData, useLocation } from "react-router";
import type { ProjectRouteData } from "../app/loaders";
import ProjectStudy from "../components/ProjectStudy";

export default function ProjectDetail() {
  const { selected } = useLoaderData<ProjectRouteData>();
  const location = useLocation();
  const from = (location.state as { from?: unknown } | null)?.from;
  const archiveHref = typeof from === "string" && /^\/work(?:\?|$)/.test(from) ? from : "/work";
  return <ProjectStudy selected={selected} archiveHref={archiveHref} />;
}
